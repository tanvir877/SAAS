"use client"

import { MapPin, Sparkles, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative bg-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-primary-foreground rounded-full" />
        <div className="absolute top-20 right-20 w-24 h-24 border-4 border-primary-foreground rounded-full" />
        <div className="absolute bottom-10 left-1/3 w-20 h-20 border-4 border-primary-foreground rounded-full" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">New deals every hour</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground text-balance leading-tight">
            Live Discounts in Your Area
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-lg mx-auto text-pretty">
            Discover amazing deals on clothing and shoes from local stores. Shop smart, support local businesses!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-card text-primary hover:bg-card/90 gap-2 w-full sm:w-auto shadow-lg">
              <Navigation className="w-5 h-5" />
              Search Near Me
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2 w-full sm:w-auto bg-transparent"
            >
              <MapPin className="w-5 h-5" />
              Browse All Stores
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 pt-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">150+</div>
              <div className="text-sm text-primary-foreground/80">Local Stores</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/30" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">500+</div>
              <div className="text-sm text-primary-foreground/80">Live Deals</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/30" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">40%</div>
              <div className="text-sm text-primary-foreground/80">Avg. Savings</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
