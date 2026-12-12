"use client"

import { useState } from "react"
import {
  Layers,
  FileText,
  AlignLeft,
  ListChecks,
  Lightbulb,
  AlertTriangle,
  CheckSquare,
  Clock,
  ArrowRight,
} from "lucide-react"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"
import { sampleBrief, sampleDocument, sampleExcerpt, type BriefSectionKey } from "@/lib/sample-data"

const sections: { key: BriefSectionKey; label: string; icon: typeof FileText }[] = [
  { key: "overview", label: "Document Overview", icon: FileText },
  { key: "summary", label: "Executive Summary", icon: AlignLeft },
  { key: "points", label: "Key Points", icon: ListChecks },
  { key: "findings", label: "Important Findings", icon: Lightbulb },
  { key: "critical", label: "Critical Information", icon: AlertTriangle },
  { key: "actions", label: "Action Items", icon: CheckSquare },
]

function SectionContent({ active }: { active: BriefSectionKey }) {
  switch (active) {
    case "overview":
      return (
        <dl className="grid grid-cols-2 gap-3">
          {[
            { label: "Document", value: sampleDocument.title },
            { label: "Type", value: sampleDocument.type },
            { label: "Length", value: `${sampleDocument.pages} pages · ${sampleDocument.words.toLocaleString()} words` },
            { label: "Reading time", value: `~${sampleDocument.readingMinutes} min → ${sampleDocument.briefMinutes} min brief` },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
          <div className="col-span-2 rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
            <dt className="text-xs text-muted-foreground">Parties</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">{sampleDocument.parties}</dd>
          </div>
        </dl>
      )
    case "summary":
      return <p className="text-sm leading-relaxed text-foreground/90 text-pretty">{sampleBrief.summary}</p>
    case "points":
      return (
        <ul className="flex flex-col gap-3">
          {sampleBrief.keyPoints.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="text-foreground/90">{point}</span>
            </li>
          ))}
        </ul>
      )
    case "findings":
      return (
        <div className="flex flex-col gap-3">
          {sampleBrief.findings.map((finding) => (
            <div key={finding.title} className="rounded-lg border border-border/40 bg-[#1c1c1c] p-4">
              <p className="font-mono text-sm font-semibold">{finding.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{finding.detail}</p>
            </div>
          ))}
        </div>
      )
    case "critical":
      return (
        <dl className="divide-y divide-border/60 rounded-lg border border-border/40 bg-[#1c1c1c]">
          {sampleBrief.critical.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-4 px-4 py-3">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="text-right font-mono text-sm font-medium text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      )
    case "actions":
      return (
        <ul className="flex flex-col gap-3">
          {sampleBrief.actions.map((action) => (
            <li key={action.task} className="flex items-start gap-3 rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
              <span className="mt-0.5 h-4 w-4 shrink-0 rounded border border-accent/60" aria-hidden="true" />
              <span className="flex-1 text-sm leading-relaxed text-foreground/90">{action.task}</span>
              <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                {action.owner}
              </span>
            </li>
          ))}
        </ul>
      )
  }
}

export function OutputPreview() {
  const [active, setActive] = useState<BriefSectionKey>("summary")
  const activeSection = sections.find((s) => s.key === active)!

  return (
    <section id="output-preview" className="scroll-mt-16 border-y border-border/40 bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <Layers className="h-4 w-4" />
            <span className="font-mono uppercase tracking-wider">Sample Brief</span>
          </div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Complex Information. Simplified Beautifully.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            {"A 38-page services agreement, condensed into a brief you can read in three minutes. Select a section to see the source text it draws from."}
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-5" delay={100}>
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-[#141414] lg:col-span-2">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <span className="truncate font-mono text-xs text-muted-foreground">{sampleDocument.fileName}</span>
              <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />~{sampleDocument.readingMinutes} min read
              </span>
            </div>
            <div className="flex flex-col gap-4 bg-[#0d0d0d] p-5 font-serif text-sm leading-relaxed text-muted-foreground">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
                Excerpt · Pages 6–21
              </p>
              {sampleExcerpt.map((paragraph, i) => (
                <p key={i}>
                  {paragraph.map((segment, j) =>
                    segment.section ? (
                      <mark
                        key={j}
                        className={cn(
                          "rounded px-0.5 transition-colors duration-300",
                          segment.section === active ||
                            (active === "summary" && segment.section !== "actions") ||
                            (active === "points" && segment.section === "critical")
                            ? "bg-accent/30 text-foreground"
                            : "bg-accent/10 text-muted-foreground",
                        )}
                      >
                        {segment.text}
                      </mark>
                    ) : (
                      <span key={j}>{segment.text}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>

          <div className="hidden items-center justify-center lg:hidden" aria-hidden="true">
            <ArrowRight className="h-5 w-5 text-accent" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-accent/40 bg-[#141414] shadow-lg shadow-accent/5 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <span className="font-mono text-xs text-foreground">BriefReady brief</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">Sample</span>
            </div>
            <div className="flex flex-col md:flex-row">
              <div
                role="tablist"
                aria-label="Brief sections"
                className="flex gap-2 overflow-x-auto border-b border-border/60 p-3 md:w-56 md:flex-col md:border-b-0 md:border-r"
              >
                {sections.map((section) => {
                  const Icon = section.icon
                  const isActive = section.key === active
                  return (
                    <button
                      key={section.key}
                      role="tab"
                      id={`tab-${section.key}`}
                      aria-selected={isActive}
                      aria-controls="brief-panel"
                      onClick={() => setActive(section.key)}
                      className={cn(
                        "flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-all duration-200",
                        isActive
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="whitespace-nowrap">{section.label}</span>
                    </button>
                  )
                })}
              </div>
              <div
                id="brief-panel"
                role="tabpanel"
                aria-labelledby={`tab-${active}`}
                className="min-h-[340px] flex-1 p-5 sm:p-6"
              >
                <h3 className="mb-4 font-mono text-base font-semibold">{activeSection.label}</h3>
                <div key={active} className="animate-in fade-in slide-in-from-bottom-1 duration-300">
                  <SectionContent active={active} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Sample document and brief are fictional and shown for illustration.
        </p>
      </div>
    </section>
  )
}
