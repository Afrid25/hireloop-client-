"use client"

import {
  Geist,
  Geist_Mono,
  Instrument_Sans,
  Inter,
  Inter_Tight,
  Manrope,
  Plus_Jakarta_Sans,
  Rethink_Sans,
  Space_Mono,
} from "next/font/google"
import { usePathname } from "next/navigation"

import "./globals.css"
import Navbar from "@/components/Navbar"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
})

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
})

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  variable: "--font-rethink",
})

const AUTH_PATHS = ["/sign-in", "/sign-up"]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const showNavbar =
    !AUTH_PATHS.includes(pathname) && !pathname.startsWith("/dashboard")

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark",
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable,
        manrope.variable,
        plusJakartaSans.variable,
        interTight.variable,
        inter.variable,
        instrumentSans.variable,
        spaceMono.variable,
        rethinkSans.variable
      )}
    >
      <body className="bg-[#010103] text-white">
        {showNavbar && <Navbar />}
        {children}
      </body>
    </html>
  )
}
