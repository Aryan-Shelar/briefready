import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { CodeSection } from "@/components/code-section"
import { UploadSection } from "@/components/upload-section"
import { OutputPreview } from "@/components/output-preview"
import { DashboardPreview } from "@/components/dashboard-preview"
import { EnterpriseSection } from "@/components/enterprise-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <CodeSection />
        <UploadSection />
        <OutputPreview />
        <DashboardPreview />
        <EnterpriseSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
