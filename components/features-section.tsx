"use client"

import type React from "react"

import { FileText, ListChecks, Lightbulb, LayoutList, Files, BrainCircuit, Sparkles } from "lucide-react"
import { Reveal } from "@/components/reveal"

const features = [
  {
    icon: FileText,
    title: "Smart Document Summarization",
    description: "Generate concise summaries from lengthy documents, so the essentials are clear in a single read.",
  },
  {
    icon: ListChecks,
    title: "Key Point Extraction",
    description: "Automatically identify the most important information and surface it as clear, scannable points.",
  },
  {
    icon: Lightbulb,
    title: "Important Insights",
    description: "Discover critical findings, facts and takeaways that are easy to miss in dense, lengthy text.",
  },
  {
    icon: LayoutList,
    title: "Structured Brief Generation",
    description: "Transform unorganized content into readable, structured briefs with consistent sections.",
  },
  {
    icon: Files,
    title: "Multi-Format Support",
    description: "Work with the formats you already use. BriefReady supports PDF, DOCX and TXT documents.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Analysis",
    description: "Understand document context and identify the information that is relevant to you.",
  },
]

function FeatureCard({ feature }: { feature: (typeof features)[number] }) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-card"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--accent) 12%, transparent), transparent 70%)",
        }}
      />
      <div className="relative">
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors duration-300 group-hover:bg-accent/15">
          <feature.icon className="h-6 w-6 text-foreground transition-colors duration-300 group-hover:text-accent" />
        </div>
        <h3 className="font-mono text-lg font-semibold">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
      </div>
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <Sparkles className="h-4 w-4" />
            <span className="font-mono uppercase tracking-wider">Features</span>
          </div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything You Need to Understand Any Document.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            BriefReady converts lengthy and complex documents into clear, structured and actionable briefs.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <FeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
