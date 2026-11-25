"use client"

import { Geist, Geist_Mono } from "next/font/google"
import { usePathname } from "next/navigation"

import "./globals.css"
import Navbar from "@/components/Navbar"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const AUTH_PATHS = ["/sign-in", "/sign-up"]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const showNavbar = !AUTH_PATHS.includes(pathname)

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        {showNavbar && <Navbar />}
        {children}
      </body>
    </html>
  )
}
