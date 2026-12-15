import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter_Tight, Instrument_Serif, Inter, Space_Mono } from "next/font/google"
import "./globals.css"
import { PageTransition } from "@/components/page-transition"
import { OrigamiCursor } from "@/components/origami-cursor"
import { AmbientCranes } from "@/components/ambient-cranes"

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export const metadata: Metadata = {
  title: "Nitika Patodi - Creative Designer",
  description: "Portfolio of Nitika Patodi, a multi-disciplinary visual designer and problem solver",
  generator: "v0.app",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="font-sans antialiased">
        <AmbientCranes />
        <OrigamiCursor />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  )
}
