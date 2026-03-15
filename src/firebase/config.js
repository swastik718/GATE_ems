import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "event-management-sys-dbcee.firebaseapp.com",
  projectId: "event-management-sys-dbcee",
  storageBucket: "event-management-sys-dbcee.firebasestorage.app",
  messagingSenderId: "522768531784",
  appId: "1:522768531784:web:cf49735d83bbd97c47b37d",
  measurementId: "G-XP7JLE75JZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
