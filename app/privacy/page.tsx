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
          You decide which documents to upload. Documents are handled for the purpose of generating the brief you
          request and displaying it in your workspace.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>In this preview</h2>
        <p>
          The upload area on our website currently reads your file locally in your browser to display its name and
          size. The file is not sent to a server, and no brief is generated until the analysis service is connected.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Your choices</h2>
        <p>
          You can remove an uploaded file before analysis at any time. As account features become available, this
          policy will describe how to manage and delete your briefs and account data.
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
