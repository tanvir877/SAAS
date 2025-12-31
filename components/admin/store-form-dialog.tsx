"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import type { Store } from "@/lib/types"

interface StoreFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (store: Omit<Store, "id" | "createdAt">) => void
  initialData?: Store | null
}

const categories = ["Menswear", "Ladies Fashion", "Shoes"]
const locations = ["Uttara", "Dhanmondi", "Mirpur"]

export function StoreFormDialog({ open, onOpenChange, onSubmit, initialData }: StoreFormDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    address: "", // location এর বদলে address ব্যবহার করা ভালো
    imageUrl: "", // logo এর বদলে imageUrl
    isActive: true,
    rating: 4.5, // ডিফল্ট রেটিং
  })

  // ডাটাবেস থেকে আসা তথ্য ফর্মে সেট করা
  useEffect(() => {
    if (initialData && open) {
      setFormData({
        name: initialData.name || "",
        category: initialData.category || "",
        address: (initialData as any).address || (initialData as any).location || "",
        imageUrl: initialData.imageUrl || (initialData as any).logo || "",
        isActive: initialData.isActive !== undefined ? initialData.isActive : true,
        rating: initialData.rating || 4.5,
      })
    } else if (open) {
      setFormData({
        name: "",
        category: "",
        address: "",
        imageUrl: "",
        isActive: true,
        rating: 4.5,
      })
    }
  }, [initialData, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      name: formData.name,
      category: formData.category,
      address: formData.address,
      imageUrl: formData.imageUrl,
      isActive: formData.isActive,
      rating: Number(formData.rating),
    } as any)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Store" : "Add New Store"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="storeName">Store / Brand Name</Label>
            <Input
              id="storeName"
              placeholder="e.g., Bata, Aarong, Apex"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="storeCategory">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="storeCategory">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeLocation">Location Area</Label>
              <Select
                value={formData.address}
                onValueChange={(value) => setFormData({ ...formData, address: value })}
              >
                <SelectTrigger id="storeLocation">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="storeLogo">Image/Logo URL</Label>
            <Input
              id="storeLogo"
              placeholder="https://image-url.com"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label htmlFor="storeActive" className="text-base font-medium">Active Status</Label>
              <p className="text-sm text-muted-foreground">Show this store on the website</p>
            </div>
            <Switch
              id="storeActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-red-500 hover:bg-red-600">
              {initialData ? "Update Store" : "Add Store"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}