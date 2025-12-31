export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  stock: number;
  category: string;
  status: string;
  createdAt: string;
  imageUrl: string;
  storeName: string;
  isHotDeal: boolean;
}

// এই অংশটি যোগ করুন যেন স্টোর ফরমের এরর চলে যায়
export interface Store {
  id: string;
  name: string;
  category: string;
  address: string;    // আমরা ফর্মে address ব্যবহার করছি
  imageUrl: string;   // লোগো বা ছবির জন্য
  isActive: boolean;
  rating: number;
  createdAt?: any;
}