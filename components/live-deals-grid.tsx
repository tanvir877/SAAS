"use client"

import { useState, useEffect } from "react"
import { MapPin, ShoppingCart, Store, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getProducts } from "@/lib/firebase-helpers"
import type { Product } from "@/lib/types"

// প্রাইস ফরম্যাট করার ফাংশন
function formatPrice(price: any): string {
  const safePrice = Number(price) || 0; 
  return `৳${safePrice.toLocaleString("en-BD")}`;
}

export function LiveDealsGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        // ফিল্টার লজিক: স্ট্যাটাস Active থাকলে অথবা স্ট্যাটাস না থাকলেও (নতুন আইটেম) দেখাবে
        const activeProducts = data.filter((p: any) => p.status === "Active" || !p.status);
        setProducts(activeProducts as Product[]);
      } catch (error) {
        console.error("Error fetching deals:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) {
    return <div className="py-20 text-center text-muted-foreground">Loading hot deals...</div>
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary uppercase tracking-wide">Live Now</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Hot Deals Near You</h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Updated just now</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.length === 0 ? (
            <div className="col-span-full text-center text-muted-foreground py-10">
              No active deals found. Please add products from Admin Panel.
            </div>
          ) : (
            products.map((product) => (
              <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow border-none shadow-md">
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <img
                    src={(product as any).imageUrl || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* হট ব্যাজ লজিক */}
                  {(product as any).isHotDeal && (
                    <Badge className="absolute top-2 right-2 bg-red-500 text-white border-none shadow-sm">Hot</Badge>
                  )}
                </div>
                <CardContent className="p-3 md:p-4 space-y-3">
                  {/* প্রোডাক্টের নাম - টাইটেল বা নাম যাই থাক সেটা শো করবে */}
                  <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {product.name || (product as any).title || "Untitled Product"}
                  </h3>
                  
<div className="flex items-baseline gap-2">
  {/* অফার প্রাইস (এটি সবসময় দেখাবে) */}
  <span className="text-lg md:text-xl font-bold text-primary">
    {formatPrice(product.price || (product as any).discountPrice)}
  </span>
  
  {/* ক্রসড অরিজিনাল প্রাইস (এটি এখন নিশ্চিতভাবে দেখাবে) */}
  {Number((product as any).originalPrice) > 0 && (
    <span className="text-sm text-muted-foreground line-through italic">
      {formatPrice((product as any).originalPrice)}
    </span>
  )}
</div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Store className="w-3 h-3 text-primary" />
                      <span className="truncate max-w-[80px]">{(product as any).storeName || "Store"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500" />
                      <span>0.5 km</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Button size="sm" className="flex-1 gap-1">
                      <ShoppingCart className="w-3 h-3" />
                      <span className="hidden sm:inline">Order</span>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 gap-1 bg-transparent">
                      <MapPin className="w-3 h-3" />
                      <span className="hidden sm:inline">Visit</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  )
}