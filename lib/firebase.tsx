import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
import { getFirestore, type Firestore } from "firebase/firestore"
import { getAuth, type Auth } from "firebase/auth"
import { getStorage, type FirebaseStorage } from "firebase/storage"

// =============================================================================
// FIREBASE CONFIGURATION FOR LOCALDEALS
// =============================================================================
//
// HOW TO SET UP:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project (or use existing)
// 3. Go to Project Settings > General > Your Apps
// 4. Click "Add App" and select Web (</>)
// 5. Register the app and copy the config values below
// 6. Enable Firestore Database in the Firebase Console
// 7. Enable Authentication (Email/Password) if needed
// 8. Enable Storage for product images
//
// SECURITY NOTE:
// - For production, set up proper Firestore Security Rules
// - Never expose admin credentials on the client side
// - Use environment variables for sensitive data
// =============================================================================

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "YOUR_APP_ID",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "YOUR_MEASUREMENT_ID",
}

// Initialize Firebase (singleton pattern to prevent multiple instances)
let app: FirebaseApp
let db: Firestore
let auth: Auth
let storage: FirebaseStorage

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}

db = getFirestore(app)
auth = getAuth(app)
storage = getStorage(app)

export { app, db, auth, storage }

// =============================================================================
// FIRESTORE COLLECTION REFERENCES
// =============================================================================
// Use these constants for consistent collection naming across the app

export const COLLECTIONS = {
  PRODUCTS: "products",
  STORES: "stores",
  USERS: "users",
  ORDERS: "orders",
  SETTINGS: "settings",
} as const

// =============================================================================
// EXAMPLE: FIRESTORE DATA STRUCTURE
// =============================================================================
//
// products/{productId}
// {
//   name: "Men's Sports Sneakers",
//   originalPrice: 3500,
//   discountedPrice: 2450,
//   storeName: "Bata",
//   storeId: "store_123",
//   imageUrl: "https://...",
//   isHotDeal: true,
//   category: "Shoes",
//   createdAt: Timestamp,
//   updatedAt: Timestamp
// }
//
// stores/{storeId}
// {
//   name: "Bata",
//   logo: "https://...",
//   category: "Shoes",
//   location: "Uttara",
//   isActive: true,
//   createdAt: Timestamp
// }
// =============================================================================
