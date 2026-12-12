import type { ReactNode } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"

export function PageShell({ children, showCta = true }: { children: ReactNode; showCta?: boolean }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-16">
        {children}
        {showCta && <CTASection />}
      </main>
      <Footer />
    </>
  )
}
