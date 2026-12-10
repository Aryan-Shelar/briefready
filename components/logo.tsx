import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="BriefReady home">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-foreground transition-transform duration-300 group-hover:-rotate-6">
        <span className="absolute left-2 top-2 h-0.5 w-4 rounded-full bg-background" />
        <span className="absolute left-2 top-3.5 h-0.5 w-2.5 rounded-full bg-accent" />
        <span className="absolute left-2 top-5 h-0.5 w-3.5 rounded-full bg-background" />
      </span>
      <span className="font-mono text-lg font-semibold tracking-tight">
        Brief<span className="text-accent">Ready</span>
      </span>
    </Link>
  )
}
