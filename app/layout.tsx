import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LocalDeals - Hyperlocal Discount Aggregator for Bangladesh",
  description:
    "A SaaS web platform connecting local clothing and shoe retailers with nearby consumers. Discover live discounts, browse partner stores, and shop smarter in Uttara, Dhanmondi, and Mirpur.",
  keywords: [
    "local deals",
    "discounts",
    "Bangladesh",
    "clothing",
    "shoes",
    "Dhaka",
    "Uttara",
    "Dhanmondi",
    "Mirpur",
    "shopping",
  ],
  generator: "v0.app",
  applicationName: "LocalDeals",
  authors: [{ name: "LocalDeals Team" }],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "LocalDeals - Live Discounts Near You",
    description: "Discover amazing deals on clothing and shoes from local stores in Bangladesh.",
    type: "website",
    locale: "en_BD",
  },
}

export const viewport: Viewport = {
  themeColor: "#ea580c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
