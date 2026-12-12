import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"

export const metadata: Metadata = {
  title: "Terms of Service — BriefReady",
  description: "The terms that apply when you use BriefReady.",
}

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Terms of Service"
      title="Using BriefReady."
      intro="These terms summarize the basic expectations for using BriefReady. They will be expanded as the product becomes generally available."
    >
      <section className="flex flex-col gap-3">
        <h2>Your content</h2>
        <p>
          You keep ownership of the documents you upload. Only upload documents you have the right to share and
          process.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>AI-generated briefs</h2>
        <p>
          Briefs are generated with AI and are meant to help you understand documents faster. They may miss context
          or contain errors, so review the original document before making important decisions.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Acceptable use</h2>
        <p>
          Do not use BriefReady to process unlawful content or to attempt to disrupt or misuse the service.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Contact</h2>
        <p>
          Questions about these terms?{" "}
          <Link href="/contact" className="text-accent hover:underline">
            Get in touch
          </Link>
          .
        </p>
      </section>
    </InfoPage>
  )
}
