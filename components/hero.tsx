import Image from "next/image"

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

function BriefcaseBadgeIcon() {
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
      <g>
        <path
          d="M17.77 4.96H16.59C16.59 3.12 14.53 1.63 12 1.63C9.47 1.63 7.42 3.12 7.42 4.96H6.24C6.24 3.72 6.86 2.57 7.99 1.72C9.07 0.9 10.49 0.45 12 0.45C13.51 0.45 14.94 0.9 16.02 1.72C17.15 2.57 17.77 3.72 17.77 4.96Z"
          fill="url(#briefcase_handle)"
        />
        <path
          d="M16.01 1.72C15.47 1.3 14.83 0.98 14.14 0.77V2.01C15.59 2.57 16.59 3.68 16.59 4.96H17.76C17.76 3.72 17.14 2.57 16.01 1.72Z"
          fill="url(#briefcase_handle_shadow)"
        />
        <path
          d="M8.32 4.25L8.16 4.18C7.55 3.94 6.88 3.94 6.27 4.18L6.1 4.25C5.82 4.36 5.63 4.64 5.63 4.94V6.57C5.63 6.98 5.97 7.32 6.38 7.32H8.05C8.46 7.32 8.8 6.98 8.8 6.57V4.94C8.8 4.64 8.61 4.36 8.32 4.25Z"
          fill="url(#briefcase_clip_l)"
        />
        <path
          d="M17.89 4.25L17.73 4.18C17.12 3.94 16.45 3.94 15.84 4.18L15.67 4.25C15.39 4.36 15.2 4.64 15.2 4.94V6.57C15.2 6.98 15.54 7.32 15.95 7.32H17.62C18.03 7.32 18.37 6.98 18.37 6.57V4.94C18.37 4.64 18.18 4.36 17.89 4.25Z"
          fill="url(#briefcase_clip_r)"
        />
        <path
          d="M14.89 2.94C12.97 2.11 11.02 2.11 9.11 2.94C8.8 3.07 8.44 2.95 8.28 2.66C8.11 2.37 7.94 2.07 7.78 1.78C7.58 1.44 7.73 1.01 8.08 0.85C10.64 -0.28 13.35 -0.28 15.91 0.85C16.27 1.01 16.41 1.44 16.22 1.78C16.05 2.07 15.89 2.37 15.72 2.66C15.55 2.95 15.19 3.07 14.89 2.94Z"
          fill="url(#briefcase_grip)"
        />
        <path
          d="M5.34 24H4.31C3.99 24 3.73 23.73 3.73 23.41V22.49H5.93V23.41C5.93 23.73 5.67 24 5.34 24Z"
          fill="#4A4A4A"
        />
        <path
          d="M19.68 24H18.65C18.33 24 18.07 23.73 18.07 23.41V22.49H20.27V23.41C20.27 23.73 20.01 24 19.68 24Z"
          fill="#4A4A4A"
        />
        <path
          d="M21 23.29H2.99C1.58 23.29 0.43 22.15 0.43 20.74V8.63C0.43 7.22 1.58 6.07 2.99 6.07H21C22.41 6.07 23.56 7.22 23.56 8.63V20.74C23.56 22.15 22.41 23.29 21 23.29Z"
          fill="url(#briefcase_body)"
        />
        <path
          d="M0.43 17.36V20.73C0.43 22.14 1.58 23.29 2.99 23.29H21C22.41 23.29 23.56 22.14 23.56 20.73V17.36H0.43Z"
          fill="url(#briefcase_bottom)"
        />
        <path
          d="M21.87 15.47L12.87 16.25C12.29 16.3 11.71 16.3 11.13 16.25L2.13 15.47C0.92 15.36 0 14.36 0 13.15V7.75C0 6.34 1.15 5.19 2.56 5.19H21.44C22.85 5.19 24 6.34 24 7.75V13.15C24 14.36 23.08 15.36 21.87 15.47Z"
          fill="url(#briefcase_flap)"
        />
        <path
          d="M14.04 11.19H9.97C9.76 11.19 9.59 11.01 9.59 10.8V10.16C9.59 9.95 9.76 9.78 9.97 9.78H14.04C14.25 9.78 14.42 9.95 14.42 10.16V10.8C14.42 11.01 14.25 11.19 14.04 11.19Z"
          fill="url(#briefcase_plate)"
        />
        <path
          d="M6.2 17.22H4.7C4.37 17.22 4.11 16.96 4.11 16.63V15.67H6.79V16.63C6.79 16.96 6.53 17.22 6.2 17.22Z"
          fill="url(#briefcase_buckle_l)"
        />
        <path
          d="M6.56 16.23L6.4 16.3C5.79 16.54 5.12 16.54 4.51 16.3L4.34 16.23C4.06 16.12 3.87 15.84 3.87 15.54V13.91C3.87 13.5 4.21 13.16 4.62 13.16H6.29C6.7 13.16 7.04 13.5 7.04 13.91V15.54C7.04 15.84 6.85 16.12 6.56 16.23Z"
          fill="url(#briefcase_buckle_top_l)"
        />
        <path
          d="M19.28 17.22H17.78C17.45 17.22 17.19 16.96 17.19 16.63V15.67H19.87V16.63C19.87 16.96 19.61 17.22 19.28 17.22Z"
          fill="url(#briefcase_buckle_r)"
        />
        <path
          d="M19.64 16.23L19.48 16.3C18.87 16.54 18.2 16.54 17.59 16.3L17.42 16.23C17.14 16.12 16.95 15.84 16.95 15.54V13.91C16.95 13.5 17.29 13.16 17.7 13.16H19.37C19.78 13.16 20.12 13.5 20.12 13.91V15.54C20.12 15.84 19.93 16.12 19.64 16.23Z"
          fill="url(#briefcase_buckle_top_r)"
        />
      </g>
      <defs>
        <linearGradient id="briefcase_handle" x1="12" y1="0.45" x2="12" y2="4.96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6EEFF" />
          <stop offset="1" stopColor="#BAC8FA" />
        </linearGradient>
        <linearGradient id="briefcase_handle_shadow" x1="15.95" y1="0.77" x2="15.95" y2="4.96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A7B7F1" stopOpacity="0" />
          <stop offset="1" stopColor="#A7B7F1" />
        </linearGradient>
        <linearGradient id="briefcase_clip_l" x1="7.21" y1="4" x2="7.21" y2="7.32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
        <linearGradient id="briefcase_clip_r" x1="16.78" y1="4" x2="16.78" y2="7.32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
        <linearGradient id="briefcase_grip" x1="12" y1="0" x2="12" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5A5A5A" />
          <stop offset="1" stopColor="#444444" />
        </linearGradient>
        <linearGradient id="briefcase_body" x1="4" y1="6.07" x2="20" y2="23.29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C86D36" />
          <stop offset="1" stopColor="#883F2E" />
        </linearGradient>
        <linearGradient id="briefcase_bottom" x1="12" y1="17.36" x2="12" y2="23.29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#883F2E" stopOpacity="0" />
          <stop offset="1" stopColor="#6D3326" />
        </linearGradient>
        <linearGradient id="briefcase_flap" x1="3" y1="5.19" x2="21" y2="16.3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C86D36" />
          <stop offset="1" stopColor="#883F2E" />
        </linearGradient>
        <linearGradient id="briefcase_plate" x1="12" y1="9.78" x2="12" y2="11.19" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6EEFF" />
          <stop offset="1" stopColor="#BAC8FA" />
        </linearGradient>
        <linearGradient id="briefcase_buckle_l" x1="5.45" y1="15.67" x2="5.45" y2="17.22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
        <linearGradient id="briefcase_buckle_top_l" x1="5.45" y1="13.16" x2="5.45" y2="16.48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
        <linearGradient id="briefcase_buckle_r" x1="18.53" y1="15.67" x2="18.53" y2="17.22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
        <linearGradient id="briefcase_buckle_top_r" x1="18.53" y1="13.16" x2="18.53" y2="16.48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEE45A" />
          <stop offset="1" stopColor="#FEA613" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function SearchInputIcon() {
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
      <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="1.5" />
      <path
        d="M17.5 17.5L22 22"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LocationInputIcon() {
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
        d="M12.93 21.76C12.64 21.92 12.33 22 12 22C11.67 22 11.36 21.92 11.07 21.76C7.2 19.36 3 15.91 3 10.93C3 6.03 7.13 2 12 2C16.87 2 21 6.03 21 10.93C21 15.9 16.8 19.38 12.93 21.76Z"
        stroke="white"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="11" r="3.5" stroke="white" strokeWidth="1.5" />
    </svg>
  )
}

function SearchButtonIcon() {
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
        d="M11 1C5.48 1 1 5.48 1 11C1 16.52 5.48 21 11 21C16.52 21 21 16.52 21 11C21 5.48 16.52 1 11 1ZM3 11C3 6.58 6.58 3 11 3C15.42 3 19 6.58 19 11C19 15.42 15.42 19 11 19C6.58 19 3 15.42 3 11Z"
        fill="white"
      />
      <path
        d="M18.21 16.79C17.82 16.4 17.18 16.4 16.79 16.79C16.4 17.18 16.4 17.82 16.79 18.21L21.29 22.71C21.68 23.1 22.32 23.1 22.71 22.71C23.1 22.32 23.1 21.68 22.71 21.29L18.21 16.79Z"
        fill="white"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#010103] text-center text-white"
    >
      {/* Top Magenta / Violet Glows (Figma Exclude Boolean Op) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[70px] -z-10 flex justify-center overflow-hidden"
      >
        <div className="relative h-[1952px] w-[1840px] shrink-0">
          {/* Top magenta/purple exclude glow */}
          <div
            className="absolute top-0 left-0 h-[350px] w-[1840px] opacity-50 blur-[140px]"
            style={{
              background:
                "radial-gradient(50% 100% at 50% 0%, #dc02ce 0%, rgba(97,79,251,0.5) 60%, transparent 100%)",
            }}
          />

          {/* Starfield dots */}
          <div className="absolute top-[608px] left-[330px] h-[731px] w-[1180px]">
            <Image
              src="/images/hero-stars.png"
              alt=""
              fill
              sizes="1180px"
              className="object-cover blur-[1px]"
              priority
            />
          </div>

          {/* World Map Vector */}
          <div className="absolute top-[682px] left-[39px] h-[741px] w-[1744px] opacity-95 blur-[18px]">
            <Image
              src="/images/hero-map.svg"
              alt=""
              fill
              sizes="1744px"
              className="object-contain"
              priority
            />
          </div>

          {/* Planet Glow Ellipses */}
          <div className="absolute top-[891px] left-[302px] h-[1037px] w-[1236px] rounded-full bg-[#5c53fe] blur-[148px]" />
          <div
            className="absolute top-[915px] left-[316px] h-[1037px] w-[1208px] rounded-full"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 50%, #5c53fe 0%, rgba(92,83,254,0.6) 29%, rgba(92,83,254,0.5) 52%, rgba(92,83,254,0) 100%)",
            }}
          />
          <div className="absolute top-[915px] left-[316px] h-[1037px] w-[1208px] rounded-full bg-[#010103]" />
        </div>
      </div>

      {/* Hero Foreground Content */}
      <div className="mx-auto max-w-[1440px] px-4 pt-[274px] pb-[286px] sm:px-6 lg:px-[60px]">
        <div className="mx-auto flex max-w-[784px] flex-col items-center gap-12">
          {/* Badge + Title + Subtitle */}
          <div className="flex w-full flex-col items-center gap-8">
            {/* Pill Badge with Flanking Gradient Lines */}
            <div className="flex w-full max-w-[549px] items-center justify-center p-px">
              <span
                aria-hidden="true"
                className="hidden h-px w-16 opacity-70 sm:block"
                style={{
                  background: "linear-gradient(90deg, #010123 0%, #a8a8a8 100%)",
                }}
              />
              <div
                className="inline-flex min-h-[48px] items-center justify-center gap-4 rounded-[24px] border border-white/15 px-5 py-3 shadow-[inset_0_0_6px_6px_rgba(0,0,0,0.1)] sm:px-6"
                style={{
                  background: "linear-gradient(180deg, #474747 0%, #010102 100%)",
                }}
              >
                <BriefcaseBadgeIcon />
                <span className="font-space-mono text-sm leading-[1.2] font-normal tracking-normal text-white uppercase sm:text-[20px]">
                  50,000+ NEW JOBS THIS MONTH
                </span>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-px w-16 opacity-70 sm:block"
                style={{
                  background: "linear-gradient(90deg, #a8a8a8 0%, #010123 100%)",
                }}
              />
            </div>

            {/* Heading & Description */}
            <div className="flex w-full flex-col items-center gap-4">
              <h1
                id="hero-title"
                className="max-w-[689px] font-manrope text-4xl leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]"
              >
                Find Your Dream Job Today
              </h1>
              <p className="max-w-[784px] font-manrope text-base leading-[1.6] font-normal text-white/70 sm:text-[20px]">
                HireLoop connects top talent with world-class companies. Browse
                thousands of curated opportunities and land your next role —
                faster.
              </p>
            </div>
          </div>

          {/* Search Bar + Trending Positions */}
          <div className="flex w-full flex-col items-center gap-6">
            <form
              action="/jobs"
              method="get"
              role="search"
              aria-label="Find jobs"
              className="flex w-full flex-col items-stretch gap-3 rounded-[16px] border border-white/20 bg-[#101010] p-2 sm:h-[64px] sm:flex-row sm:items-center sm:justify-center sm:gap-6 sm:py-2 sm:pr-2 sm:pl-6"
            >
              <label className="flex flex-1 items-center gap-2 px-2 sm:w-[316px] sm:flex-none sm:px-0">
                <SearchInputIcon />
                <span className="sr-only">Job title, skill or company</span>
                <input
                  type="text"
                  name="q"
                  placeholder="Job tilte, skill or company"
                  className="w-full bg-transparent font-sans text-[16px] leading-[1.7] font-normal text-white outline-none placeholder:text-white/80"
                />
              </label>

              <span
                aria-hidden="true"
                className="hidden h-[23px] w-px shrink-0 bg-white/20 sm:block"
              />

              <label className="flex flex-1 items-center gap-2 px-2 sm:w-[316px] sm:flex-none sm:px-0">
                <LocationInputIcon />
                <span className="sr-only">Location or Remote</span>
                <input
                  type="text"
                  name="location"
                  placeholder="Location or Remote"
                  className="w-full bg-transparent font-sans text-[16px] leading-[1.7] font-normal text-white outline-none placeholder:text-white/80"
                />
              </label>

              <button
                type="submit"
                aria-label="Search jobs"
                className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-[12px] bg-[#5c53fe] p-3 text-white transition-opacity hover:opacity-90 sm:size-12"
              >
                <SearchButtonIcon />
              </button>
            </form>

            {/* Trending Positions */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span className="font-manrope text-[16px] leading-[1.3] font-normal text-white/70">
                Trending Position
              </span>
              <ul
                aria-label="Trending positions"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                {trendingPositions.map((position) => (
                  <li
                    key={position}
                    className="inline-flex h-[33px] items-center justify-center rounded-[24px] border border-white/10 bg-[#1a1a1b] px-3 py-1.5 font-manrope text-[14px] leading-[1.5] font-normal text-white"
                  >
                    {position}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
