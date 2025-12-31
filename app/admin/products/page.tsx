"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Tag, Store as StoreIcon, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { getProducts, addProduct, deleteProduct, getStores } from "@/lib/firebase-helpers"
import { uploadImage } from "@/lib/cloudinary"

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    storeName: "",
    originalPrice: "",
    discountPrice: "",
    category: "Menswear",
    imageUrl: ""
  })

  useEffect(() => {
    const fetchData = async () => {
      const pData = await getProducts()
      const sData = await getStores()
      setProducts(pData)
      setStores(sData)
      setLoading(false)
    }
    fetchData()
  }, [])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    const url = await uploadImage(file)
    if (url) setFormData(prev => ({ ...prev, imageUrl: url }))
    setIsUploading(false)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const id = await addProduct(formData)
      setProducts([{ id, ...formData }, ...products])
      setIsDialogOpen(false)
      setFormData({ title: "", storeName: "", originalPrice: "", discountPrice: "", category: "Menswear", imageUrl: "" })
    } catch (error) { alert("Failed to save product") }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Delete this deal?")) {
      await deleteProduct(id)
      setProducts(products.filter(p => p.id !== id))
    }
  }

  if (loading) return <div className="p-10 text-center">Loading Deals...</div>

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Deal Management</h1>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Add New Deal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="h-40 bg-muted relative">
              <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded">
                {product.category}
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg leading-tight mb-1">{product.title}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                <StoreIcon className="h-3 w-3" /> {product.storeName}
              </p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-bold text-primary">৳{product.discountPrice}</span>
                <span className="text-sm text-muted-foreground line-through">৳{product.originalPrice}</span>
              </div>
              <Button onClick={() => handleDelete(product.id)} variant="outline" className="w-full text-destructive gap-2">
                <Trash2 className="h-4 w-4" /> Remove Deal
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader><DialogTitle>Add New Discount Deal</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Deal Title (e.g. 50% Off Blue Shirt)</Label>
              <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Select Store</Label>
                <Select onValueChange={(v) => setFormData({...formData, storeName: v})}>
                  <SelectTrigger><SelectValue placeholder="Select Store" /></SelectTrigger>
                  <SelectContent>
                    {stores.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select onValueChange={(v) => setFormData({...formData, category: v})} defaultValue="Menswear">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Menswear">Menswear</SelectItem>
                    <SelectItem value="Ladies Fashion">Ladies Fashion</SelectItem>
                    <SelectItem value="Shoes">Shoes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Regular Price</Label><Input type="number" value={formData.originalPrice} onChange={(e) => setFormData({...formData, originalPrice: e.target.value})} /></div>
              <div className="space-y-2"><Label>Discount Price</Label><Input type="number" value={formData.discountPrice} onChange={(e) => setFormData({...formData, discountPrice: e.target.value})} /></div>
            </div>

            <div className="space-y-2">
              <Label>Product Image</Label>
              <Input type="file" accept="image/*" onChange={handleImageUpload} />
              {isUploading && <p className="text-xs animate-pulse">Uploading to Cloudinary...</p>}
            </div>

            <DialogFooter><Button type="submit" className="w-full" disabled={isUploading || !formData.imageUrl}>Post Deal</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}