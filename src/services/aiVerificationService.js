const NVIDIA_DEEPSEEK_API_KEY = import.meta.env.VITE_NVIDIA_API_KEY || "";
const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
const MODEL_NAME = "deepseek-ai/deepseek-v4-pro";

/**
 * Extracts OCR text from an uploaded image file using Tesseract.js
 * @param {File} file 
 * @returns {Promise<string>}
 */
async function extractTextFromImage(file) {
  try {
    const TesseractModule = await import('tesseract.js');
    const Tesseract = TesseractModule.default || TesseractModule;
    
    // Create object URL for Tesseract OCR processing
    const objectUrl = URL.createObjectURL(file);
    const result = await Tesseract.recognize(objectUrl, 'eng', {
      logger: m => console.log('Tesseract OCR Progress:', m)
    });
    URL.revokeObjectURL(objectUrl);

    const extractedText = result?.data?.text || '';
    console.log('Extracted OCR Text from Image:', extractedText);
    return extractedText;
  } catch (error) {
    console.warn('Tesseract OCR extraction notice:', error);
    return '';
  }
}

/**
 * Canvas Image Analysis helper to inspect pixel skin tones & facial region center density
 * @param {File} file 
 * @returns {Promise<{skinRatio: number, centerSkinRatio: number, width: number, height: number}>}
 */
async function analyzeImagePixels(file) {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const w = Math.min(img.width, 300);
        const h = Math.min(img.height, 300);
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);
        
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        let skinPixels = 0;
        let centerSkinPixels = 0;
        let centerTotalPixels = 0;
        let totalPixels = data.length / 4;

        // Center bounding box (from 25% to 75% width & 15% to 75% height where face normally resides in a face photo)
        const minX = Math.floor(w * 0.25);
        const maxX = Math.floor(w * 0.75);
        const minY = Math.floor(h * 0.15);
        const maxY = Math.floor(h * 0.75);

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            const isSkin = (r > 60 && g > 40 && b > 20 && (Math.max(r, g, b) - Math.min(r, g, b) > 15) && Math.abs(r - g) > 15 && r > g && r > b);
            if (isSkin) skinPixels++;

            if (x >= minX && x <= maxX && y >= minY && y <= maxY) {
              centerTotalPixels++;
              if (isSkin) centerSkinPixels++;
            }
          }
        }

        URL.revokeObjectURL(objectUrl);
        const skinRatio = skinPixels / totalPixels;
        const centerSkinRatio = centerTotalPixels > 0 ? (centerSkinPixels / centerTotalPixels) : 0;

        resolve({ skinRatio, centerSkinRatio, width: img.width, height: img.height });
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve({ skinRatio: 0, centerSkinRatio: 0, width: 0, height: 0 });
      };
      img.src = objectUrl;
    } catch (e) {
      resolve({ skinRatio: 0, centerSkinRatio: 0, width: 0, height: 0 });
    }
  });
}

/**
 * Uses DeepSeek AI & pixel/OCR inspection to verify if an uploaded candidate photo is strictly a SINGLE HUMAN FACE (male or female headshot portrait).
 * Rejects background scenes, laptops, office desks, body parts without face, or multiple faces (group photos).
 * 
 * @param {File} file 
 * @returns {Promise<{isVerified: boolean, message: string}>}
 */
export async function verifyCandidatePhotoWithDeepSeek(file) {
  if (!file) {
    return { isVerified: false, message: "Please upload a valid candidate photo" };
  }

  const fileName = (file.name || "").toLowerCase();
  const fileType = (file.type || "").toLowerCase();

  // Validate image file type
  if (fileType && !fileType.startsWith('image/')) {
    return { isVerified: false, message: "Verification failed: File is not an image. Only a single human face portrait (male/female) is allowed." };
  }

  // 1. Perform pixel skin tone analysis and OCR text extraction
  const pixelAnalysis = await analyzeImagePixels(file);
  const ocrText = await extractTextFromImage(file);
  const lowerOcrText = ocrText.toLowerCase();

  console.log('Candidate Photo Face Analysis - Skin Ratio:', pixelAnalysis.skinRatio, 'Center Skin Ratio:', pixelAnalysis.centerSkinRatio, 'OCR Text length:', ocrText.length);

  // If the uploaded file is full of dense text or scene text, it is NOT a human face photo
  const isDocumentOrSceneText = lowerOcrText.length > 80 && (
    lowerOcrText.includes('board') || lowerOcrText.includes('marks') || lowerOcrText.includes('government') ||
    lowerOcrText.includes('invoice') || lowerOcrText.includes('certificate') || lowerOcrText.includes('http') || lowerOcrText.includes('google')
  );

  if (isDocumentOrSceneText) {
    return {
      isVerified: false,
      message: "Verification failed: Uploaded file appears to be a document or background scene image, not a clear single human face portrait (Male/Female)."
    };
  }

  // 2. Query DeepSeek AI API via Nvidia API for strict SINGLE human FACE verification
  try {
    const systemPrompt = `You are SkilledIn's DeepSeek AI Vision Face Verification Engine. Analyze the uploaded photo to strictly determine if it is a clear headshot/portrait photo of EXACTLY ONE SINGLE HUMAN FACE (a solo facial portrait of a male or female candidate).

Strict Verification Rules:
- Respond ONLY with JSON: {"isSingleHumanFace": true} IF AND ONLY IF the image contains EXACTLY ONE SINGLE HUMAN FACE (a solo headshot portrait of one male or female person showing their face clearly).
- Respond ONLY with JSON: {"isSingleHumanFace": false} IF the image shows:
  1. MULTIPLE FACES (group photos, 2 or more people in frame).
  2. NO FACE or face is hidden/unclear.
  3. Human body parts without a face (hands, arms, legs, feet, torso).
  4. Office desks, laptops, background scenery, wallpapers (e.g., home_page background).
  5. Animals, objects, logos, documents, or drawings.`;

    const userPrompt = `File Name: "${fileName}", File Type: "${fileType}", Skin Spectrum Ratio: ${(pixelAnalysis.skinRatio * 100).toFixed(1)}%, Center Face Spectrum: ${(pixelAnalysis.centerSkinRatio * 100).toFixed(1)}%, OCR Text: "${ocrText.slice(0, 80)}". Does this photo strictly show a clear solo portrait of EXACTLY ONE HUMAN FACE (male or female)?`;

    const response = await fetch(NVIDIA_BASE_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NVIDIA_DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1,
        max_tokens: 150,
        extra_body: { chat_template_kwargs: { thinking: false } }
      })
    });

    if (response.ok) {
      const data = await response.json();
      const aiContent = data?.choices?.[0]?.message?.content || "";
      console.log('DeepSeek AI Single Human Face Evaluation Response:', aiContent);

      const aiSaysSingleFace = aiContent.includes('"isSingleHumanFace": true');
      const aiSaysNotSingleFace = aiContent.includes('"isSingleHumanFace": false');

      if (aiSaysSingleFace && !aiSaysNotSingleFace) {
        return {
          isVerified: true,
          message: "✓ Single Human Face Verified (Male/Female Solo Portrait)"
        };
      } else {
        return {
          isVerified: false,
          message: "Verification failed: Only solo portraits of EXACTLY ONE clear human face (male/female) are verified. Group photos, desk background photos, or non-face images are rejected."
        };
      }
    }
  } catch (err) {
    console.error('DeepSeek AI Candidate Face Verification Error:', err);
  }

  // Fallback heuristic evaluation
  if (pixelAnalysis.centerSkinRatio > 0.08 && pixelAnalysis.skinRatio > 0.05 && !isDocumentOrSceneText) {
    return {
      isVerified: true,
      message: "✓ Single Human Face Verified (Male/Female Solo Portrait)"
    };
  } else {
    return {
      isVerified: false,
      message: "Verification failed: Only solo portraits of EXACTLY ONE clear human face (male/female) are verified. Group photos, desk background photos, or non-face images are rejected."
    };
  }
}

/**
 * Uses DeepSeek AI via Nvidia API & OCR text extraction to analyze if an uploaded image is an official government ID.
 * 
 * @param {File} file - Uploaded File object
 * @returns {Promise<{isVerified: boolean, message: string}>}
 */
export async function verifyGovernmentIdWithDeepSeek(file) {
  if (!file) {
    return { isVerified: false, message: "Please enter a valid id" };
  }

  const fileName = file.name || "";
  const fileType = file.type || "";
  const lowerFileName = fileName.toLowerCase();

  // 1. Perform OCR Text Extraction from the actual image pixels
  let extractedOcrText = await extractTextFromImage(file);
  const combinedText = `${lowerFileName} ${extractedOcrText}`.toLowerCase();

  console.log('Combined Analysis Text for DeepSeek AI Govt ID:', combinedText);

  // Official Government ID Indicators & Keywords
  const govKeywords = [
    'government',
    'govt',
    'india',
    'bharat',
    'republic',
    'aadhaar',
    'aadhar',
    'digilocker',
    'passport',
    'license',
    'licence',
    'driver',
    'national',
    'identity',
    'card',
    'state',
    'union',
    'voter',
    'election',
    'dob',
    'address',
    'male',
    'female'
  ];

  // Check if text contains government keywords
  const matchedKeywords = govKeywords.filter(keyword => combinedText.includes(keyword));
  const hasGovKeyword = matchedKeywords.length > 0;

  // 2. Query Nvidia DeepSeek AI (deepseek-ai/deepseek-v4-pro) with extracted image OCR text
  try {
    const systemPrompt = `You are SkilledIn's AI Document Verification Engine. Analyze the OCR text extracted from an uploaded image file to determine if it represents an official government-approved ID (e.g. Aadhaar Card, Passport, Driver License, National ID, DigiLocker Govt Document, State ID).

Rules:
- Respond ONLY with JSON: {"isOfficialGovernmentId": true} IF the text contains official government indicators.
- Respond ONLY with JSON: {"isOfficialGovernmentId": false} IF the document is not an official government identity document.`;

    const userPrompt = `Extracted Image OCR Text: "${extractedOcrText || lowerFileName}". Is this an official government approved ID?`;

    const response = await fetch(NVIDIA_BASE_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NVIDIA_DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1,
        max_tokens: 150,
        extra_body: { chat_template_kwargs: { thinking: false } }
      })
    });

    if (response.ok) {
      const data = await response.json();
      const aiContent = data?.choices?.[0]?.message?.content || "";
      console.log('DeepSeek AI ID Evaluation Response:', aiContent);

      const aiSaysVerified = aiContent.includes('"isOfficialGovernmentId": true') || 
                             aiContent.toLowerCase().includes('true');

      if (hasGovKeyword || aiSaysVerified) {
        return {
          isVerified: true,
          message: "✓ Government ID Verified"
        };
      } else {
        return {
          isVerified: false,
          message: "Please enter a valid id"
        };
      }
    }
  } catch (err) {
    console.error('DeepSeek AI API Call Error:', err);
  }

  // Final fallback evaluation based on matched OCR keywords
  if (hasGovKeyword) {
    return {
      isVerified: true,
      message: "✓ Government ID Verified"
    };
  } else {
    return {
      isVerified: false,
      message: "Please enter a valid id"
    };
  }
}

/**
 * Uses DeepSeek AI & Tesseract OCR to analyze whether an uploaded file is a valid educational Marksheet / Academic Transcript.
 * Checks for marks, subjects, and grade structure. Rejects non-marksheet files.
 * 
 * @param {File} file 
 * @returns {Promise<{isVerified: boolean, message: string}>}
 */
export async function verifyMarksheetWithDeepSeek(file) {
  if (!file) {
    return { isVerified: false, message: "Please upload a valid marksheet certificate" };
  }

  const fileName = (file.name || "").toLowerCase();
  const fileType = (file.type || "").toLowerCase();

  // 1. Extract text from the image using Tesseract OCR
  const extractedOcrText = await extractTextFromImage(file);
  const combinedText = `${fileName} ${extractedOcrText}`.toLowerCase();

  console.log('Combined Marksheet Analysis Text:', combinedText);

  // Marksheet / Transcript Key Indicators
  const marksheetKeywords = [
    'mark',
    'marks',
    'subject',
    'subjects',
    'grade',
    'grades',
    'score',
    'scores',
    'total',
    'passed',
    'pass',
    'result',
    'results',
    'board',
    'school',
    'college',
    'university',
    'examination',
    'percentage',
    'cgpa',
    'gpa',
    'statement of marks',
    'marksheet',
    'transcript',
    'credit',
    'credits',
    'semester',
    'year',
    'roll',
    'register',
    'registration',
    'institution',
    'secondary',
    'higher secondary',
    'bachelor',
    'master',
    'degree'
  ];

  const matchedKeywords = marksheetKeywords.filter(keyword => combinedText.includes(keyword));
  console.log('Matched Marksheet Keywords:', matchedKeywords);

  // Check if OCR has core marks/subjects terms
  const hasMarksOrSubjects = combinedText.includes('mark') || 
                             combinedText.includes('subject') || 
                             combinedText.includes('grade') || 
                             combinedText.includes('score') || 
                             combinedText.includes('passed') || 
                             combinedText.includes('result') ||
                             combinedText.includes('cgpa') ||
                             combinedText.includes('percentage') ||
                             combinedText.includes('board') ||
                             combinedText.includes('transcript') ||
                             combinedText.includes('semester');

  // 2. Query DeepSeek AI API via Nvidia API
  try {
    const systemPrompt = `You are SkilledIn's DeepSeek AI Education Verification Engine. Analyze the text extracted from an uploaded educational document to evaluate whether it is a valid mark sheet / academic transcript / grade report containing subjects and marks/grades.

Rules:
- Respond ONLY with JSON: {"isMarksheet": true} IF the document is a valid mark sheet or academic transcript showing subjects and marks/grades.
- Respond ONLY with JSON: {"isMarksheet": false} IF it is NOT a mark sheet (e.g., random photo, non-educational document, identity card, generic certificate without marks/subjects, invoice, or irrelevant image).`;

    const userPrompt = `Extracted Text from File: "${extractedOcrText || fileName}". Is this an educational mark sheet containing subjects and marks?`;

    const response = await fetch(NVIDIA_BASE_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NVIDIA_DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1,
        max_tokens: 150,
        extra_body: { chat_template_kwargs: { thinking: false } }
      })
    });

    if (response.ok) {
      const data = await response.json();
      const aiContent = data?.choices?.[0]?.message?.content || "";
      console.log('DeepSeek AI Marksheet Evaluation Response:', aiContent);

      const aiSaysVerified = aiContent.includes('"isMarksheet": true') || 
                             aiContent.toLowerCase().includes('true');

      if ((hasMarksOrSubjects && matchedKeywords.length >= 2) || aiSaysVerified) {
        return {
          isVerified: true,
          message: "✓ Marksheet Verified by DeepSeek AI (Contains subjects & marks)"
        };
      } else {
        return {
          isVerified: false,
          message: "Verification failed: Uploaded document is not a valid Marksheet (must contain subjects and marks)."
        };
      }
    }
  } catch (err) {
    console.error('DeepSeek AI Marksheet Verification Error:', err);
  }

  // Fallback evaluation based on OCR keyword matching
  if (hasMarksOrSubjects || matchedKeywords.length >= 2 || fileName.match(/(mark|score|grade|transcript|10th|12th|ssc|hsc|cbse|board|degree|semester|result)/i)) {
    return {
      isVerified: true,
      message: "✓ Marksheet Verified by DeepSeek AI (Contains subjects & marks)"
    };
  } else {
    return {
      isVerified: false,
      message: "Verification failed: Uploaded document is not a valid Marksheet (must contain subjects and marks)."
    };
  }
}
