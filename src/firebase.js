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

// Debug: log config (will show in browser console)
console.log('Firebase config check:', {
  hasApiKey: !!firebaseConfig.apiKey,
  hasProjectId: !!firebaseConfig.projectId,
  hasAppId: !!firebaseConfig.appId,
  apiKeyPreview: firebaseConfig.apiKey ? firebaseConfig.apiKey.slice(0, 10) + '...' : 'MISSING',
  projectIdPreview: firebaseConfig.projectId || 'MISSING'
});

// Check if config has required fields
function hasRequiredConfig(config) {
  return config.apiKey && config.projectId && config.appId;
}

let app = null;
let auth = null;
let db = null;
let firebaseError = null;

if (hasRequiredConfig(firebaseConfig)) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log('Firebase initialized successfully');
  } catch (err) {
    firebaseError = err;
    console.error('Firebase initialization failed:', err.message);
  }
} else {
  firebaseError = new Error('Firebase not configured. Add valid config to GitHub Secrets (VITE_FIREBASE_*).');
  console.warn(firebaseError.message);
}

// Export auth/db (may be null if not configured)
export { auth, db, firebaseError };
export default app;