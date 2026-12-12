"use client"

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Clipboard, FileText, Loader2, Trash2, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/button'

type DocumentResult = {
  title: string; documentType: string; executiveSummary: string; keyPoints: string[];
  importantFindings: { title: string; detail: string; severity: 'high'|'medium'|'low'; evidence: string }[];
  criticalInformation: { label: string; value: string; evidence: string }[];
  actionItems: { task: string; owner: string; priority: 'high'|'medium'|'low'; evidence: string }[];
}
type SavedBrief = { id: string; fileName: string; savedAt: string; result: DocumentResult }
const STORAGE_KEY = 'briefready.saved-documents.v1'
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export function DocumentAnalyzer() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<DocumentResult | null>(null)
  const [saved, setSaved] = useState<SavedBrief[]>([])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SavedBrief[]) } catch { setSaved([]) }
  }, [])

  function persist(items: SavedBrief[]) {
    setSaved(items)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { setError('Browser storage is full. Remove an older saved brief and try again.') }
  }

  async function analyze() {
    if (!file) return
    setLoading(true); setError(''); setResult(null)
    try {
      const body = new FormData(); body.append('file', file)
      const response = await fetch(`${API_URL}/api/documents/analyze`, { method: 'POST', body })
      const payload = await response.json()
      if (!response.ok || !payload.success) throw new Error(payload.error || 'Document analysis failed.')
      setResult(payload.result as DocumentResult)
      const item: SavedBrief = { id: crypto.randomUUID(), fileName: file.name, savedAt: new Date().toISOString(), result: payload.result }
      persist([item, ...saved].slice(0, 20))
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to analyze this document.') }
    finally { setLoading(false) }
  }

  async function copyResult() {
    if (!result) return
    const text = [result.title, result.documentType, result.executiveSummary, 'KEY POINTS', ...result.keyPoints, 'IMPORTANT FINDINGS', ...result.importantFindings.map(x => `${x.title}: ${x.detail}`), 'CRITICAL INFORMATION', ...result.criticalInformation.map(x => `${x.label}: ${x.value}`), 'ACTION ITEMS', ...result.actionItems.map(x => `${x.task} | Owner: ${x.owner} | Priority: ${x.priority}`)].join('\n\n')
    await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1500)
  }

  return <section className="py-16" id="document-analyzer"><div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-3xl text-center"><p className="font-mono text-xs tracking-widest text-accent">DOCUMENT INTELLIGENCE · GEMINI</p><h2 className="mt-3 font-mono text-3xl font-bold">Understand long documents in minutes.</h2><p className="mt-3 text-muted-foreground">Upload a PDF, DOCX or TXT file to create an executive summary, key points, findings, critical information and action items.</p></div>
    <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-border/70 bg-card p-5 sm:p-7">
      <input ref={inputRef} type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button type="button" onClick={() => inputRef.current?.click()} className="flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-background/60 p-6 text-center hover:border-accent"><UploadCloud className="h-8 w-8 text-accent"/><span className="font-mono font-semibold">{file ? file.name : 'Choose a document to analyze'}</span><span className="text-sm text-muted-foreground">PDF · DOCX · TXT · Maximum 10 MB</span></button>
      <div className="mt-4 flex flex-wrap gap-3"><Button disabled={!file || loading} onClick={() => void analyze()} className="gap-2"><FileText className="h-4 w-4"/>{loading ? 'Analyzing with Gemini…' : 'Analyze document'}</Button><Button variant="outline" disabled={loading || !file} onClick={() => { setFile(null); setResult(null); if (inputRef.current) inputRef.current.value = '' }}>Clear</Button></div>
      <p className="mt-3 text-xs text-muted-foreground">Files are processed in memory. The app stores the generated brief in this browser only; the original file is not saved by this starter.</p>
      {loading && <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin"/>Extracting text and preparing your brief…</p>}
      {error && <p role="alert" className="mt-4 flex items-center gap-2 text-sm text-destructive"><AlertCircle className="h-4 w-4"/>{error}</p>}
    </div>
    {result && <div className="mt-8 space-y-5" aria-live="polite"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-xs text-accent">DOCUMENT BRIEF READY</p><h3 className="mt-1 text-2xl font-bold">{result.title}</h3><p className="text-sm text-muted-foreground">{result.documentType}</p></div><Button onClick={() => void copyResult()} className="gap-2"><Clipboard className="h-4 w-4"/>{copied ? 'Copied' : 'Copy brief'}</Button></div>
      <Panel title="Executive Summary"><p className="text-sm leading-7 text-muted-foreground">{result.executiveSummary}</p></Panel>
      <Panel title="Key Points"><ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">{result.keyPoints.map((x,i)=><li key={i}>{x}</li>)}</ul></Panel>
      <Panel title="Important Findings"><div className="space-y-3">{result.importantFindings.map((x,i)=><div key={i} className="rounded-lg border border-border p-3"><div className="flex flex-wrap items-center justify-between gap-2"><b className="text-sm">{x.title}</b><span className="rounded bg-secondary px-2 py-1 text-xs uppercase">{x.severity}</span></div><p className="mt-2 text-sm text-muted-foreground">{x.detail}</p>{x.evidence && <p className="mt-2 border-l-2 border-accent pl-3 text-xs italic text-muted-foreground">“{x.evidence}”</p>}</div>)}</div></Panel>
      <Panel title="Critical Information"><div className="grid gap-3 sm:grid-cols-2">{result.criticalInformation.map((x,i)=><div key={i} className="rounded-lg border border-border p-3"><p className="text-xs text-muted-foreground">{x.label}</p><p className="mt-1 text-sm font-semibold">{x.value}</p></div>)}</div></Panel>
      <Panel title="Action Items"><ul className="space-y-3">{result.actionItems.map((x,i)=><li key={i} className="flex gap-3 rounded-lg border border-border p-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent"/><div className="min-w-0"><p className="text-sm font-medium">{x.task}</p><p className="mt-1 text-xs text-muted-foreground">Owner: {x.owner} · Priority: {x.priority}</p></div></li>)}</ul></Panel>
    </div>}
    <div className="mx-auto mt-12 max-w-4xl"><div className="mb-4 flex items-center justify-between"><h3 className="font-mono text-lg font-semibold">Your saved workspace</h3><span className="text-xs text-muted-foreground">{saved.length} saved · this browser</span></div>{saved.length ? <div className="space-y-2">{saved.map(item=><div key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"><div className="min-w-0"><p className="truncate text-sm font-medium">{item.fileName}</p><p className="text-xs text-muted-foreground">{new Date(item.savedAt).toLocaleString()}</p></div><Button size="sm" variant="ghost" onClick={()=>setResult(item.result)}>View brief</Button><Button size="icon" variant="ghost" aria-label="Delete saved brief" onClick={()=>persist(saved.filter(x=>x.id!==item.id))}><Trash2 className="h-4 w-4"/></Button></div>)}</div> : <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">Your analyzed documents will appear here. Saved briefs stay in this browser, not on a server.</p>}</div>
  </div></section>
}
function Panel({title,children}:{title:string;children:ReactNode}) { return <section className="rounded-xl border border-border/70 bg-card p-5"><h3 className="mb-4 font-mono text-sm font-semibold">{title}</h3>{children}</section> }
