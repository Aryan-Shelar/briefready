"use client"

import { useMemo, useState } from "react"
import { LayoutDashboard, Search, FileText, Files, Clock, Activity, CheckCircle2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"
import { workspaceDocuments, type WorkspaceDocument } from "@/lib/sample-data"

const filters = ["All", "PDF", "DOCX", "TXT"] as const
type Filter = (typeof filters)[number]

function StatusBadge({ status }: { status: WorkspaceDocument["status"] }) {
  if (status === "Completed")
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-green-400">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    )
  if (status === "Processing")
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-accent">
        <span className="h-3 w-3 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        Processing
      </span>
    )
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <Clock className="h-3.5 w-3.5" />
      Queued
    </span>
  )
}

export function DashboardPreview() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("All")
  const [selected, setSelected] = useState<WorkspaceDocument | null>(null)

  const visibleDocs = useMemo(
    () =>
      workspaceDocuments.filter(
        (doc) =>
          (filter === "All" || doc.type === filter) && doc.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query, filter],
  )

  const total = workspaceDocuments.length
  const recent = workspaceDocuments.filter((d) => d.status === "Completed" && d.daysAgo <= 7).length
  const counts = {
    completed: workspaceDocuments.filter((d) => d.status === "Completed").length,
    processing: workspaceDocuments.filter((d) => d.status === "Processing").length,
    queued: workspaceDocuments.filter((d) => d.status === "Queued").length,
  }

  return (
    <section id="dashboard" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <LayoutDashboard className="h-4 w-4" />
            <span className="font-mono uppercase tracking-wider">Workspace</span>
          </div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your Documents. One Intelligent Workspace.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Keep every brief in one place. Search, filter and revisit summaries whenever you need them.
          </p>
        </Reveal>

        <Reveal className="relative mt-14" delay={100}>
          <div className="absolute -inset-4 bg-gradient-to-r from-accent/15 via-accent/5 to-accent/15 opacity-50 blur-3xl" />
          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-[#141414] shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">briefready workspace</span>
              </div>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">
                Sample data
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 border-b border-border/60 bg-[#181818] p-4 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
                <div className="rounded-lg bg-accent/10 p-2">
                  <Files className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <span className="font-mono text-lg font-bold">{total}</span>
                  <p className="text-xs text-muted-foreground">Total Documents</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
                <div className="rounded-lg bg-green-500/10 p-2">
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                </div>
                <div>
                  <span className="font-mono text-lg font-bold">{recent}</span>
                  <p className="text-xs text-muted-foreground">Recently Processed · 7 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border/40 bg-[#1c1c1c] p-3">
                <div className="rounded-lg bg-secondary p-2">
                  <Activity className="h-4 w-4 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Processing Status</p>
                  <div className="mt-1 flex gap-3 font-mono text-xs">
                    <span className="text-green-400">{counts.completed} done</span>
                    <span className="text-accent">{counts.processing} running</span>
                    <span className="text-muted-foreground">{counts.queued} queued</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">Recent Briefs</h3>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label className="relative block">
                    <span className="sr-only">Search documents</span>
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search documents"
                      className="h-9 w-full rounded-md border border-border/60 bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none sm:w-56"
                    />
                  </label>
                  <div className="flex gap-1 rounded-md border border-border/60 bg-background p-1" role="group" aria-label="Filter by file type">
                    {filters.map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        aria-pressed={filter === f}
                        className={cn(
                          "flex-1 rounded px-3 py-1 font-mono text-xs transition-colors",
                          filter === f ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <ul className="flex flex-col gap-2" aria-live="polite">
                {visibleDocs.length === 0 && (
                  <li className="rounded-lg border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
                    No documents match your search.
                  </li>
                )}
                {visibleDocs.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex flex-col gap-3 rounded-lg border border-border/40 bg-[#1c1c1c] p-3 transition-colors hover:border-border sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {doc.type} · {doc.pages} pages · {doc.processed}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <StatusBadge status={doc.status} />
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-transparent"
                        disabled={doc.status !== "Completed"}
                        onClick={() => setSelected(doc)}
                      >
                        <Eye className="mr-1.5 h-3.5 w-3.5" />
                        View Summary
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="border-border/60 bg-[#141414] sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-mono text-base">{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.type} · {selected.pages} pages · Sample brief
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Executive Summary</p>
                  <p className="text-sm leading-relaxed text-foreground/90">{selected.summary}</p>
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">Key Points</p>
                  <ul className="flex flex-col gap-2">
                    {selected.keyPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-foreground/90">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
