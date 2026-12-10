import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export function InfoPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <p className="mt-8 font-mono text-sm uppercase tracking-wider text-accent">{eyebrow}</p>
          <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>
          <div className="mt-12 flex flex-col gap-10 [&_h2]:font-mono [&_h2]:text-lg [&_h2]:font-semibold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
