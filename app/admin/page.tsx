"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Store as StoreIcon, Star, MapPin, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { getStores, addStore, deleteStore, updateStore } from "@/lib/firebase-helpers"

export default function StoresPage() {
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Dialog States
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStore, setEditingStore] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    rating: "4.5",
    imageUrl: "",
    lat: "23.8103", // ঢাকা ডিফল্ট
    lng: "90.4125",
    isActive: true
  })

  useEffect(() => {
    fetchStores()
  }, [])

  const fetchStores = async () => {
    const data = await getStores()
    setStores(data)
    setLoading(false)
  }

  const openAddDialog = () => {
    setEditingStore(null)
    setFormData({ name: "", rating: "4.5", imageUrl: "", lat: "23.8103", lng: "90.4125", isActive: true })
    setIsDialogOpen(true)
  }

  const openEditDialog = (store: any) => {
    setEditingStore(store)
    setFormData({
      name: store.name,
      rating: store.rating?.toString() || "4.5",
      imageUrl: store.imageUrl || "",
      lat: store.lat?.toString() || "23.8103",
      lng: store.lng?.toString() || "90.4125",
      isActive: store.isActive ?? true
    })
    setIsDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const dataToSave = {
      ...formData,
      rating: parseFloat(formData.rating),
      lat: parseFloat(formData.lat),
      lng: parseFloat(formData.lng)
    }

    try {
      if (editingStore) {
        await updateStore(editingStore.id, dataToSave)
      } else {
        await addStore(dataToSave)
      }
      fetchStores()
      setIsDialogOpen(false)
    } catch (error) {
      alert("Save failed!")
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this store?")) {
      await deleteStore(id)
      setStores(stores.filter(s => s.id !== id))
    }
  }

  if (loading) return <div className="p-10 text-center">Loading Stores...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Store Management</h1>
        <Button onClick={openAddDialog} className="gap-2">
          <Plus className="h-4 w-4" /> Add New Store
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map((store) => (
          <Card key={store.id} className="overflow-hidden">
             <div className="h-32 bg-muted relative">
                {store.imageUrl ? (
                  <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <StoreIcon className="h-10 w-10 text-primary" />
                  </div>
                )}
             </div>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg">{store.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-yellow-600">
                    <Star className="h-3 w-3 fill-current" /> {store.rating}
                  </div>
                </div>
                <Switch 
                  checked={store.isActive} 
                  onCheckedChange={async (checked) => {
                    await updateStore(store.id, { isActive: checked })
                    fetchStores()
                  }}
                />
              </div>
              
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <MapPin className="h-3 w-3" /> Lat: {store.lat}, Lng: {store.lng}
              </div>

              <div className="flex gap-2">
                <Button onClick={() => openEditDialog(store)} variant="outline" className="flex-1 gap-2">
                  <Pencil className="h-4 w-4" /> Edit
                </Button>
                <Button onClick={() => handleDelete(store.id)} variant="outline" size="icon" className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit/Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingStore ? "Edit Store" : "Add New Store"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Store Name</Label>
              <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Rating (1-5)</Label>
                <Input type="number" step="0.1" value={formData.rating} onChange={(e) => setFormData({...formData, rating: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://..." />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Latitude</Label>
                <Input type="number" step="any" value={formData.lat} onChange={(e) => setFormData({...formData, lat: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Longitude</Label>
                <Input type="number" step="any" value={formData.lng} onChange={(e) => setFormData({...formData, lng: e.target.value})} />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}