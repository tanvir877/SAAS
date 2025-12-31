import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { LiveDealsGrid } from "@/components/live-deals-grid"
import { StoreListingSection } from "@/components/store-listing-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LiveDealsGrid />
        <StoreListingSection />
      </main>
      <Footer />
    </div>
  )
}
