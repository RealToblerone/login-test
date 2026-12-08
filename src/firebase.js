import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase config from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Check if config appears valid (not demo/placeholder values)
function isValidConfig(config) {
  return config.apiKey &&
         config.projectId &&
         !config.apiKey.includes('demo') &&
         !config.apiKey.includes('your_');
}

let app = null;
let auth = null;
let db = null;
let firebaseError = null;

if (isValidConfig(firebaseConfig)) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    firebaseError = err;
    console.error('Firebase initialization failed:', err);
  }
} else {
  firebaseError = new Error('Firebase not configured. Add valid config to .env.local and GitHub Secrets.');
  console.warn(firebaseError.message);
}

// Export auth/db (may be null if not configured)
export { auth, db, firebaseError };
export default app;