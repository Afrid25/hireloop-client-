import Link from "next/link"

const jobs = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  title: "Frontend Developer",
  description:
    "Showcase your commitment to diversity and inclusion by highlighting initiatives",
  location: "New York, USA",
  type: "Hybrid",
  salary: "€25–€40/hour",
}))

function LocationBadgeIcon() {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.25C6.72 1.25 2.25 5.61 2.25 10.93C2.25 13.65 3.4 15.92 5.02 17.8C6.62 19.67 8.72 21.18 10.68 22.39L10.69 22.4L10.7 22.41C11.1 22.63 11.55 22.75 12 22.75C12.45 22.75 12.9 22.63 13.3 22.41L13.31 22.4L13.32 22.4C15.29 21.19 17.38 19.68 18.99 17.8C20.6 15.92 21.75 13.64 21.75 10.93C21.75 5.61 17.28 1.25 12 1.25ZM12 7C9.79 7 8 8.79 8 11C8 13.21 9.79 15 12 15C14.21 15 16 13.21 16 11C16 8.79 14.21 7 12 7Z"
        fill="#5c53fe"
      />
    </svg>
  )
}

function BriefcaseBadgeIcon() {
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
        d="M21.24 12.65C20.75 12.94 20.21 13.15 19.69 13.31C19.21 13.45 18.73 13.59 18.25 13.73C17.25 14.02 16.26 14.32 15.26 14.61C14.07 14.96 13.07 15.26 12 15.26C10.93 15.26 9.93 14.96 8.74 14.61C7.74 14.32 6.75 14.02 5.75 13.73C5.27 13.59 4.79 13.45 4.31 13.31C3.79 13.15 3.25 12.94 2.76 12.65C2.66 12.59 2.52 12.66 2.51 12.77C2.34 14.77 2.21 16.34 2.26 17.57C2.32 18.83 2.58 19.86 3.3 20.69C4.03 21.53 5 21.91 6.2 22.09C7.37 22.26 8.87 22.26 10.76 22.26H13.24C15.13 22.26 16.63 22.26 17.8 22.09C19 21.91 19.97 21.53 20.7 20.69C21.42 19.86 21.68 18.83 21.74 17.57C21.79 16.34 21.66 14.77 21.49 12.77C21.48 12.66 21.34 12.59 21.24 12.65Z"
        fill="#5c53fe"
      />
      <path
        d="M3.91 5.33C4.28 5.25 4.71 5.25 5.33 5.25H18.67C19.29 5.25 19.72 5.25 20.09 5.33C21.12 5.57 22 6.31 22.21 7.35C22.29 7.71 22.24 8.13 22.18 8.61C22.08 9.4 21.82 10.16 21.26 10.75C20.74 11.28 20.06 11.63 19.26 11.86L14.98 13.12C13.66 13.51 12.85 13.75 12 13.75C11.15 13.75 10.34 13.51 9.02 13.12L4.74 11.86C3.94 11.63 3.25 11.28 2.74 10.75C2.17 10.16 1.92 9.4 1.82 8.61C1.76 8.13 1.71 7.71 1.79 7.35C2 6.31 2.88 5.57 3.91 5.33Z"
        fill="#5c53fe"
      />
      <path
        d="M13.66 1.56C13.23 1.5 12.72 1.5 12.16 1.5C12.06 1.5 11.95 1.5 11.84 1.5C11.28 1.5 10.77 1.5 10.34 1.56C9.87 1.62 9.4 1.76 8.98 2.11C8.57 2.44 8.33 2.87 8.14 3.33C7.97 3.75 7.81 4.29 7.63 4.91C7.59 5.05 7.55 5.19 7.51 5.33L9.43 5.89L9.54 5.51C9.74 4.83 9.87 4.4 10 4.08C10.13 3.75 10.24 3.59 10.6 3.54C10.88 3.5 11.26 3.5 11.9 3.5H12.1C12.74 3.5 13.12 3.5 13.4 3.54C13.76 3.59 13.87 3.75 14.01 4.08C14.14 4.4 14.27 4.83 14.46 5.52L14.47 5.53L14.63 6.03L16.53 5.42L16.37 4.91C16.19 4.29 16.03 3.75 15.86 3.33C15.68 2.87 15.43 2.44 15.02 2.11C14.6 1.76 14.14 1.62 13.66 1.56Z"
        fill="#5c53fe"
      />
    </svg>
  )
}

function DollarCircleBadgeIcon() {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.25C6.06 1.25 1.25 6.06 1.25 12C1.25 17.94 6.06 22.75 12 22.75C17.94 22.75 22.75 17.94 22.75 12C22.75 6.06 17.94 1.25 12 1.25ZM12.75 7C12.75 6.59 12.41 6.25 12 6.25C11.59 6.25 11.25 6.59 11.25 7V7.42C10.63 7.53 10.07 7.76 9.61 8.1C8.97 8.57 8.5 9.27 8.5 10.13C8.5 10.88 8.77 11.57 9.46 12.03C10.08 12.45 10.95 12.61 12 12.61C12.96 12.61 13.53 12.75 13.84 12.95C14.09 13.11 14.25 13.35 14.25 13.87C14.25 14.31 14.07 14.58 13.74 14.78C13.36 15 12.76 15.14 12 15.14C11.3 15.14 10.7 14.95 10.3 14.68C9.89 14.4 9.75 14.1 9.75 13.87C9.75 13.46 9.41 13.12 9 13.12C8.59 13.12 8.25 13.46 8.25 13.87C8.25 14.76 8.78 15.47 9.46 15.92C9.96 16.26 10.58 16.49 11.25 16.58V17C11.25 17.41 11.59 17.75 12 17.75C12.41 17.75 12.75 17.41 12.75 17V16.6C13.39 16.53 14 16.37 14.51 16.06C15.26 15.62 15.75 14.88 15.75 13.87C15.75 12.95 15.41 12.18 14.66 11.69C13.97 11.25 13.04 11.11 12 11.11C11.05 11.11 10.54 10.95 10.29 10.79C10.11 10.66 10 10.49 10 10.13C10 9.87 10.14 9.57 10.5 9.31C10.86 9.05 11.38 8.86 12 8.86C12.62 8.86 13.14 9.05 13.5 9.31C13.86 9.57 14 9.87 14 10.13C14 10.54 14.34 10.88 14.75 10.88C15.16 10.88 15.5 10.54 15.5 10.13C15.5 9.27 15.03 8.57 14.39 8.1C13.93 7.76 13.37 7.53 12.75 7.42V7Z"
        fill="#5c53fe"
      />
    </svg>
  )
}

function ArrowRightIcon() {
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
        fill="white"
      />
    </svg>
  )
}

function JobCard({
  title,
  description,
  location,
  type,
  salary,
}: {
  title: string
  description: string
  location: string
  type: string
  salary: string
}) {
  return (
    <article className="flex flex-col justify-between gap-8 rounded-[24px] bg-[#151516] px-6 pt-8 pb-6">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="font-inter text-[32px] leading-[1.3] font-medium tracking-[-0.05em] text-white">
            {title}
          </h3>
          <p className="max-w-[344px] font-inter text-[16px] leading-[1.7] font-normal tracking-[-0.02em] text-white/60">
            {description}
          </p>
        </div>

        <div className="flex max-w-[344px] flex-wrap items-center gap-2">
          <span className="inline-flex h-9 items-center justify-center gap-2 rounded-[24px] bg-[#1f1f1f] px-3 py-1.5 font-inter-tight text-[14px] leading-[1.7] font-medium tracking-[0.08em] text-white">
            <LocationBadgeIcon />
            {location}
          </span>
          <span className="inline-flex h-9 items-center justify-center gap-2 rounded-[24px] bg-[#1f1f1f] px-3 py-1.5 font-inter-tight text-[14px] leading-[1.7] font-medium tracking-[0.08em] text-white">
            <BriefcaseBadgeIcon />
            {type}
          </span>
          <span className="inline-flex h-9 items-center justify-center gap-2 rounded-[24px] bg-[#1f1f1f] px-3 py-1.5 font-inter-tight text-[14px] leading-[1.7] font-medium tracking-[0.08em] text-white">
            <DollarCircleBadgeIcon />
            {salary}
          </span>
        </div>
      </div>

      <Link
        href="/jobs"
        className="inline-flex h-[55px] w-fit items-center gap-1 rounded-[12px] bg-[#151516] px-6 py-3.5 font-manrope text-[16px] leading-[1.7] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
      >
        <span>Apply Now</span>
        <ArrowRightIcon />
      </Link>
    </article>
  )
}

export default function JobDiscovery() {
  return (
    <section
      aria-labelledby="job-discovery-heading"
      className="bg-[#010103] text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-16 px-4 py-[120px] sm:px-6 lg:px-[60px]">
        {/* Section Header */}
        <div className="flex max-w-[600px] flex-col items-center gap-4 text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 bg-[#5c53fe]"
            />
            <span className="font-space-mono text-base leading-[1.2] font-normal tracking-normal text-white/80 uppercase sm:text-[20px]">
              SMART JOB DISCOVERY
            </span>
            <span
              aria-hidden="true"
              className="size-2 shrink-0 bg-[#5c53fe]"
            />
          </div>
          <h2
            id="job-discovery-heading"
            className="max-w-[488px] font-manrope text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:text-[48px]"
          >
            The roles you&apos;d never find by searching
          </h2>
        </div>

        {/* Job Cards Grid + CTA Button */}
        <div className="flex w-full max-w-[1320px] flex-col items-center gap-10">
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>

          <Link
            href="/jobs"
            className="inline-flex h-[58px] items-center justify-center rounded-[12px] border border-[#090a15]/10 bg-white px-6 py-4 font-instrument text-[18px] leading-[1.45] font-medium text-[#0b0b14] shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-opacity hover:opacity-90"
          >
            View all job open
          </Link>
        </div>
      </div>
    </section>
  )
}
