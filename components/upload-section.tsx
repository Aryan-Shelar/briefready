
"use client"

import type React from "react"

import { useRef, useState } from "react"
import {
  UploadCloud,
  FileText,
  X,
  Info,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Loader2,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, scrollToSection } from "@/components/reveal"
import { cn } from "@/lib/utils"
import { analyzeFile, type BriefReadyResult } from "@/lib/briefready-api"

const ACCEPTED_EXTENSIONS = ["pdf", "docx", "txt"] as const
const MAX_BYTES = 10 * 1024 * 1024
const MIN_READING_DISPLAY_MS = 1200

type Status = "idle" | "reading" | "ready" | "error"

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function UploadSection() {
  const inputRef = useRef<HTMLInputElement>(null)
  const readerRef = useRef<FileReader | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [textStats, setTextStats] = useState<{ words: number; minutes: number } | null>(null)

  const [result, setResult] = useState<BriefReadyResult | null>(null)
  const [analysisLoading, setAnalysisLoading] = useState(false)
  const [analysisError, setAnalysisError] = useState("")

  const reset = () => {
    readerRef.current?.abort()
    readerRef.current = null

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    setFile(null)
    setStatus("idle")
    setProgress(0)
    setError("")
    setTextStats(null)
    setResult(null)
    setAnalysisError("")
    setAnalysisLoading(false)

    if (inputRef.current) inputRef.current.value = ""
  }

  const handleFile = (selected: File) => {
    reset()

    const extension = selected.name.split(".").pop()?.toLowerCase() ?? ""

    if (!ACCEPTED_EXTENSIONS.includes(extension as (typeof ACCEPTED_EXTENSIONS)[number])) {
      setStatus("error")
      setError("Unsupported file type. Please upload a PDF, DOCX or TXT document.")
      return
    }

    if (selected.size === 0) {
      setStatus("error")
      setError("This file appears to be empty. Please choose another document.")
      return
    }

    if (selected.size > MAX_BYTES) {
      setStatus("error")
      setError(`This file is ${formatBytes(selected.size)}. The maximum size is 10 MB.`)
      return
    }

    setFile(selected)
    setStatus("reading")

    const startedAt = performance.now()
    const reader = new FileReader()
    readerRef.current = reader

    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        setProgress(Math.round((event.loaded / event.total) * 100))
      }
    }

    reader.onerror = () => {
      setStatus("error")
      setError("We couldn't read this file. Please try again or choose a different document.")
    }

    reader.onload = () => {
      setProgress(100)

      if (extension === "txt" && reader.result instanceof ArrayBuffer) {
        const text = new TextDecoder().decode(reader.result)
        const words = text.trim().split(/\s+/).filter(Boolean).length
        setTextStats({ words, minutes: Math.max(1, Math.round(words / 238)) })
      }

      const remaining = Math.max(
        0,
        MIN_READING_DISPLAY_MS - (performance.now() - startedAt)
      )

      timeoutRef.current = setTimeout(() => setStatus("ready"), remaining)
    }

    reader.readAsArrayBuffer(selected)
  }

  const runAnalysis = async () => {
    if (!file) return

    setAnalysisLoading(true)
    setAnalysisError("")
    setResult(null)

    try {
      const analysis = await analyzeFile(file)
      setResult(analysis)
    } catch (err) {
      setAnalysisError(
        err instanceof Error ? err.message : "Analysis failed. Please try again."
      )
    } finally {
      setAnalysisLoading(false)
    }
  }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) handleFile(selected)
  }

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const dropped = e.dataTransfer.files?.[0]
    if (dropped) handleFile(dropped)
  }

  const extension = file?.name.split(".").pop()?.toUpperCase()

  return (
    <section id="upload" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <UploadCloud className="h-4 w-4" />
            <span className="font-mono uppercase tracking-wider">Upload</span>
          </div>

          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your Next Big Insight Starts Here.
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Upload a document and let BriefReady do the heavy reading.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl" delay={100}>
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-[#141414]">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <span className="font-mono text-xs text-muted-foreground">new brief</span>
              <span className="font-mono text-xs text-muted-foreground">
                PDF · DOCX · TXT · up to 10 MB
              </span>
            </div>

            <div className="p-4 sm:p-6">
              <input
                ref={inputRef}
                id="document-upload"
                type="file"
                accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                className="sr-only"
                onChange={onInputChange}
              />

              {(status === "idle" || status === "error") && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={onDrop}
                  onClick={() => inputRef.current?.click()}
                  className={cn(
                    "group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed px-6 py-14 text-center transition-all duration-300",
                    isDragging
                      ? "scale-[1.01] border-accent bg-accent/10"
                      : "border-border hover:border-accent/50 hover:bg-card"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-xl bg-secondary transition-all duration-300",
                      isDragging
                        ? "-translate-y-1 bg-accent/20 text-accent"
                        : "group-hover:-translate-y-1"
                    )}
                  >
                    <UploadCloud className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="font-mono text-base font-semibold">
                      {isDragging ? "Drop your document here" : "Drag and drop your document"}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      or browse files from your device
                    </p>
                  </div>

                  <Button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      inputRef.current?.click()
                    }}
                  >
                    Browse Files
                  </Button>

                  <div className="flex items-center gap-2">
                    {ACCEPTED_EXTENSIONS.map((ext) => (
                      <span
                        key={ext}
                        className="rounded-md border border-border/60 bg-background px-2 py-0.5 font-mono text-[11px] uppercase text-muted-foreground"
                      >
                        {ext}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive-foreground" />
                  <span className="text-foreground">{error}</span>
                </div>
              )}

              {file && (status === "reading" || status === "ready") && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-[#1c1c1c] p-4">
                    <div className="relative flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-background">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      {status === "reading" && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 h-0.5 bg-accent shadow-[0_0_8px] shadow-accent animate-scan"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-sm font-medium" title={file.name}>
                        {file.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {extension} · {formatBytes(file.size)}
                        {textStats &&
                          ` · ${textStats.words.toLocaleString()} words · ~${textStats.minutes} min read`}
                      </p>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={reset}
                      aria-label={`Remove ${file.name}`}
                      disabled={analysisLoading}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-muted-foreground" aria-live="polite">
                        {status === "reading" ? (
                          <>
                            <span className="h-3 w-3 rounded-full border-2 border-accent border-t-transparent animate-spin" />
                            Reading file in your browser
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                            File loaded
                          </>
                        )}
                      </span>

                      <span className="font-mono text-foreground">{progress}%</span>
                    </div>

                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-secondary"
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="File reading progress"
                    >
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {status === "ready" && (
                    <div className="flex flex-col gap-4 rounded-xl border border-border/60 bg-background/60 p-4 animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-start gap-3">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <div className="text-sm leading-relaxed">
                          <p className="font-medium text-foreground">
                            Your document is ready for analysis
                          </p>
                          <p className="mt-1 text-muted-foreground">
                            BriefReady will review your document and generate a structured brief with findings,
                            missing details and questions.
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={runAnalysis}
                        disabled={analysisLoading}
                        className="w-full"
                      >
                        {analysisLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Analyzing document...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Analyze Document
                          </>
                        )}
                      </Button>

                      {analysisError && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive-foreground" />
                          <span>{analysisError}</span>
                        </div>
                      )}

                      {result && (
                        <div className="mt-2 space-y-5 border-t border-border/60 pt-5">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-accent">
                              Analysis complete
                            </p>
                            <h3 className="mt-2 text-xl font-semibold">
                              {result.projectTitle}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {result.summary}
                            </p>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="rounded-lg bg-secondary/60 p-3 text-center">
                              <p className="text-2xl font-bold">{result.counts.confirmed}</p>
                              <p className="text-xs text-muted-foreground">Confirmed</p>
                            </div>
                            <div className="rounded-lg bg-secondary/60 p-3 text-center">
                              <p className="text-2xl font-bold">{result.counts.unclear}</p>
                              <p className="text-xs text-muted-foreground">Unclear</p>
                            </div>
                            <div className="rounded-lg bg-secondary/60 p-3 text-center">
                              <p className="text-2xl font-bold">{result.counts.missing}</p>
                              <p className="text-xs text-muted-foreground">Missing</p>
                            </div>
                          </div>

                          {result.findings.length > 0 && (
                            <div>
                              <h4 className="mb-3 font-semibold">Key findings</h4>
                              <div className="space-y-3">
                                {result.findings.map((finding, index) => (
                                  <div
                                    key={`${finding.title}-${index}`}
                                    className="rounded-lg border border-border/60 bg-background/60 p-3"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <p className="text-sm font-medium">{finding.title}</p>
                                      <span className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">
                                        {finding.category}
                                      </span>
                                    </div>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                      {finding.explanation}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {result.clientQuestions.length > 0 && (
                            <div>
                              <h4 className="mb-3 font-semibold">Questions to clarify</h4>
                              <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                                {result.clientQuestions.map((question, index) => (
                                  <li key={`${question.question}-${index}`}>
                                    <span className="text-foreground">{question.question}</span>
                                    <p className="mt-1">{question.reason}</p>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}

                          {result.brief.sections.length > 0 && (
                            <div>
                              <h4 className="mb-3 font-semibold">Generated brief</h4>
                              <div className="space-y-3">
                                {result.brief.sections.map((section, index) => (
                                  <div key={`${section.heading}-${index}`}>
                                    <h5 className="text-sm font-semibold">{section.heading}</h5>
                                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                                      {section.items.map((item, itemIndex) => (
                                        <li key={itemIndex}>{item}</li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <Button
                            variant="outline"
                            className="w-full bg-transparent"
                            onClick={reset}
                          >
                            Analyze Another Document
                          </Button>
                        </div>
                      )}

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Button
                          variant="outline"
                          className="bg-transparent"
                          onClick={() => scrollToSection("output-preview")}
                        >
                          View Sample Brief
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <Button
                          variant="outline"
                          className="bg-transparent"
                          onClick={() => inputRef.current?.click()}
                          disabled={analysisLoading}
                        >
                          Choose Another File
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
                <p className="text-sm text-muted-foreground">
                  No document handy? See what a finished brief looks like.
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  className="bg-transparent"
                  onClick={() => scrollToSection("output-preview")}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Try Sample Document
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
