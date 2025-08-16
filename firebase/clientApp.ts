import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Validate that all required environment variables are present
const requiredEnvVars = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID'
];

console.log('Firebase Config Environment Variables:');
requiredEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (!value) {
    console.error(`Missing required environment variable: ${varName}`);
  } else {
    console.log(`${varName}: ${value.substring(0, 10)}...`);
  }
});

console.log('Full Firebase Config:', firebaseConfig);

/**
 * Initialize Firebase (Changes made as Next.JS uses server side rendering). 
 * If the app is already initialized, then use the existing app.
 * If the app is not initialized, then initialize the app.
 * This way, when the app is already initialized in the server, it is not re-initialized in the client.
 */
let app;
try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
  throw error;
}

// Initialize Firebase services
let firestore: ReturnType<typeof getFirestore>, auth: ReturnType<typeof getAuth>, storage: ReturnType<typeof getStorage>;
try {
  firestore = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
  console.log('Firebase services initialized successfully');
  
  // Test Firestore connection
  if (typeof window !== 'undefined') {
    console.log('Testing Firestore connection...');
    // This is just a test to see if we can connect
    console.log('Firestore instance:', firestore);
  }
} catch (error) {
  console.error('Error initializing Firebase services:', error);
  throw error;
}

// Initialize Analytics only in browser environment
let analytics = null;
if (typeof window !== 'undefined') {
  isSupported().then(yes => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  }).catch(error => {
    console.warn('Analytics not supported:', error);
  });
}

export { firestore, auth, storage, analytics };