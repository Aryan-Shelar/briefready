import type { Metadata } from "next"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InfoPage } from "@/components/info-page"

export const metadata: Metadata = {
  title: "Contact — BriefReady",
  description: "Get in touch with the BriefReady team.",
}

const CONTACT_EMAIL = "hello@briefready.com"

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contact"
      title="We'd love to hear from you."
      intro="Questions about BriefReady, feedback on a brief, or a privacy question? Send us a message and we'll get back to you."
    >
      <div className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-[#141414] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-sm font-semibold text-foreground">Email</p>
            <p className="text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
          </div>
        </div>
        <Button asChild>
          <a href={`mailto:${CONTACT_EMAIL}`}>Send an Email</a>
        </Button>
      </div>
    </InfoPage>
  )
}
