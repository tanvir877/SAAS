"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ProductFormDialog } from "@/components/admin/product-form-dialog"

// টাইপ এবং হেল্পার ফাংশন ইমপোর্ট
import type { Product } from "@/lib/types"
import { addProduct, getProducts, deleteProduct, updateProduct } from "@/lib/firebase-helpers"

function formatPrice(price: number): string {
  return `৳${price.toLocaleString("en-BD")}`
}

interface ProductsClientProps {
  data: Product[];
}

export function ProductsClient({ data }: ProductsClientProps) {
  // ডাটাবেস থেকে আসা ডাটা দিয়ে স্টেট শুরু হবে
  const [products, setProducts] = useState<Product[]>(data)
  const [searchQuery, setSearchQuery] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // পেজ লোড হওয়ার সময় রিয়েল ডাটা ফেচ করা
  useEffect(() => {
    const fetchRealProducts = async () => {
      try {
        const realData = await getProducts();
       setProducts(realData as Product[]); // এখানে 'as Product[]' যোগ করে টাইপ নিশ্চিত করুন
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchRealProducts();
  }, []);

  // সার্চ ফিল্টারিং লজিক
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // নতুন প্রোডাক্ট অ্যাড করা
  const handleAddProduct = async (formData: any) => {
    const newProductData = {
      name: formData.name,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      stock: 50,
      category: formData.category,
      status: "Active",
      createdAt: new Date().toISOString(),
      storeName: formData.storeName || "",
      imageUrl: formData.imageUrl || "",
      isHotDeal: formData.isHotDeal || false,
    };

    try {
      const newId = await addProduct(newProductData);
      const newProductWithId = { ...newProductData, id: newId } as Product;
      setProducts([newProductWithId, ...products]);
      setDialogOpen(false);
      alert("Product saved successfully!");
    } catch (error) {
      console.error("Failed to add:", error);
      alert("Product save failed!");
    }
  }

  // প্রোডাক্ট আপডেট করা
  const handleUpdateProduct = async (formData: any) => {
    if (!editingProduct) return;

    const updatedData = {
      name: formData.name,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      storeName: formData.storeName,
      category: formData.category,
      imageUrl: formData.imageUrl,
      isHotDeal: formData.isHotDeal,
    };

    try {
      await updateProduct(editingProduct.id, updatedData);
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...p, ...updatedData } : p
      ));
      setDialogOpen(false);
      setEditingProduct(null);
      alert("Product updated!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update product.");
    }
  }

  // প্রোডাক্ট ডিলেট করা
const handleDeleteProduct = async (id: string) => { // এখানে (id: string) নিশ্চিত করুন
  if (confirm("Are you sure?")) {
    try {
      await deleteProduct(id); // হেল্পার ফাইল থেকে আসবে
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error);
    }
  }
};
  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingProduct(null)
    setDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">Product Management</h1>
          <p className="text-muted-foreground">Add, edit, and manage your product listings</p>
        </div>
        <Button onClick={openAddDialog} className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Product
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>All Products ({filteredProducts.length})</CardTitle>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.storeName}</p>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                        <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.status === "Active" ? "default" : "secondary"}>
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

    <ProductFormDialog
  open={dialogOpen}
  onOpenChange={setDialogOpen}
  onSubmit={(formData) => {
    if (editingProduct) {
      handleUpdateProduct(formData);
    } else {
      handleAddProduct(formData);
    }
  }}
  initialData={editingProduct}
/>
    </div>
  )
}