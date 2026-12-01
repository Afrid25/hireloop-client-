"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import logo from "@/public/images/logo.png"

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "#pricing" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="sticky top-0 z-50 h-0 px-4 sm:px-6 lg:px-[60px]">
      <nav
        aria-label="Main navigation"
        className="relative top-6 mx-auto flex min-h-[74px] w-full max-w-[1320px] flex-wrap items-center justify-between rounded-[16px] bg-[#222222] py-2 pr-2 pl-6 text-white shadow-lg"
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
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-[#5c53fe]"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={logo}
            alt="Hireloop home"
            width={154}
            height={44}
            priority
            className="h-[44px] w-[154px] object-contain"
          />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="mr-2 grid size-11 place-items-center rounded-lg text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#5c53fe] md:hidden"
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
          className={`${
            isOpen ? "flex" : "hidden"
          } w-full flex-col gap-4 border-t border-white/10 pt-4 pb-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:py-0 md:pl-8`}
        >
          <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-10">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="block font-sans text-[16px] leading-[1.8] font-normal tracking-[-0.2px] text-white transition-opacity hover:opacity-80"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-[#a8a8a8]/40 md:block"
          />

          <div className="flex flex-col gap-3 sm:flex-row md:items-center md:gap-4">
            <Link
              href="/sign-in"
              className="inline-flex h-[58px] items-center justify-center rounded-[12px] px-6 py-4 font-manrope text-[18px] leading-[1.45] font-semibold text-[#5c53fe] shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/5"
              onClick={() => setIsOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex h-[52px] items-center justify-center rounded-[12px] border border-[#090a15]/10 bg-[#5c53fe] px-6 py-4 font-instrument text-[18px] leading-[1.45] font-medium text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-opacity hover:opacity-95"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
