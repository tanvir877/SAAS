import { db } from "./firebase";
import { 
  collection, 
  getDocs, 
  addDoc, 
  doc, 
  getDoc,
  setDoc,
  deleteDoc, 
  updateDoc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { Product } from "./types";

// ==========================================
// ১. সেটিংস ম্যানেজমেন্ট (Settings Functions)
// ==========================================

// গ্লোবাল সেটিংস নিয়ে আসা
export const getGlobalSettings = async () => {
  try {
    const docRef = doc(db, "settings", "global");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    // যদি ডাটাবেসে সেটিংস না থাকে তবে ডিফল্ট সেটিংস রিটার্ন করবে
    return {
      siteName: "LocalDeals",
      hotDealsEnabled: true,
      storeLocatorEnabled: true,
      onlineOrderingEnabled: true
    };
  } catch (error) {
    console.error("Error fetching settings:", error);
    return null;
  }
};

// সেটিংস আপডেট বা সেভ করা
export const updateGlobalSettings = async (settingsData: any) => {
  try {
    const docRef = doc(db, "settings", "global");
    await setDoc(docRef, {
      ...settingsData,
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    console.error("Error updating settings:", error);
    throw error;
  }
};

// ==========================================
// ২. স্টোর ম্যানেজমেন্ট ফাংশন (Store Functions)
// ==========================================

export const getStores = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "stores"));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching stores:", error);
    return [];
  }
};

export const addStore = async (storeData: any) => {
  try {
    const docRef = await addDoc(collection(db, "stores"), storeData);
    return docRef.id;
  } catch (error) {
    console.error("Error adding store:", error);
    throw error;
  }
};

export const updateStore = async (id: string, updatedData: any) => {
  try {
    const storeRef = doc(db, "stores", id);
    await updateDoc(storeRef, {
      ...updatedData,
      rating: Number(updatedData.rating) || 0,
      lat: Number(updatedData.lat) || 0,
      lng: Number(updatedData.lng) || 0,
    });
  } catch (error) {
    console.error("Error updating store:", error);
    throw error;
  }
};

export const deleteStore = async (id: string) => {
  try {
    await deleteDoc(doc(db, "stores", id));
  } catch (error) {
    console.error("Error deleting store:", error);
    throw error;
  }
};

// ==========================================
// ৩. প্রোডাক্ট ম্যানেজমেন্ট ফাংশন (Product Functions)
// ==========================================

export const getProducts = async () => {
  try {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error getting products:", error);
    return [];
  }
};

export const addProduct = async (productData: any) => {
  try {
    const docRef = await addDoc(collection(db, "products"), {
      ...productData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) { 
    console.error("Error adding product:", error);
    throw error; 
  }
};

export const deleteProduct = async (id: string) => {
  try {
    await deleteDoc(doc(db, "products", id));
  } catch (error) { 
    console.error("Error deleting product:", error);
    throw error; 
  }
};

export const updateProduct = async (id: string, updatedData: any) => {
  try {
    const productRef = doc(db, "products", id);
    await updateDoc(productRef, updatedData);
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
};