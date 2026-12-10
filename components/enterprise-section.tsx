import Link from "next/link"
import { ShieldCheck, FolderLock, Trash2, Eye, FileSearch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

const principles = [
  {
    icon: FolderLock,
    title: "You choose what to share",
    description: "Only the documents you select are uploaded. Nothing is collected from your device in the background.",
  },
  {
    icon: Trash2,
    title: "Clear file controls",
    description: "Remove an uploaded file at any time before analysis, and manage your briefs from your workspace.",
  },
  {
    icon: FileSearch,
    title: "Purpose-focused handling",
    description: "Documents are handled to generate the brief you requested, with privacy considered at every step.",
  },
  {
    icon: Eye,
    title: "Transparent practices",
    description: "Our Privacy Policy explains, in plain language, how documents and account data are handled.",
  },
]

export function EnterpriseSection() {
  return (
    <section id="privacy" className="scroll-mt-16 border-t border-border/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <ShieldCheck className="h-4 w-4" />
            <span className="font-mono uppercase tracking-wider">Privacy</span>
          </div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your Documents Deserve Privacy.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Your documents contain important information. BriefReady is designed with privacy-conscious document
            handling and transparent data practices.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 80}>
              <div className="h-full rounded-xl border border-border/60 bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <principle.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-sm font-semibold">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/privacy">Read our Privacy Policy</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/contact">Ask a privacy question</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
