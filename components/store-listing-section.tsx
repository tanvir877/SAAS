"use client"

import { useState, useEffect } from "react"
import { Star, MapPin, Store as StoreIcon, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getStores } from "@/lib/firebase-helpers"

export function StoreListingSection() {
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  const fetchStores = async () => {
    try {
      const data = await getStores();
      // শুধুমাত্র সেই দোকানগুলো দেখাবে যেগুলোর সুইচ 'On' (isActive: true) আছে
      // আপনার ডাটাবেসে এই ফিল্ডের নাম 'isActive' বা 'enabled' হতে পারে
      const activeStores = data.filter((s: any) => s.isActive === true || s.isActive === undefined); 
      setStores(activeStores);
    } catch (error) {
      console.error("Error fetching stores:", error);
    } finally {
      setLoading(false);
    }
  }
  fetchStores();
}, []);

  if (loading) {
    return <div className="py-10 text-center text-muted-foreground">Loading local stores...</div>
  }

  return (
    <section className="py-12 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Popular Local Stores</h2>
            <p className="text-muted-foreground mt-1">Shop directly from your favorite neighborhood shops</p>
          </div>
          <Button variant="ghost" className="gap-2 text-primary font-semibold">
            View All Stores <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stores.length === 0 ? (
            <div className="col-span-full text-center py-10 text-muted-foreground">
              No stores found. Please add some from Admin Panel.
            </div>
          ) : (
            stores.map((store) => (
              <Card key={store.id} className="group hover:shadow-xl transition-all duration-300 border-none shadow-sm overflow-hidden">
                <div className="relative h-40 overflow-hidden bg-muted">
                  <img
                    src={store.imageUrl || "/placeholder.svg"}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 right-3 bg-white/90 text-primary hover:bg-white border-none shadow-sm">
                    {store.category || "General"}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg line-clamp-1">{store.name}</h3>
                    <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      {store.rating || "0.0"}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span className="truncate">{store.address || "Location not set"}</span>
                  </div>
                  <Button variant="outline" className="w-full gap-2 group-hover:bg-primary group-hover:text-white transition-colors">
                    <StoreIcon className="w-4 h-4" /> View Store
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  )
}