import Image from "next/image"
import Link from "next/link"

import ctaBg from "@/public/images/cta-bg.png"

export default function Cta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[#010103] text-center text-white"
    >
      {/* Background Wireframe Grid & Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="relative h-[964px] w-[1440px] shrink-0">
          <div className="absolute -left-[53px] top-0 h-[1075px] w-[1546px] opacity-50">
            <Image
              src={ctaBg}
              alt=""
              fill
              sizes="1546px"
              className="object-cover object-top"
            />
          </div>
          <div
            className="absolute top-[171px] left-0 h-[838px] w-[1440px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,4,11,0) 0%, #000000 100%)",
            }}
          />
          <div
            className="absolute top-[1px] -left-[29px] h-[1037px] w-[1498px] rounded-full"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 50%, #5c53fe 0%, rgba(92,83,254,0.6) 29%, rgba(92,83,254,0.5) 52%, rgba(92,83,254,0) 100%)",
            }}
          />
        </div>
      </div>

      {/* Foreground CTA Content */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-4 pt-[153px] pb-[118px] sm:px-6 lg:px-[60px]">
        <div className="flex w-full max-w-[792px] flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-4">
            <h2
              id="cta-heading"
              className="max-w-[688px] font-rethink text-4xl leading-[1.2] font-medium tracking-[-1.5px] text-white sm:text-5xl lg:text-[64px]"
            >
              Your next role is
              <br />
              already looking for you
            </h2>
            <p className="max-w-[792px] font-manrope text-base leading-[1.6] font-normal text-white/70 sm:text-[20px]">
              Build a profile in three minutes. The matches start arriving
              tomorrow morning.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/sign-up"
              className="inline-flex h-[58px] min-w-[234px] items-center justify-center rounded-[12px] border border-[#090a15]/10 bg-white px-6 py-4 font-manrope text-[18px] leading-[1.45] font-semibold text-[#0b0b14] shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-opacity hover:opacity-90"
            >
              Create a free account
            </Link>
            <Link
              href="#pricing"
              className="inline-flex h-[58px] min-w-[150px] items-center justify-center rounded-[12px] border border-[#d7d7d7]/30 bg-[#0e0b16] px-6 py-4 font-manrope text-[18px] leading-[1.45] font-medium text-white transition-colors hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
