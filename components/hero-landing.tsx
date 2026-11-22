"use client"

import { Briefcase, Search as SearchIcon, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const trendingPositions = ["Product Designer", "AI Engineering", "Devops Engineer"]

export default function HeroLanding() {
  return (
    <section className="relative w-full bg-black overflow-hidden">
      {/* Hero background - subtle dot pattern */}
      <div className="absolute inset-0 z-0 bg-black">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/dots.png')] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-32 md:pt-32 md:pb-40 lg:px-8">
        {/* Badge */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-8 w-8 rounded-full bg-gray-900/80 flex items-center justify-center border border-gray-700">
            <Briefcase className="size-3.5 text-violet-400" />
          </div>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            50,000+ NEW JOBS THIS MONTH
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold text-white tracking-tight text-center mb-6 lg:text-6xl">
          Find Your Dream Job Today
        </h1>

        {/* Subtitle */}
        <p className="text-slate-300 text-base max-w-2xl mx-auto mb-10 leading-relaxed text-center">
          HireLoop connects top talent with world-class companies. Browse thousands of
          curated opportunities and land your next role — faster.
        </p>

        {/* Search bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 shadow-lg">
            <div className="flex items-center gap-1.5 text-white/70">
              <SearchIcon className="size-4" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/50"
              />
            </div>
            <div className="h-5 w-px bg-white/20" />
            <div className="flex items-center gap-1.5 text-white/70">
              <MapPin className="size-4" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/50"
              />
            </div>
            <Button
              size="sm"
              className="px-4 bg-violet-600 text-white hover:bg-violet-700 active:bg-violet-800 transition-all shadow-sm shadow-violet-500/40 rounded-xl"
            >
              <SearchIcon className="ml-0 size-3.5" />
            </Button>
          </div>
        </div>

        {/* Trending positions */}
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
          <span className="text-xs text-white/50 tracking-wider uppercase">
            Trending Position
          </span>
          <div className="flex gap-2">
            {trendingPositions.map((pos) => (
              <span
                key={pos}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                {pos}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
