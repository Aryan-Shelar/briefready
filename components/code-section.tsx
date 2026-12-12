"use client"

import { useState, useEffect } from "react"
import { Workflow, Upload, BrainCircuit, FileCheck2 } from "lucide-react"
import { Reveal } from "@/components/reveal"

const steps = [
  {
    key: "upload",
    number: "01",
    icon: Upload,
    title: "Upload Your Document",
    description: "Upload a PDF, DOCX or TXT file.",
    log: `> upload vendor-agreement.pdf

✓ File type recognized: PDF
✓ Size: 2.4 MB (within 10 MB limit)
✓ Document ready for analysis`,
  },
  {
    key: "analyze",
    number: "02",
    icon: BrainCircuit,
    title: "Let AI Analyze",
    description: "Our AI processes the document and identifies key information.",
    log: `> analyze vendor-agreement.pdf

• Reading document structure
• Understanding context and terminology
• Identifying obligations, dates and figures
✓ Key information identified`,
  },
  {
    key: "brief",
    number: "03",
    icon: FileCheck2,
    title: "Get Your Brief",
    description: "Receive a concise summary, important points and structured insights.",
    log: `> brief vendor-agreement.pdf

✓ Executive summary
✓ Key points and important findings
✓ Critical information
✓ Action items
Brief ready ▸`,
  },
] as const

export function CodeSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const fullText = steps[activeIndex].log
    setDisplayedText("")
    setIsTyping(true)

    let currentIndex = 0
    const typeInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)
      }
    }, 12)

    return () => clearInterval(typeInterval)
  }, [activeIndex])

  return (
    <section id="how-it-works" className="scroll-mt-16 border-y border-border/40 bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2">
            <Workflow className="h-4 w-4 text-accent" />
            <p className="font-mono text-sm font-medium uppercase tracking-wider text-accent">How It Works</p>
          </div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            From Documents to Decisions in Three Simple Steps.
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-16 max-w-5xl" delay={100}>
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex flex-col gap-3 md:w-80" role="tablist" aria-label="Steps">
              {steps.map((step, index) => {
                const isActive = activeIndex === index
                return (
                  <button
                    key={step.key}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="how-it-works-panel"
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-start gap-4 rounded-xl border px-4 py-4 text-left transition-all duration-200 ${
                      isActive
                        ? "border-accent bg-accent/10"
                        : "border-border/60 bg-card/50 hover:border-accent/50 hover:bg-card"
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-bold ${isActive ? "text-accent" : "text-muted-foreground"}`}
                    >
                      {step.number}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span
                        className={`font-mono text-sm font-semibold ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
                      >
                        {step.title}
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{step.description}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              id="how-it-works-panel"
              role="tabpanel"
              className="flex-1 overflow-hidden rounded-2xl border border-border/60 bg-[#141414]"
            >
              <div className="flex h-10 items-center gap-2 border-b border-border/60 bg-[#1a1a1a] px-4">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  step {steps[activeIndex].number} — {steps[activeIndex].title.toLowerCase()}
                </span>
              </div>
              <div className="flex flex-col gap-6 bg-[#0d0d0d] p-6">
                <div className="flex items-center gap-3">
                  {steps.map((step, index) => {
                    const Icon = step.icon
                    const done = index <= activeIndex
                    return (
                      <div key={step.key} className="flex flex-1 items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                            done ? "border-accent/50 bg-accent/15 text-accent" : "border-border/60 text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        {index < steps.length - 1 && (
                          <div className="h-px flex-1 overflow-hidden bg-border">
                            <div
                              className="h-full bg-accent transition-all duration-700"
                              style={{ width: index < activeIndex ? "100%" : "0%" }}
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
                <pre className="h-[150px] overflow-auto">
                  <code className="font-mono text-sm text-muted-foreground">
                    {displayedText.split("\n").map((line, i) => (
                      <span key={i} className="block">
                        {line.startsWith(">") ? (
                          <span className="text-accent">{line}</span>
                        ) : line.startsWith("✓") ? (
                          <span className="text-green-400">{line}</span>
                        ) : line.includes("▸") ? (
                          <span className="text-accent">{line}</span>
                        ) : (
                          <span className="text-foreground/80">{line || " "}</span>
                        )}
                      </span>
                    ))}
                    {isTyping && <span className="ml-0.5 inline-block h-4 w-2 bg-accent align-middle animate-pulse" />}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
