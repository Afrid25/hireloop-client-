"use client"

import { useState } from "react"
import Link from "next/link"

function StarterCrownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path
        d="M28.2 10.79C27.83 10.6 27.4 10.52 26.99 10.57C26.57 10.63 26.18 10.81 25.87 11.09L23.09 13.59C23.01 13.66 22.92 13.71 22.82 13.74C22.71 13.77 22.6 13.77 22.5 13.75C22.39 13.73 22.3 13.68 22.21 13.62C22.13 13.55 22.06 13.47 22.01 13.37L17.94 4.77C17.77 4.41 17.51 4.12 17.18 3.91C16.85 3.7 16.47 3.59 16.08 3.59H16.03C15.63 3.6 15.24 3.72 14.91 3.94C14.59 4.17 14.33 4.48 14.18 4.85L10.59 13.37C10.55 13.47 10.49 13.56 10.41 13.63C10.32 13.7 10.23 13.75 10.12 13.77C10.02 13.8 9.91 13.8 9.81 13.78C9.7 13.75 9.61 13.7 9.52 13.64L6.03 10.78C5.72 10.52 5.33 10.36 4.92 10.32C4.51 10.29 4.1 10.37 3.74 10.57C3.38 10.77 3.09 11.07 2.9 11.43C2.71 11.8 2.64 12.21 2.68 12.62L4.05 23.98C4.15 24.81 4.55 25.58 5.18 26.14C5.81 26.69 6.62 27 7.46 27H24.55C25.39 27 26.2 26.69 26.83 26.14C27.46 25.58 27.86 24.81 27.96 23.98L29.29 12.86C29.35 12.45 29.27 12.03 29.07 11.65C28.88 11.28 28.57 10.98 28.2 10.79ZM21.34 20.66H19.27C19.12 21.42 18.71 22.09 18.11 22.58C17.52 23.07 16.77 23.33 16 23.33C15.23 23.33 14.49 23.07 13.89 22.58C13.3 22.09 12.89 21.42 12.74 20.66H10.67C10.49 20.66 10.32 20.59 10.2 20.47C10.07 20.34 10 20.17 10 20C10 19.82 10.07 19.65 10.2 19.52C10.32 19.4 10.49 19.33 10.67 19.33H12.74C12.89 18.58 13.3 17.9 13.89 17.41C14.49 16.93 15.23 16.66 16 16.66C16.77 16.66 17.52 16.93 18.11 17.41C18.71 17.9 19.12 18.58 19.27 19.33H21.34C21.51 19.33 21.68 19.4 21.81 19.52C21.93 19.65 22 19.82 22 20C22 20.17 21.93 20.34 21.81 20.47C21.68 20.59 21.51 20.66 21.34 20.66Z"
        fill="#5c53fe"
      />
      <circle cx="16" cy="20" r="2" fill="#5c53fe" />
    </svg>
  )
}

function GrowthChartIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path
        d="M8.56 17.65H5.72C4.71 17.65 3.89 18.47 3.89 19.48V28.32C3.89 29.33 4.71 30.15 5.72 30.15H8.56C9.57 30.15 10.39 29.33 10.39 28.32V19.48C10.39 18.47 9.57 17.65 8.56 17.65Z"
        fill="#5c53fe"
      />
      <path
        d="M17.55 14.15H14.71C13.7 14.15 12.88 14.97 12.88 15.98V28.32C12.88 29.33 13.7 30.15 14.71 30.15H17.55C18.56 30.15 19.38 29.33 19.38 28.32V15.98C19.38 14.97 18.56 14.15 17.55 14.15Z"
        fill="#5c53fe"
      />
      <path
        d="M26.54 11.07H23.7C22.69 11.07 21.87 11.89 21.87 12.9V28.32C21.87 29.33 22.69 30.15 23.7 30.15H26.54C27.55 30.15 28.37 29.33 28.37 28.32V12.9C28.37 11.89 27.55 11.07 26.54 11.07Z"
        fill="#5c53fe"
      />
      <path
        d="M30 6.26L28.55 1.85L23.18 2.76C23.04 2.77 22.91 2.81 22.79 2.88C22.67 2.95 22.56 3.04 22.48 3.15C22.4 3.26 22.34 3.39 22.3 3.52C22.27 3.65 22.27 3.79 22.29 3.93C22.37 4.21 22.55 4.44 22.79 4.59C23.04 4.73 23.33 4.78 23.61 4.72L25.56 4.39C23.56 6.52 17.28 10.82 2.95 13.13C2.81 13.14 2.67 13.17 2.55 13.23C2.42 13.3 2.31 13.38 2.22 13.49C2.13 13.6 2.06 13.73 2.03 13.86C1.99 14 1.98 14.14 2 14.28C2.07 14.56 2.25 14.8 2.5 14.95C2.74 15.11 3.04 15.16 3.32 15.1C18 12.73 24.92 8.27 27.38 5.51L27.79 6.8C27.9 7.07 28.1 7.29 28.35 7.41C28.61 7.54 28.91 7.57 29.18 7.49C29.32 7.47 29.45 7.42 29.57 7.34C29.69 7.27 29.79 7.17 29.86 7.06C29.94 6.94 29.99 6.81 30.02 6.67C30.04 6.54 30.04 6.4 30 6.26Z"
        fill="#5c53fe"
      />
    </svg>
  )
}

function PremiumThunderIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path
        d="M16.67 28.82C16.55 28.82 16.43 28.81 16.31 28.79C15.93 28.71 15.58 28.51 15.32 28.23C15.03 27.91 14.86 27.5 14.84 27.06L14.6 19.91H9.47C8.85 19.91 8.28 19.6 7.94 19.08C7.61 18.56 7.56 17.91 7.81 17.35L13.66 4.25C14.01 3.47 14.84 3.04 15.68 3.21C16.52 3.38 17.12 4.09 17.14 4.95L17.3 12L22.56 12.1C23.17 12.11 23.73 12.43 24.06 12.95C24.39 13.47 24.44 14.11 24.19 14.67L18.32 27.74C18.14 28.14 17.83 28.46 17.45 28.65C17.2 28.76 16.94 28.82 16.67 28.82Z"
        fill="#5c53fe"
      />
    </svg>
  )
}

function PlusFeatureIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <path
        d="M13.25 4C13.25 3.31 12.69 2.75 12 2.75C11.31 2.75 10.75 3.31 10.75 4V20C10.75 20.69 11.31 21.25 12 21.25C12.69 21.25 13.25 20.69 13.25 20V4Z"
        fill="white"
      />
      <path
        d="M4 10.75C3.31 10.75 2.75 11.31 2.75 12C2.75 12.69 3.31 13.25 4 13.25H20C20.69 13.25 21.25 12.69 21.25 12C21.25 11.31 20.69 10.75 20 10.75H4Z"
        fill="white"
      />
    </svg>
  )
}

function ArrowPlanIcon({ dark = false }: { dark?: boolean }) {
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
        d="M17.85 11.65L12.35 6.15C12.15 5.96 11.84 5.96 11.65 6.16C11.46 6.36 11.46 6.66 11.65 6.86L16.29 11.5H6.5C6.22 11.5 6 11.73 6 12C6 12.28 6.22 12.5 6.5 12.5H16.29L11.65 17.15C11.45 17.34 11.44 17.66 11.63 17.86C11.83 18.06 12.14 18.06 12.34 17.87L12.35 17.86L17.85 12.36C18.05 12.16 18.05 11.85 17.85 11.65Z"
        fill={dark ? "#010103" : "#ffffff"}
      />
    </svg>
  )
}

const plans = [
  {
    name: "Starter",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    icon: StarterCrownIcon,
    featured: false,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1‑click apply, unlimited",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: "$17",
    yearlyPrice: "$13",
    icon: GrowthChartIcon,
    featured: true,
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1‑click apply, unlimited",
    ],
  },
  {
    name: "Premium",
    monthlyPrice: "$99",
    yearlyPrice: "$74",
    icon: PremiumThunderIcon,
    featured: false,
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
]

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly")

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-[#010103] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-16 px-4 py-[120px] sm:px-6 lg:px-[60px]">
        {/* Section Header */}
        <div className="flex max-w-[488px] flex-col items-center gap-4 text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 bg-[#5c53fe]"
            />
            <span className="font-space-mono text-base leading-[1.2] font-normal tracking-normal text-white/80 uppercase sm:text-[20px]">
              PRICING
            </span>
            <span
              aria-hidden="true"
              className="size-2 shrink-0 bg-[#5c53fe]"
            />
          </div>
          <h2
            id="pricing-heading"
            className="max-w-[488px] font-manrope text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:text-[48px]"
          >
            Pay for the leverage, not the listings
          </h2>
        </div>

        {/* Toggle + Cards Container */}
        <div className="flex w-full max-w-[1320px] flex-col items-center gap-6">
          {/* Monthly / Yearly Toggle */}
          <div
            role="tablist"
            aria-label="Billing frequency"
            className="inline-flex h-[59px] items-center gap-2 rounded-[36px] border border-[#f6f6f6]/10 bg-white/15 p-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={`inline-flex h-[43px] items-center justify-center rounded-[40px] border border-[#090a15]/10 px-4 py-2 font-inter text-[18px] leading-[1.5] font-medium tracking-[-0.02em] transition-colors ${
                billing === "monthly"
                  ? "bg-white text-[#010103]"
                  : "bg-[#090a15]/5 text-white hover:bg-white/10"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={`inline-flex h-[43px] items-center justify-center gap-2 rounded-[40px] border border-[#090a15]/10 py-2 pr-2 pl-3 font-inter text-[18px] leading-[1.5] font-medium tracking-[-0.02em] transition-colors ${
                billing === "yearly"
                  ? "bg-white text-[#010103]"
                  : "bg-[#090a15]/5 text-white hover:bg-white/10"
              }`}
            >
              <span>Yearly</span>
              <span className="inline-flex h-[27px] items-center justify-center rounded-[24px] border border-[#7a7b8f]/10 bg-[#dc02ce] px-2.5 py-2 font-sans text-[16px] leading-none font-normal tracking-[-0.2px] text-white">
                25%
              </span>
            </button>
          </div>

          {/* 3 Price Cards */}
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map(
              ({
                name,
                monthlyPrice,
                yearlyPrice,
                icon: Icon,
                featured,
                features,
              }) => {
                const price =
                  billing === "monthly" ? monthlyPrice : yearlyPrice

                return (
                  <article
                    key={name}
                    className={`flex min-h-[450px] flex-col justify-between gap-[72px] rounded-[24px] p-6 ${
                      featured
                        ? "border border-white/20 bg-[#151516] shadow-[inset_0_0_32px_8px_rgba(120,120,120,0.25)]"
                        : "border border-[#f6efe1]/20 bg-[#010103]"
                    }`}
                  >
                    <div className="flex flex-col gap-8">
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-[#595959]/40 p-2">
                            <Icon />
                          </div>
                          <h3 className="font-plus-jakarta text-[24px] leading-[1.4] font-normal tracking-[-0.5px] text-white">
                            {name}
                          </h3>
                        </div>

                        <div className="flex items-end gap-1">
                          <span className="font-plus-jakarta text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-white">
                            {price}
                          </span>
                          <span className="pb-2 font-inter-tight text-[14px] leading-[1.7] font-normal text-white">
                            /month
                          </span>
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="flex flex-col gap-3">
                        <p className="font-inter text-[18px] leading-[1.5] font-medium tracking-[-0.02em] text-white">
                          Start building your insights hub:
                        </p>
                        <ul className="flex flex-col gap-4">
                          {features.map((featureText) => (
                            <li
                              key={featureText}
                              className="flex items-center gap-3"
                            >
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-[6px] border border-[#f6efe1]/10 bg-[#595959]/30 p-1">
                                <PlusFeatureIcon />
                              </span>
                              <span className="font-inter text-[16px] leading-[1.7] font-normal text-white/70">
                                {featureText}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Plan Action Button */}
                    <Link
                      href="/sign-up"
                      className={`inline-flex h-[55px] w-full items-center justify-between rounded-[12px] px-6 py-3.5 font-manrope text-[16px] leading-[1.7] font-semibold tracking-[-0.02em] transition-opacity hover:opacity-90 ${
                        featured
                          ? "bg-white text-[#010103]"
                          : "bg-[#595959]/50 text-white"
                      }`}
                    >
                      <span>Choose This Plan</span>
                      <ArrowPlanIcon dark={featured} />
                    </Link>
                  </article>
                )
              }
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
