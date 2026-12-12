import Link from "next/link"
import { ArrowUpRight, Layers, Workflow, FileText, LayoutDashboard, ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/reveal"

const destinations = [
  {
    href: "/features",
    icon: Layers,
    title: "Features",
    description: "Summaries, key points, action items and more, generated from a single upload.",
  },
  {
    href: "/how-it-works",
    icon: Workflow,
    title: "How It Works",
    description: "Follow a document from upload to a structured, readable brief.",
  },
  {
    href: "/sample-brief",
    icon: FileText,
    title: "Sample Brief",
    description: "Explore a real brief and trace each insight back to its source text.",
  },
  {
    href: "/workspace",
    icon: LayoutDashboard,
    title: "Workspace",
    description: "Keep every brief organized, searchable and ready when you need it.",
  },
  {
    href: "/privacy",
    icon: ShieldCheck,
    title: "Privacy",
    description: "How BriefReady handles your documents, in plain language.",
  },
]

export function ExploreSection() {
  return (
    <section className="border-t border-border/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-wider text-accent">Explore</p>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            See Everything BriefReady Does.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Dive into the details that matter to you.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item, index) => (
            <Reveal key={item.href} delay={index * 60}>
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-4 rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-mono text-sm font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
