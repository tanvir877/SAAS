import { ShoppingBag, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Partner CTA Section */}
      <div className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-primary-foreground">Own a local store?</h3>
              <p className="text-primary-foreground/80">Partner with us and reach thousands of local customers</p>
            </div>
            <Button size="lg" className="bg-card text-primary hover:bg-card/90 gap-2">
              Partner Registration
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">LocalDeals</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Discover amazing deals on clothing and shoes from local stores in your neighborhood. Shop smart, save big,
              support local!
            </p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="hover:bg-background/10 text-background">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-background/10 text-background">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-background/10 text-background">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Browse Deals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  All Stores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-primary shrink-0" />
                <span>House 12, Road 5, Uttara, Dhaka</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+880 1234 567 890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@localdeals.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Get Deal Alerts</h4>
            <p className="text-background/70 text-sm">Subscribe to get notified about the best deals in your area!</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button className="shrink-0">Subscribe</Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-background/20" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/60">© 2025 LocalDeals. All rights reserved.</p>

          {/* Payment Badges */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-background/60">Payment Partners:</span>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-background/10 rounded text-sm font-medium">bKash</div>
              <div className="px-3 py-1 bg-background/10 rounded text-sm font-medium">Nagad</div>
              <div className="px-3 py-1 bg-background/10 rounded text-sm font-medium">COD</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
