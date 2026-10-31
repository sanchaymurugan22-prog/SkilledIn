import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  deleteUser,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc,
  deleteDoc,
  serverTimestamp 
} from 'firebase/firestore';

// Firebase configuration for project skilled-in
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCLEljYIKKM2YzG8dicJV5WQNMn5450MeE",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "skilled-in.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "skilled-in",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "skilled-in.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "452324901890",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:452324901890:web:b78ed2d09082290d2dd31b",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-2B5Z8GS5NX"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Analytics if supported
let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
}).catch(() => {});

// Initialize Firebase Authentication & Firestore Database
export const auth = getAuth(app);
export const db = getFirestore(app);

// Google Auth Provider instance
export const googleProvider = new GoogleAuthProvider();

export { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  signInWithPopup,
  doc, 
  setDoc, 
  getDoc,
  deleteDoc,
  deleteUser,
  serverTimestamp 
};

export default app;
