"use client"

import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Clipboard, FileText, Loader2, Sparkles, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { analyzeFile, analyzeRequest, type BriefReadyResult } from '@/lib/briefready-api'

const exampleRequest = 'Build a modern website for our bakery. It should have a home page, menu page and contact page. Customers should be able to see our products and contact us through a form. We need it quickly. We will provide the photos and product descriptions.'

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
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function copyBrief() {
    if (!result) return
    const text = [result.projectTitle, result.summary, ...result.brief.sections.map((s) => `${s.heading}\n${s.items.map((i) => `- ${i}`).join('\n')}`), 'Client questions', ...result.clientQuestions.map((q) => `- [${q.priority}] ${q.question}`)].join('\n\n')
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="analyzer" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent"><Sparkles className="h-3.5 w-3.5" /> GEMINI-POWERED ANALYSIS</div>
          <h2 className="mt-5 font-mono text-3xl font-bold tracking-tight sm:text-4xl">Turn a vague request into a clear brief.</h2>
          <p className="mt-4 text-muted-foreground">Paste a client message or upload a PDF, DOCX or TXT file. BriefReady separates facts from assumptions.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <label htmlFor="client-request" className="font-mono text-sm font-semibold">CLIENT PROJECT REQUEST</label>
            <textarea id="client-request" value={requestText} onChange={(e) => setRequestText(e.target.value)} placeholder="Example: Build a modern website for my business..." className="mt-3 min-h-52 w-full resize-y rounded-xl border border-border bg-background p-4 text-sm leading-6 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" maxLength={20000} />
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground"><span>Do not paste passwords or sensitive personal information.</span><span>{requestText.length.toLocaleString()} / 20,000</span></div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button disabled={loading || requestText.trim().length < 20} onClick={() => run(() => analyzeRequest(requestText))} className="gap-2"><Sparkles className="h-4 w-4" />{loading ? 'Analyzing...' : 'Analyze request'}</Button>
              <Button type="button" variant="outline" className="gap-2 bg-transparent" disabled={loading} onClick={() => setRequestText(exampleRequest)}>Use example</Button>
              <Button type="button" variant="ghost" disabled={loading} onClick={() => { setRequestText(''); setResult(null); setError('') }}>Clear</Button>
            </div>
            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />OR ANALYZE A DOCUMENT<span className="h-px flex-1 bg-border" /></div>
            <input ref={fileRef} type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void run(() => analyzeFile(file)); e.currentTarget.value = '' }} />
            <Button type="button" variant="outline" className="w-full gap-2 bg-transparent" disabled={loading} onClick={() => fileRef.current?.click()}><UploadCloud className="h-4 w-4" />Upload PDF, DOCX or TXT (max 10 MB)</Button>
            {loading && <div className="mt-5 flex items-center gap-3 rounded-lg border border-accent/30 bg-accent/5 p-3 text-sm"><Loader2 className="h-4 w-4 animate-spin text-accent" />Gemini is reviewing the request. This may take a few seconds.</div>}
            {error && <div role="alert" className="mt-5 flex gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"><AlertCircle className="h-4 w-4 shrink-0 text-destructive" />{error}</div>}
          </div>

          <aside className="rounded-2xl border border-border/70 bg-card p-5">
            <h3 className="font-mono text-sm font-semibold">HOW IT WORKS</h3>
            <ol className="mt-4 space-y-4 text-sm text-muted-foreground">
              <li><span className="mr-2 font-mono text-accent">01</span>Paste the original client request.</li>
              <li><span className="mr-2 font-mono text-accent">02</span>Gemini extracts requirements and evidence.</li>
              <li><span className="mr-2 font-mono text-accent">03</span>Review Confirmed, Unclear and Missing items.</li>
              <li><span className="mr-2 font-mono text-accent">04</span>Edit the draft and copy questions for the client.</li>
            </ol>
            <p className="mt-6 rounded-lg bg-secondary/60 p-3 text-xs leading-5 text-muted-foreground">BriefReady creates a draft, not a client agreement. Missing details remain “To be confirmed”.</p>
          </aside>
        </div>

        {result && <div className="mx-auto mt-8 max-w-5xl space-y-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-xs text-accent">ANALYSIS COMPLETE</p><h3 className="mt-1 text-2xl font-bold">{result.projectTitle}</h3><p className="mt-1 text-sm text-muted-foreground">{result.summary}</p></div><Button onClick={() => void copyBrief()} className="gap-2"><Clipboard className="h-4 w-4" />{copied ? 'Copied!' : 'Copy brief'}</Button></div>
          <div className="grid grid-cols-3 gap-3">
            <CountCard label="Confirmed" count={result.counts.confirmed} tone="green" />
            <CountCard label="Unclear" count={result.counts.unclear} tone="amber" />
            <CountCard label="Missing" count={result.counts.missing} tone="red" />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <ResultPanel title="Requirement review">
              <div className="space-y-3">{result.findings.map((item, index) => <div key={`${item.title}-${index}`} className="rounded-lg border border-border p-3"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-semibold">{item.title}</span><StatusPill category={item.category} /></div><p className="mt-2 text-sm text-muted-foreground">{item.explanation}</p>{item.evidence && <blockquote className="mt-2 border-l-2 border-accent pl-3 text-xs italic text-muted-foreground">“{item.evidence}”</blockquote>}</div>)}</div>
            </ResultPanel>
            <div className="space-y-5">
              <ResultPanel title="Vague wording">{result.vagueTerms.length ? result.vagueTerms.map((v, i) => <div key={`${v.term}-${i}`} className="mb-3 text-sm"><span className="font-semibold">“{v.term}”</span><p className="text-muted-foreground">{v.reason}</p></div>) : <p className="text-sm text-muted-foreground">No vague terms were identified.</p>}</ResultPanel>
              <ResultPanel title="Prioritized client questions">{result.clientQuestions.length ? result.clientQuestions.map((q, i) => <div key={i} className="mb-3 rounded-lg border border-border p-3"><div className="flex items-center justify-between gap-2"><span className="text-sm font-medium">{q.question}</span><PriorityPill priority={q.priority} /></div><p className="mt-1 text-xs text-muted-foreground">{q.reason}</p></div>) : <p className="text-sm text-muted-foreground">No follow-up questions were generated.</p>}</ResultPanel>
            </div>
          </div>
          <ResultPanel title="Editable project brief"><div className="space-y-4">{result.brief.sections.map((section) => <div key={section.heading}><h4 className="text-sm font-semibold">{section.heading}</h4><ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">{section.items.map((item, i) => <li key={i}>{item}</li>)}</ul></div>)}</div><p className="mt-4 text-xs text-muted-foreground">{result.brief.note}</p></ResultPanel>
          <ResultPanel title="Deliverables checklist">{result.checklist.length ? <ul className="space-y-2">{result.checklist.map((item, i) => <li key={i} className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" /><span>{item.task}{item.sourceEvidence && <span className="block text-xs text-muted-foreground">Source: “{item.sourceEvidence}”</span>}</span></li>)}</ul> : <p className="text-sm text-muted-foreground">No confirmed deliverables or features were found yet.</p>}</ResultPanel>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>}
      </div>
    </section>
  )
}

function CountCard({ label, count, tone }: { label: string; count: number; tone: 'green' | 'amber' | 'red' }) {
  const styles = { green: 'border-green-500/30 bg-green-500/5 text-green-600', amber: 'border-amber-500/30 bg-amber-500/5 text-amber-600', red: 'border-red-500/30 bg-red-500/5 text-red-600' }
  return <div className={`rounded-xl border p-4 ${styles[tone]}`}><p className="text-2xl font-bold">{count}</p><p className="text-xs font-medium">{label}</p></div>
}
function StatusPill({ category }: { category: string }) {
  const styles = category === 'Confirmed' ? 'bg-green-500/10 text-green-600' : category === 'Unclear' ? 'bg-amber-500/10 text-amber-600' : 'bg-red-500/10 text-red-600'
  return <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${styles}`}>{category}</span>
}
function PriorityPill({ priority }: { priority: string }) {
  return <span className="shrink-0 rounded-full bg-secondary px-2 py-1 text-[10px] uppercase text-muted-foreground">{priority}</span>
}
function ResultPanel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-xl border border-border/70 bg-card p-5"><h3 className="mb-4 font-mono text-sm font-semibold">{title}</h3>{children}</section>
}
