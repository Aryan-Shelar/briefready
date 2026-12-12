import type { Metadata } from "next"
import { InfoPage } from "@/components/info-page"

export const metadata: Metadata = {
  title: "About — BriefReady",
  description: "Why we built BriefReady, the AI-powered document intelligence platform.",
}

export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="About"
      title="Understand More. Read Less. Be Ready."
      intro="BriefReady is an AI-powered document intelligence platform that converts lengthy and complex documents into clear, structured and actionable briefs."
    >
      <section className="flex flex-col gap-3">
        <h2>Why BriefReady exists</h2>
        <p>
          Contracts, reports, policies and research arrive faster than anyone can read them. Important details hide
          on page 27, and the cost of missing them is real. BriefReady helps you get to what matters first, so you
          can spend your time on decisions rather than on reading.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>What a brief gives you</h2>
        <p>
          Every brief follows the same structure: a document overview, an executive summary, key points, important
          findings, critical information and action items. Consistent structure makes any document faster to scan
          and easier to share.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>How we think about privacy</h2>
        <p>
          Documents often contain sensitive information. BriefReady is designed with privacy-conscious handling and
          transparent data practices, described in our Privacy Policy.
        </p>
      </section>
    </InfoPage>
  )
}
