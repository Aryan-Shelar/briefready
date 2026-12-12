"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function CTASection() {
  const router = useRouter()
  return (
    <section className="relative overflow-hidden border-t border-border/40 bg-card/30 py-24 sm:py-32">
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden" aria-hidden="true">
        <div
          className="h-[70%] w-[200%] origin-bottom animate-floor"
          style={{
            background: `
              linear-gradient(to right, #3a3a3a 2px, transparent 2px),
              linear-gradient(to bottom, #3a3a3a 2px, transparent 2px)
            `,
            backgroundSize: "4rem 4rem",
            transform: "perspective(500px) rotateX(60deg)",
            maskImage: "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
          }}
        />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Make Every Document Easier to Understand.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Spend less time reading. Spend more time understanding.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group w-full transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 sm:w-auto"
              onClick={() => router.push("/workspace")}
            >
              Start Using BriefReady
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent transition-all hover:-translate-y-0.5 sm:w-auto"
              onClick={() => router.push("/sample-brief")}
            >
              View a Sample Brief
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
