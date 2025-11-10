// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// --- Firebase Configuration ---
// IMPORTANT: Replace this with YOUR Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzOc26IOJy6VQwuegbWezly1K0dH4eNzE",
  authDomain: "fountain-rez-visitor-managment.firebaseapp.com",
  projectId: "fountain-rez-visitor-managment",
  storageBucket: "fountain-rez-visitor-managment.appspot.com",
  messagingSenderId: "714393589427",
  appId: "1:714393589427:web:33a6b3cf770143b48782c6"
};

// --- Global Firebase & App Variables ---
const appId = 'visitor-app-default';
let app, auth, db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (e) {
  console.error("Error initializing Firebase:", e);
}

// --- Firestore Collection Paths ---
export const userProfilePath = (userId) => `/artifacts/${appId}/users/${userId}/roles/profile`;
export const overnightRequestCollectionPath = () => `/artifacts/${appId}/public/data/overnightRequests`;
export const dayVisitorLogCollectionPath = () => `/artifacts/${appId}/public/data/dayVisitorLogs`;

/**
 * Generates a random 6-digit code.
 */
export const generateCheckInCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Check if a room is single (ends with 08 or 15)
 */
export const isSingleRoom = (roomNumber) => {
  const baseRoom = roomNumber.split('.')[0];
  const lastTwoDigits = baseRoom.slice(-2);
  return lastTwoDigits === '08' || lastTwoDigits === '15';
};

/**
 * Get base room number (e.g., "101.1" -> "101")
 */
export const getBaseRoom = (roomNumber) => {
  return roomNumber.split('.')[0];
};

// --- Export the essentials ---
export { app, auth, db, appId };
