import type React from "react"
import "./globals.css" // Import globals.css at the top of the file
import { Geist, Geist_Mono } from "next/font/google"
// Add Inter font for better typography
import { Inter } from "next/font/google"
import { LayoutWrapper } from "./layout-wrapper"
import { Analytics } from "./analytics" // Assuming Analytics component is imported from analytics.tsx
import type { Metadata } from "next"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
// Import Inter font
const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  // Update metadata for Recipe App
  title: "RecipeApp - Gestisci le tue ricette",
  description: "Discover e manage recipes with ingredients you have at home",
  generator: "v0.app",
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it">
      <body className={`font-sans antialiased`}>
        <LayoutWrapper>{children}</LayoutWrapper>
        <Analytics />
      </body>
    </html>
  )
}
