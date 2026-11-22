import Image from "next/image"
import { MapPin, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import backdrop from "@/public/images/cta-bg.png"
import globe from "@/public/images/globe.png"

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Devops Engineer",
]

const stats = [
  { value: "50K", label: "Active jobs" },
  { value: "12K", label: "Companies" },
  { value: "2M", label: "Job Seekers" },
  { value: "97%", label: "Satisfaction Rate" },
]

const searchFields = [
  { name: "q", placeholder: "Job title, skill or company", icon: Search },
  { name: "location", placeholder: "Location or Remote", icon: MapPin },
]

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-black text-center text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={backdrop}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <Image
          src={globe}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-32 pb-14 sm:px-6 sm:pt-40 sm:pb-20 lg:pt-44">
        <div className="mx-auto mb-8 flex max-w-[400px] items-center justify-center">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-linear-to-r from-transparent to-[#393940]"
          />
          <p className="inline-flex min-h-9 items-center gap-2.5 rounded-full border border-[#242427] border-b-transparent bg-linear-to-b from-[#171719] to-[#050506] px-3 font-mono text-xs leading-none whitespace-nowrap text-[#85858a] min-[360px]:px-4 min-[360px]:text-sm">
            <span aria-hidden="true" className="text-base">
              💼
            </span>
            <span>
              <strong className="font-bold text-white">50,000+</strong> NEW JOBS
              THIS MONTH
            </span>
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-linear-to-l from-transparent to-[#393940]"
          />
        </div>

        <h1
          id="hero-title"
          className="mx-auto mt-6 max-w-4xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Find Your Dream Job Today
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-300 sm:mt-6">
          Hireloop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role &mdash;
          faster.
        </p>

        <form
          action="/jobs"
          method="get"
          aria-label="Find jobs"
          role="search"
          className="mx-auto mt-8 grid max-w-2xl gap-2 rounded-xl border border-white/15 bg-white/5 p-2 shadow-lg backdrop-blur-md sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
        >
          {searchFields.map(({ name, placeholder, icon: Icon }) => (
            <label
              key={name}
              className="flex min-w-0 items-center gap-2 rounded-lg bg-white/5 px-3 text-white/80 focus-within:ring-2 focus-within:ring-violet-400 focus-within:ring-inset"
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only">{placeholder}</span>
              <input
                type="search"
                name={name}
                placeholder={placeholder}
                className="min-h-11 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/60 sm:text-sm"
              />
            </label>
          ))}
          <Button
            type="submit"
            size="icon-lg"
            aria-label="Search jobs"
            className="h-11 w-full bg-violet-600 text-white hover:bg-violet-700 focus-visible:ring-violet-300 sm:w-11"
          >
            <Search aria-hidden="true" />
          </Button>
        </form>

        <ul
          aria-label="Trending positions"
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {trendingPositions.map((position) => (
            <li
              key={position}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80"
            >
              {position}
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-16 max-w-2xl text-lg font-medium text-balance sm:mt-24 sm:text-xl">
          Assisting over 15,000 job seekers find their dream positions.
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col-reverse gap-1 rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm sm:p-5"
            >
              <dt className="text-xs text-white/70">{label}</dt>
              <dd className="text-2xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
