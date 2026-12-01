import Cta from "@/components/cta"
import Features from "@/components/features"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import JobDiscovery from "@/components/job-discovery"
import Pricing from "@/components/pricing"
import Stats from "@/components/stats"

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#010103] text-white">
      <Hero />
      <Stats />
      <JobDiscovery />
      <Features />
      <Pricing />
      <Cta />
      <Footer />
    </main>
  )
}
