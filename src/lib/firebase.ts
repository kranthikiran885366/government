import { initializeApp } from 'firebase/app';
import { getFirestore, enableIndexedDbPersistence, connectFirestoreEmulator } from 'firebase/firestore';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDummyKeyForDevelopment',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'govwatch-demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'govwatch-demo',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'govwatch-demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '123456789012',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:123456789012:web:abcdef1234567890'
};

let app;
let db;
let auth;
let storage;
let messaging: any = null;
let isEmulator = false;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
  messaging = typeof window !== 'undefined' ? getMessaging(app) : null;

  // Check if running in development and use emulator
  if (import.meta.env.DEV && window.location.hostname === 'localhost') {
    try {
      connectFirestoreEmulator(db, 'localhost', 8080);
      connectAuthEmulator(auth, 'http://localhost:9099');
      isEmulator = true;
    } catch (e) {
      // Emulator already connected or not running
    }
  }

  // Enable offline persistence
  enableIndexedDbPersistence(db).catch((err: any) => {
    if (err.code === 'failed-precondition') {
      console.warn('Multiple tabs open, persistence can only be enabled in one tab at a time.');
    } else if (err.code === 'unimplemented') {
      console.warn('The current browser doesn\'t support persistence.');
    }
  });

  // Handle foreground messages
  if (messaging) {
    onMessage(messaging, (payload) => {
      console.log('Message received:', payload);
    });
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
  console.warn('Firebase is not properly configured. Please set up your environment variables.');
}

export { db, auth, storage, messaging, isEmulator };

// Push notification setup
export const initializeNotifications = async () => {
  try {
    if (!messaging) return null;

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY || 'BDummyVapidKey'
      });
      return token;
    }
    return null;
  } catch (error) {
    console.error('Notification initialization failed:', error);
    return null;
  }
};
