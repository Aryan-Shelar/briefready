import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"

export const metadata: Metadata = {
  title: "Privacy Policy — BriefReady",
  description: "How BriefReady handles documents and personal information.",
}

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Privacy Policy"
      title="How we handle your documents."
      intro="This page explains, in plain language, how BriefReady approaches the documents and information you share with us. It will be updated as the product evolves."
    >
      <section className="flex flex-col gap-3">
        <h2>Documents you upload</h2>
        <p>
          You choose which documents to upload. When you request analysis, extracted document text is sent from the
          backend to Google Gemini to generate the requested summary. Do not upload passwords, payment details or
          unnecessary personal information.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>In this preview</h2>
        <p>
          The backend processes uploaded files in memory and does not save the original file or request text to a
          database. Generated document briefs can be saved in your browser's local storage on this device. Clearing
          browser data may remove those saved briefs.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Your choices</h2>
        <p>
          You can delete saved briefs from this browser workspace. This prototype has no user accounts, cloud history
          or team sharing. Review Google's current Gemini API data-use terms before uploading confidential material.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Questions</h2>
        <p>
          If you have a question about privacy, please{" "}
          <Link href="/contact" className="text-accent hover:underline">
            contact us
          </Link>
          .
        </p>
      </section>
    </InfoPage>
  )
}
