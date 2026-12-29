import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://securabox.vercel.app"),
  applicationName: "SecuraBOX",
  title: "SecuraBOX — Your private digital vault",
  description:
    "Keep passwords, documents, cards, and private notes organized in one secure personal vault.",
  icons: {
    icon: { url: "/securabox-symbol.png", type: "image/png" },
    shortcut: "/securabox-symbol.png",
    apple: "/securabox-symbol.png",
  },
  openGraph: {
    type: "website",
    siteName: "SecuraBOX",
    title: "SecuraBOX — Your private digital vault",
    description:
      "Keep passwords, documents, cards, and private notes organized in one secure personal vault.",
    images: [
      {
        url: "/securabox-symbol.png",
        width: 341,
        height: 388,
        alt: "SecuraBOX logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "SecuraBOX — Your private digital vault",
    description:
      "Keep passwords, documents, cards, and private notes organized in one secure personal vault.",
    images: [{ url: "/securabox-symbol.png", alt: "SecuraBOX logo" }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
