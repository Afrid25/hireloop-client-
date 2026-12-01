import Image from "next/image"
import Link from "next/link"

import logo from "@/public/images/logo.png"

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Job discovery", href: "/discover" },
      { label: "Worker AI", href: "/features" },
      { label: "Companies", href: "/company" },
      { label: "Salary data", href: "/jobs" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { label: "Help center", href: "#" },
      { label: "Career library", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brand Guideline", href: "#" },
      { label: "Newsroom", href: "#" },
    ],
  },
]

function FacebookIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path
        d="M5 11.44V13.11C5 14.03 5.2 14.22 6.18 14.22H8.55V20.89C8.55 21.81 8.75 22 9.73 22H12.09C13.07 22 13.27 21.81 13.27 20.89V14.22H15.93C16.67 14.22 16.86 14.09 17.06 13.42L17.57 11.75C17.92 10.6 17.7 10.33 16.43 10.33H13.27V7.56C13.27 6.94 13.8 6.44 14.45 6.44H17.82C18.8 6.44 19 6.25 19 5.33V3.11C19 2.19 18.8 2 17.82 2H14.45C11.19 2 8.55 4.49 8.55 7.56V10.33H6.18C5.2 10.33 5 10.53 5 11.44Z"
        fill="white"
      />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.25C6.06 1.25 1.25 6.06 1.25 12C1.25 17.94 6.06 22.75 12 22.75C17.94 22.75 22.75 17.94 22.75 12C22.75 6.06 17.94 1.25 12 1.25ZM8 10.75C8 8.54 9.79 6.75 12 6.75C14.21 6.75 16 8.54 16 10.75C16 12.96 14.21 14.75 12 14.75C11.68 14.75 11.37 14.71 11.08 14.64L12.93 10.13C13.13 9.62 12.89 9.03 12.38 8.82C11.87 8.62 11.28 8.86 11.07 9.37L6.57 20.37C6.37 20.88 6.61 21.47 7.12 21.68C7.63 21.88 8.22 21.64 8.43 21.13L10.32 16.51C10.85 16.67 11.42 16.75 12 16.75C15.31 16.75 18 14.06 18 10.75C18 7.44 15.31 4.75 12 4.75C8.69 4.75 6 7.44 6 10.75C6 11.6 6.18 12.41 6.5 13.15C6.72 13.66 7.31 13.89 7.82 13.67C8.32 13.45 8.55 12.86 8.33 12.35C8.12 11.86 8 11.32 8 10.75Z"
        fill="white"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <rect x="2.5" y="9" width="4.5" height="12.5" rx="1" fill="white" />
      <circle cx="4.75" cy="4.75" r="2.25" fill="white" />
      <path
        d="M11 9H11.83C12.46 9 12.77 9 13.01 9.14C13.15 9.22 13.28 9.35 13.36 9.49C13.5 9.73 13.5 10.04 13.5 10.67C14.28 9.65 15.46 9 16.8 9C19.14 9 21.5 11.01 21.5 13.5V19C21.5 19.94 21.5 20.41 21.21 20.71C20.91 21 20.44 21 19.5 21H19C18.06 21 17.59 21 17.29 20.71C17 20.41 17 19.94 17 19V14.5C17 13.67 16.37 13 15.59 13C14.03 13 13.5 14.34 13.5 16V19.5C13.5 20.44 13.5 20.91 13.21 21.21C12.91 21.5 12.44 21.5 11.5 21.5H11C10.06 21.5 9.59 21.5 9.29 21.21C9 20.91 9 20.44 9 19.5V11C9 10.06 9 9.59 9.29 9.29C9.59 9 10.06 9 11 9Z"
        fill="white"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="relative z-10 bg-transparent text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[60px]">
        <div className="flex flex-col gap-[72px] rounded-[16px] bg-[#010103] py-10">
          {/* Top Row: Brand & Navigation Columns */}
          <div className="flex flex-col justify-between gap-12 lg:flex-row">
            <div className="flex max-w-[288px] flex-col gap-6">
              <Link href="/" className="w-fit">
                <Image
                  src={logo}
                  alt="Hireloop home"
                  width={154}
                  height={44}
                  className="h-[44px] w-[154px] object-contain"
                />
              </Link>
              <p className="font-manrope text-[16px] leading-[1.9] font-normal text-white/50">
                The AI-native career platform. Built for people who take their
                work seriously.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:w-[632px] lg:gap-[72px]">
              {footerColumns.map(({ title, links }) => (
                <div key={title} className="flex flex-col gap-6">
                  <h3 className="font-inter-tight text-[18px] leading-[1.4] font-medium text-[#5c53fe]">
                    {title}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {links.map(({ label, href }) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="font-manrope text-[16px] leading-[1.9] font-normal text-[#d0d5dd]/70 transition-colors hover:text-white"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row: Social Buttons & Copyright */}
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex size-10 items-center justify-center rounded-[8px] bg-white/5 p-2 transition-colors hover:bg-white/10"
              >
                <FacebookIcon />
              </a>
              <a
                href="#pinterest"
                aria-label="Pinterest"
                className="flex size-10 items-center justify-center rounded-[8px] bg-[#5c53fe] p-2 transition-opacity hover:opacity-90"
              >
                <PinterestIcon />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex size-10 items-center justify-center rounded-[8px] bg-white/5 p-2 transition-colors hover:bg-white/10"
              >
                <LinkedInIcon />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <p className="font-manrope text-[16px] leading-[1.9] font-normal text-[#acabb2]/70">
                Copyright 2024 —Programming Hero
              </p>
              <p className="font-manrope text-[16px] leading-[1.9] font-normal text-[#acabb2]">
                Terms &amp; Policy - Privacy Guideline
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
