
"use client"

import { jsPDF } from 'jspdf'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AlertCircle,
  Clipboard,
  Download,
  Loader2,
  Sparkles,
  UploadCloud,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  analyzeFile,
  analyzeRequest,
  type BriefReadyResult,
} from '@/lib/briefready-api'

const exampleRequest =
  'Build a modern website for our bakery. It should have a home page, menu page and contact page. Customers should be able to see our products and contact us through a form. We need it quickly. We will provide the photos and product descriptions.'

export function BriefAnalyzer() {
  const [requestText, setRequestText] = useState('')
  const [result, setResult] = useState<BriefReadyResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  async function run(action: () => Promise<BriefReadyResult>) {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      setResult(await action())
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function copyBrief() {
    if (!result) return

    const text = [
      result.projectTitle,
      result.summary,
      ...result.brief.sections.map(
        (s) =>
          `${s.heading}\n${s.items.map((i) => `- ${i}`).join('\n')}`
      ),
      'Client questions',
      ...result.clientQuestions.map(
        (q) => `- [${q.priority}] ${q.question}`
      ),
    ].join('\n\n')

    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  function downloadProjectReport() {
  if (!result) return

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  const navy: [number, number, number] = [19, 35, 61]
  const blue: [number, number, number] = [48, 105, 190]
  const light: [number, number, number] = [242, 246, 251]
  const dark: [number, number, number] = [38, 48, 62]
  const muted: [number, number, number] = [105, 116, 132]
  const green: [number, number, number] = [25, 145, 95]
  const amber: [number, number, number] = [210, 135, 25]
  const red: [number, number, number] = [205, 65, 65]

  const margin = 17
  const contentWidth = pageWidth - margin * 2
  let y = 20

  function setTextColor(color: [number, number, number]) {
    doc.setTextColor(color[0], color[1], color[2])
  }

  function addPageHeader() {
    doc.setFillColor(...navy)
    doc.rect(0, 0, pageWidth, 13, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(255, 255, 255)
    doc.text('BRIEFREADY', margin, 8.5)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.text('PROJECT INTELLIGENCE REPORT', pageWidth - margin, 8.5, {
      align: 'right',
    })

    y = 23
  }

  function ensureSpace(height: number) {
    if (y + height > pageHeight - 19) {
      doc.addPage()
      addPageHeader()
    }
  }

  function addText(
    value: string,
    size = 9,
    bold = false,
    color: [number, number, number] = dark,
    gap = 4
  ) {
    if (!value) return

    doc.setFont('helvetica', bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    setTextColor(color)

    const lines = doc.splitTextToSize(String(value), contentWidth)
    const lineHeight = size * 0.48 + 2

    for (const line of lines) {
      ensureSpace(lineHeight + gap)
      doc.text(line, margin, y)
      y += lineHeight
    }

    y += gap
  }

  function addSection(title: string) {
    ensureSpace(17)

    y += 3
    doc.setFillColor(...light)
    doc.roundedRect(margin, y - 5, contentWidth, 11, 2, 2, 'F')

    doc.setFillColor(...blue)
    doc.rect(margin, y - 5, 1.5, 11, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    setTextColor(navy)
    doc.text(title.toUpperCase(), margin + 5, y + 2)

    y += 13
  }

  function addPill(
    label: string,
    color: [number, number, number]
  ) {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)

    const width = doc.getTextWidth(label) + 8

    ensureSpace(12)

    doc.setFillColor(
      Math.min(255, color[0] + 205),
      Math.min(255, color[1] + 205),
      Math.min(255, color[2] + 205)
    )
    doc.roundedRect(margin, y - 4, width, 8, 2, 2, 'F')

    setTextColor(color)
    doc.text(label, margin + 4, y + 1)

    y += 11
  }

  function addFooter() {
    const totalPages = doc.getNumberOfPages()

    for (let page = 2; page <= totalPages; page++) {
      doc.setPage(page)

      doc.setDrawColor(220, 226, 235)
      doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14)

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      setTextColor(muted)

      doc.text('BriefReady | AI-generated project analysis', margin, pageHeight - 8)
      doc.text(
        `Page ${page - 1} of ${totalPages - 1}`,
        pageWidth - margin,
        pageHeight - 8,
        { align: 'right' }
      )
    }
  }

  // COVER PAGE
  doc.setFillColor(...navy)
  doc.rect(0, 0, pageWidth, pageHeight, 'F')

  doc.setFillColor(...blue)
  doc.circle(pageWidth - 15, 35, 48, 'F')
  doc.setFillColor(30, 53, 85)
  doc.circle(pageWidth - 5, 43, 34, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(27)
  doc.setTextColor(255, 255, 255)
  doc.text('BriefReady', margin, 45)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(190, 210, 238)
  doc.text('UNDERSTAND MORE. READ LESS. BE READY.', margin, 54)

  doc.setDrawColor(100, 145, 205)
  doc.line(margin, 70, pageWidth - margin, 70)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.setTextColor(150, 190, 245)
  doc.text('PROJECT ANALYSIS REPORT', margin, 93)

  doc.setFontSize(23)
  doc.setTextColor(255, 255, 255)

  const titleLines = doc.splitTextToSize(result.projectTitle, contentWidth)
  doc.text(titleLines, margin, 108)

  let coverY = 108 + titleLines.length * 11 + 12

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(215, 225, 240)

  const summaryLines = doc.splitTextToSize(result.summary, contentWidth)
  doc.text(summaryLines, margin, coverY)

  coverY += summaryLines.length * 6 + 20

  // Cover readiness card
  doc.setFillColor(255, 255, 255)
  doc.roundedRect(margin, coverY, contentWidth, 45, 4, 4, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  setTextColor(navy)
  doc.text('PROJECT READINESS', margin + 8, coverY + 11)

  doc.setFontSize(27)
  doc.setTextColor(...blue)
  doc.text(`${result.readiness.score}/100`, margin + 8, coverY + 29)

  doc.setFontSize(10)
  setTextColor(navy)
  doc.text(result.readiness.level, pageWidth - margin - 8, coverY + 20, {
    align: 'right',
  })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  setTextColor(muted)
  doc.text('Readiness indicator', margin + 8, coverY + 38)

  coverY += 61

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(180, 205, 235)
  doc.text('REQUIREMENT OVERVIEW', margin, coverY)

  const stats = [
    { label: 'CONFIRMED', value: result.counts.confirmed, color: [95, 220, 160] as [number, number, number] },
    { label: 'UNCLEAR', value: result.counts.unclear, color: [255, 195, 95] as [number, number, number] },
    { label: 'MISSING', value: result.counts.missing, color: [255, 125, 125] as [number, number, number] },
  ]

  const cardWidth = contentWidth / 3

  stats.forEach((stat, index) => {
    const x = margin + index * cardWidth

    doc.setFontSize(22)
    doc.setTextColor(...stat.color)
    doc.text(String(stat.value), x, coverY + 17)

    doc.setFontSize(8)
    doc.setTextColor(215, 225, 240)
    doc.text(stat.label, x, coverY + 25)
  })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(190, 210, 238)
  doc.text(
    `Generated: ${new Date().toLocaleDateString()}`,
    margin,
    pageHeight - 22
  )

  doc.text(
    'CONFIDENTIAL PROJECT WORKING DOCUMENT',
    pageWidth - margin,
    pageHeight - 22,
    { align: 'right' }
  )

  // CONTENT PAGE
  doc.addPage()
  addPageHeader()

  addText(
    'This report separates confirmed requirements from unclear and missing information. Review unresolved items with the client before agreeing to project scope.',
    9,
    false,
    muted,
    8
  )

  // READINESS
  addSection('Project readiness')

  addText(
    `${result.readiness.score}/100 - ${result.readiness.level}`,
    16,
    true,
    navy,
    3
  )

  const barY = y
  doc.setFillColor(230, 235, 243)
  doc.roundedRect(margin, barY, contentWidth, 7, 3, 3, 'F')

  const scoreColor =
    result.readiness.score >= 85
      ? green
      : result.readiness.score >= 65
        ? blue
        : result.readiness.score >= 40
          ? amber
          : red

  doc.setFillColor(...scoreColor)
  doc.roundedRect(
    margin,
    barY,
    contentWidth * Math.max(0, Math.min(100, result.readiness.score)) / 100,
    7,
    3,
    3,
    'F'
  )

  y += 13
  addText(result.readiness.explanation, 9, false, muted, 5)

  addText(
    `Confirmed: ${result.counts.confirmed}  |  Unclear: ${result.counts.unclear}  |  Missing: ${result.counts.missing}`,
    10,
    true,
    navy
  )

  // REQUIREMENT REVIEW
  addSection('Requirement review')

  result.findings.forEach((item) => {
    const color =
      item.category === 'Confirmed'
        ? green
        : item.category === 'Unclear'
          ? amber
          : red

    addPill(item.category.toUpperCase(), color)
    addText(item.title, 10, true, navy, 2)
    addText(item.explanation, 9, false, dark, 2)

    if (item.evidence) {
      addText(`Source evidence: "${item.evidence}"`, 8, false, muted, 5)
    }
  })

  // RISKS
  addSection('Identified project risks')

  if (!result.readiness.risks.length) {
    addText('No unresolved project risks were identified.', 9)
  }

  result.readiness.risks.forEach((risk) => {
    const color =
      risk.importance === 'high'
        ? red
        : risk.importance === 'medium'
          ? amber
          : green

    addPill(`${risk.importance.toUpperCase()} PRIORITY`, color)
    addText(risk.title, 10, true, navy, 2)
    addText(risk.explanation, 9, false, dark, 2)
    addText(`Recommended action: ${risk.recommendedAction}`, 9, true, blue, 6)
  })

  // NEXT ACTIONS
  addSection('Prioritized next actions')

  result.readiness.nextActions.forEach((item, index) => {
    addText(
      `${index + 1}. [${item.priority.toUpperCase()}] ${item.action}`,
      10,
      true,
      navy,
      2
    )
    addText(item.reason, 9, false, muted, 5)
  })

  // VAGUE WORDING
  addSection('Vague wording')

  if (!result.vagueTerms.length) {
    addText('No vague terms were identified.', 9)
  }

  result.vagueTerms.forEach((item) => {
    addText(`"${item.term}"`, 10, true, blue, 2)
    addText(item.reason, 9, false, dark, 5)
  })

  // PROJECT BRIEF
  addSection('Project brief')

  result.brief.sections.forEach((section) => {
    addText(section.heading, 10, true, navy, 2)

    section.items.forEach((item) => {
      addText(`• ${item}`, 9, false, dark, 2)
    })

    y += 2
  })

  addText(result.brief.note, 8, false, muted, 6)

  // CLIENT QUESTIONS
  addSection('Client questions')

  result.clientQuestions.forEach((question, index) => {
    const color =
      question.priority === 'high'
        ? red
        : question.priority === 'medium'
          ? amber
          : green

    addPill(`${question.priority.toUpperCase()} PRIORITY`, color)
    addText(`${index + 1}. ${question.question}`, 10, true, navy, 2)
    addText(question.reason, 9, false, muted, 5)
  })

  // CHECKLIST
  addSection('Deliverables checklist')

  if (!result.checklist.length) {
    addText('No confirmed deliverables or features were found.', 9)
  }

  result.checklist.forEach((item) => {
    addText(`[ ] ${item.task}`, 9, true, dark, 2)

    if (item.sourceEvidence) {
      addText(`Source: "${item.sourceEvidence}"`, 8, false, muted, 4)
    }
  })

  // DISCLAIMER
  addSection('Important disclaimer')
  addText(result.disclaimer, 9, false, muted, 8)

  addText(
    'This report is a working project document. Confirm scope, responsibilities, costs and timelines directly with the client before project execution.',
    9,
    true,
    navy,
    5
  )

  // FOOTERS
  addFooter()

  const safeTitle = result.projectTitle
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

  doc.save(`${safeTitle || 'briefready'}-project-report.pdf`)
}

     

  return (
    <section id="analyzer" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            GEMINI-POWERED ANALYSIS
          </div>

          <h2 className="mt-5 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
            Turn a vague request into a clear brief.
          </h2>

          <p className="mt-4 text-muted-foreground">
            Paste a client message or upload a PDF, DOCX or TXT file.
            BriefReady separates facts from assumptions.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <label
              htmlFor="client-request"
              className="font-mono text-sm font-semibold"
            >
              CLIENT PROJECT REQUEST
            </label>

            <textarea
              id="client-request"
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              placeholder="Example: Build a modern website for my business..."
              className="mt-3 min-h-52 w-full resize-y rounded-xl border border-border bg-background p-4 text-sm leading-6 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              maxLength={20000}
            />

            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>Do not paste passwords or sensitive personal information.</span>
              <span>{requestText.length.toLocaleString()} / 20,000</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                disabled={loading || requestText.trim().length < 20}
                onClick={() => run(() => analyzeRequest(requestText))}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Analyzing...' : 'Analyze request'}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="gap-2 bg-transparent"
                disabled={loading}
                onClick={() => setRequestText(exampleRequest)}
              >
                Use example
              </Button>

              <Button
                type="button"
                variant="ghost"
                disabled={loading}
                onClick={() => {
                  setRequestText('')
                  setResult(null)
                  setError('')
                }}
              >
                Clear
              </Button>
            </div>

            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              OR ANALYZE A DOCUMENT
              <span className="h-px flex-1 bg-border" />
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) void run(() => analyzeFile(file))
                e.currentTarget.value = ''
              }}
            />

            <Button
              type="button"
              variant="outline"
              className="w-full gap-2 bg-transparent"
              disabled={loading}
              onClick={() => fileRef.current?.click()}
            >
              <UploadCloud className="h-4 w-4" />
              Upload PDF, DOCX or TXT (max 10 MB)
            </Button>

            {loading && (
              <div className="mt-5 flex items-center gap-3 rounded-lg border border-accent/30 bg-accent/5 p-3 text-sm">
                <Loader2 className="h-4 w-4 animate-spin text-accent" />
                Gemini is reviewing the request. This may take a few seconds.
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 flex gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
                {error}
              </div>
            )}
          </div>

          <aside className="rounded-2xl border border-border/70 bg-card p-5">
            <h3 className="font-mono text-sm font-semibold">HOW IT WORKS</h3>
            <ol className="mt-4 space-y-4 text-sm text-muted-foreground">
              <li><span className="mr-2 font-mono text-accent">01</span>Paste the original client request.</li>
              <li><span className="mr-2 font-mono text-accent">02</span>Gemini extracts requirements and evidence.</li>
              <li><span className="mr-2 font-mono text-accent">03</span>Review Confirmed, Unclear and Missing items.</li>
              <li><span className="mr-2 font-mono text-accent">04</span>Edit the draft and copy questions for the client.</li>
            </ol>
            <p className="mt-6 rounded-lg bg-secondary/60 p-3 text-xs leading-5 text-muted-foreground">
              BriefReady creates a draft, not a client agreement. Missing details remain “To be confirmed”.
            </p>
          </aside>
        </div>

        {result && (
          <div className="mx-auto mt-8 max-w-5xl space-y-5" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-accent">ANALYSIS COMPLETE</p>
                <h3 className="mt-1 text-2xl font-bold">{result.projectTitle}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{result.summary}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button onClick={() => void copyBrief()} className="gap-2">
                  <Clipboard className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy brief'}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={downloadProjectReport}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Project Report (PDF)
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <CountCard label="Confirmed" count={result.counts.confirmed} tone="green" />
              <CountCard label="Unclear" count={result.counts.unclear} tone="amber" />
              <CountCard label="Missing" count={result.counts.missing} tone="red" />
            </div>

            {/* PROJECT INTELLIGENCE DASHBOARD */}
            <ResultPanel title="Project Readiness Intelligence">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm font-semibold text-muted-foreground">
                    PROJECT READINESS SCORE
                  </p>

                  <div className="mt-3 flex items-end gap-2">
                    <span className="text-5xl font-bold text-accent">
                      {result.readiness.score}
                    </span>
                    <span className="mb-1 text-sm text-muted-foreground">/ 100</span>
                  </div>

                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${result.readiness.score}%` }}
                    />
                  </div>

                  <p className="mt-3 text-sm font-semibold">{result.readiness.level}</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {result.readiness.explanation}
                  </p>
                </div>

                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm font-semibold">IDENTIFIED PROJECT RISKS</p>

                  {result.readiness.risks.length ? (
                    <div className="mt-3 space-y-3">
                      {result.readiness.risks.slice(0, 5).map((risk, index) => (
                        <div
                          key={`${risk.title}-${index}`}
                          className="rounded-lg border border-border p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold">{risk.title}</span>
                            <PriorityPill priority={risk.importance} />
                          </div>
                          <p className="mt-2 text-xs text-muted-foreground">{risk.explanation}</p>
                          <p className="mt-2 text-xs font-medium text-accent">
                            Action: {risk.recommendedAction}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">
                      No unresolved requirements were identified.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-border p-5">
                <p className="text-sm font-semibold">WHAT SHOULD YOU DO NEXT?</p>

                {result.readiness.nextActions.length ? (
                  <div className="mt-3 space-y-3">
                    {result.readiness.nextActions.map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                          {index + 1}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium">{item.action}</p>
                            <PriorityPill priority={item.priority} />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{item.reason}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">
                    No additional actions were generated.
                  </p>
                )}
              </div>
            </ResultPanel>

            <div className="grid gap-5 lg:grid-cols-2">
              <ResultPanel title="Requirement review">
                <div className="space-y-3">
                  {result.findings.map((item, index) => (
                    <div
                      key={`${item.title}-${index}`}
                      className="rounded-lg border border-border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{item.title}</span>
                        <StatusPill category={item.category} />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{item.explanation}</p>
                      {item.evidence && (
                        <blockquote className="mt-2 border-l-2 border-accent pl-3 text-xs italic text-muted-foreground">
                          “{item.evidence}”
                        </blockquote>
                      )}
                    </div>
                  ))}
                </div>
              </ResultPanel>

              <div className="space-y-5">
                <ResultPanel title="Vague wording">
                  {result.vagueTerms.length ? (
                    result.vagueTerms.map((v, i) => (
                      <div key={`${v.term}-${i}`} className="mb-3 text-sm">
                        <span className="font-semibold">“{v.term}”</span>
                        <p className="text-muted-foreground">{v.reason}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No vague terms were identified.</p>
                  )}
                </ResultPanel>

                <ResultPanel title="Prioritized client questions">
                  {result.clientQuestions.length ? (
                    result.clientQuestions.map((q, i) => (
                      <div key={i} className="mb-3 rounded-lg border border-border p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{q.question}</span>
                          <PriorityPill priority={q.priority} />
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{q.reason}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No follow-up questions were generated.</p>
                  )}
                </ResultPanel>
              </div>
            </div>

            <ResultPanel title="Editable project brief">
              <div className="space-y-4">
                {result.brief.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-sm font-semibold">{section.heading}</h4>
                    <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
                      {section.items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{result.brief.note}</p>
            </ResultPanel>

            <ResultPanel title="Deliverables checklist">
              {result.checklist.length ? (
                <ul className="space-y-2">
                  {result.checklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <input type="checkbox" className="mt-1" />
                      <span>
                        {item.task}
                        {item.sourceEvidence && (
                          <span className="block text-xs text-muted-foreground">
                            Source: “{item.sourceEvidence}”
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No confirmed deliverables or features were found yet.
                </p>
              )}
            </ResultPanel>

            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        )}
      </div>
    </section>
  )
}

function CountCard({
  label,
  count,
  tone,
}: {
  label: string
  count: number
  tone: 'green' | 'amber' | 'red'
}) {
  const styles = {
    green: 'border-green-500/30 bg-green-500/5 text-green-600',
    amber: 'border-amber-500/30 bg-amber-500/5 text-amber-600',
    red: 'border-red-500/30 bg-red-500/5 text-red-600',
  }

  return (
    <div className={`rounded-xl border p-4 ${styles[tone]}`}>
      <p className="text-2xl font-bold">{count}</p>
      <p className="text-xs font-medium">{label}</p>
    </div>
  )
}

function StatusPill({ category }: { category: string }) {
  const styles =
    category === 'Confirmed'
      ? 'bg-green-500/10 text-green-600'
      : category === 'Unclear'
        ? 'bg-amber-500/10 text-amber-600'
        : 'bg-red-500/10 text-red-600'

  return (
    <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${styles}`}>
      {category}
    </span>
  )
}

function PriorityPill({ priority }: { priority: string }) {
  return (
    <span className="shrink-0 rounded-full bg-secondary px-2 py-1 text-[10px] uppercase text-muted-foreground">
      {priority}
    </span>
  )
}

function ResultPanel({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-border/70 bg-card p-5">
      <h3 className="mb-4 font-mono text-sm font-semibold">{title}</h3>
      {children}
    </section>
  )
}
