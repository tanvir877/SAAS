import { Product } from "./types"

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Men's Sports Sneakers",
    price: 3500,
    stock: 50,
    category: "Shoes",
    status: "Active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Ladies Floral Summer Dress",
    price: 2800,
    stock: 30,
    category: "Clothing",
    status: "Active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Formal Leather Shoes",
    price: 4200,
    stock: 20,
    category: "Shoes",
    status: "Draft",
    createdAt: new Date().toISOString(),
  },
]
export const mockStores = [
  { id: "1", name: "Store A" },
  { id: "2", name: "Store B" }
];