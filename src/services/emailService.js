const BREVO_API_KEY = import.meta.env.VITE_BREVO_API_KEY || "";
const SENDER_EMAIL = "sanchaymurugan22@gmail.com";
const SENDER_NAME = "SkilledIn Support";

/**
 * Sends a real transactional OTP verification email using Brevo API v3
 * @param {string} userEmail - Recipient email address
 * @param {string} otpCode - 6-digit OTP code
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function sendOtpEmail(userEmail, otpCode) {
  if (!userEmail || !userEmail.includes('@')) {
    return { success: false, message: 'Please enter a valid email address.' };
  }

  const payload = {
    sender: {
      name: SENDER_NAME,
      email: SENDER_EMAIL
    },
    to: [
      {
        email: userEmail
      }
    ],
    subject: "Your Verification Code - SkilledIn",
    htmlContent: `
      <div style="font-family: Arial, sans-serif; padding: 24px; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
        <div style="text-align: center; padding-bottom: 20px; border-bottom: 1px solid #f1f5f9;">
          <h1 style="color: #1e3a8a; margin: 0; font-size: 24px; font-weight: 800;">SkilledIn</h1>
          <p style="color: #64748b; font-size: 14px; margin-top: 4px;">Where AI Meets Talent</p>
        </div>
        <div style="padding: 24px 0; text-align: center;">
          <h2 style="color: #0f172a; font-size: 20px; margin-top: 0;">Email Verification Code</h2>
          <p style="color: #475569; font-size: 15px; line-height: 1.6;">
            Here is a verification OTP to verify your email in <strong>SkilledIn</strong>:
          </p>
          <div style="background-color: #eff6ff; border: 2px dashed #2563eb; border-radius: 12px; padding: 16px; display: inline-block; margin: 16px 0;">
            <span style="font-size: 32px; font-weight: 900; color: #2563eb; letter-spacing: 6px; font-family: monospace;">${otpCode}</span>
          </div>
          <p style="color: #94a3b8; font-size: 13px; margin-bottom: 0;">
            This code will expire in 5 minutes. If you did not request this code, please ignore this email.
          </p>
        </div>
        <div style="border-top: 1px solid #f1f5f9; padding-top: 16px; text-align: center; color: #94a3b8; font-size: 12px;">
          &copy; 2026 SkilledIn Platform. All rights reserved.
        </div>
      </div>
    `
  };

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": BREVO_API_KEY
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const data = await response.json();
      console.log('Brevo OTP sent successfully:', data);
      return { success: true, message: `Real verification email sent to ${userEmail} via Brevo!` };
    } else {
      const errorData = await response.json().catch(() => ({}));
      console.error('Brevo API Error:', response.status, errorData);
      return { 
        success: false, 
        message: errorData.message || `Brevo Error (${response.status})` 
      };
    }
  } catch (error) {
    console.error('Failed to send OTP via Brevo API:', error);
    return { success: false, message: 'Network error sending OTP email.' };
  }
}
