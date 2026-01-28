import type React from "react"
import type { Metadata } from "next"
import { Lora, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _lora = Lora({ subsets: ["latin"] })
const _poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] })

export const metadata: Metadata = {
  title: "Pentol Cak Udin - Pentol & Bakso Terbaik",
  description: "Pentol dan Bakso lezat dari Cak Udin. Buka Senin-Minggu, 10:30-15:00 WIB",
  generator: "v0.app",

  icons: {
    icon: [
      {
        url: "/logo.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/logo.ico",
  },

  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
