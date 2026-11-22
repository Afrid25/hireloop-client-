"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import logo from "@/public/images/logo.png"

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
  { label: "Sign In", href: "/sign-in" },
]

const linkClasses =
  "block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-violet-600"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="sticky top-0 z-50 h-0 px-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="relative top-4 mx-auto grid w-full max-w-[1200px] grid-cols-[1fr_auto] items-center gap-x-4 rounded-2xl border border-slate-200/60 bg-white/95 px-4 shadow-sm backdrop-blur-md md:grid-cols-[1fr_auto_1fr] md:px-6"
        onKeyDown={(event) => {
          if (
            event.key === "Escape" &&
            isOpen &&
            toggleRef.current?.getClientRects().length
          ) {
            setIsOpen(false)
            toggleRef.current.focus()
          }
        }}
      >
        <Link
          href="/"
          className="my-3 w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-violet-600"
          onClick={() => setIsOpen(false)}
        >
          <Image src={logo} alt="Hireloop home" className="h-8 w-auto" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="my-2 grid size-11 place-items-center rounded-lg text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-600 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>

        <div
          id="main-navigation"
          className={`${isOpen ? "grid" : "hidden"} col-span-full max-h-[calc(100dvh-5rem)] gap-2 overflow-auto border-t border-slate-200 py-3 md:col-span-2 md:grid md:grid-cols-[auto_1fr] md:items-center md:gap-4 md:overflow-visible md:border-0`}
        >
          <ul className="grid gap-1 md:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={linkClasses}
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/get-started"
            className="rounded-lg bg-violet-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm shadow-violet-500/30 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 md:justify-self-end"
            onClick={() => setIsOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  )
}
