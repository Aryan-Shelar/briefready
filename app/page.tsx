import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { BriefAnalyzer } from "@/components/brief-analyzer"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <HeroSection />
        <StatsSection />
        <BriefAnalyzer />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}