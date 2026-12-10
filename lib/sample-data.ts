export type BriefSectionKey = "overview" | "summary" | "points" | "findings" | "critical" | "actions"

export const sampleDocument = {
  title: "Master Services Agreement",
  parties: "Northwind Logistics Inc. and Halvorsen Freight Solutions LLC",
  fileName: "northwind-halvorsen-msa.pdf",
  type: "Contract",
  pages: 38,
  words: 14250,
  readingMinutes: 60,
  briefMinutes: 3,
}

export const sampleExcerpt: { text: string; section?: BriefSectionKey }[][] = [
  [
    { text: "4.2 Term. " },
    { text: "This Agreement commences on January 1, 2027 and continues for an initial term of thirty-six (36) months", section: "critical" },
    { text: ", after which it renews automatically for successive twelve (12) month periods unless either party provides " },
    { text: "written notice of non-renewal at least ninety (90) days", section: "actions" },
    { text: " before the end of the then-current term." },
  ],
  [
    { text: "7.1 Fees and Payment. Provider shall invoice Client monthly in arrears. " },
    { text: "All undisputed invoices are payable within forty-five (45) days", section: "points" },
    { text: " of receipt. " },
    { text: "Late balances accrue interest at 1.5% per month", section: "findings" },
    { text: ", or the maximum rate permitted by law, whichever is lower." },
  ],
  [
    { text: "9.3 Service Levels. Provider shall maintain an on-time delivery rate of no less than 97% per calendar quarter. " },
    { text: "Where performance falls below this threshold, Client is entitled to a service credit of 5% of the monthly fees", section: "findings" },
    { text: " for each affected month." },
  ],
  [
    { text: "12.4 Limitation of Liability. " },
    { text: "Each party's aggregate liability shall not exceed the total fees paid in the twelve (12) months", section: "critical" },
    { text: " preceding the event giving rise to the claim, except for breaches of Section 14 (Confidentiality)." },
  ],
]

export const sampleBrief = {
  summary:
    "This is a three-year logistics services agreement under which Halvorsen Freight will manage regional freight distribution for Northwind Logistics. It renews automatically each year unless cancelled with 90 days' notice. Payment terms are Net 45, performance is tied to a 97% quarterly on-time delivery target backed by service credits, and liability is generally capped at twelve months of fees, with confidentiality breaches excluded from the cap.",
  keyPoints: [
    "Initial term of 36 months starting January 1, 2027, with automatic 12-month renewals.",
    "Invoices are issued monthly in arrears and are payable within 45 days.",
    "Provider must achieve at least 97% on-time delivery each calendar quarter.",
    "Either party may terminate for material breach not cured within 30 days of notice.",
    "Pricing may be adjusted once per year, capped at the change in the Consumer Price Index.",
  ],
  findings: [
    {
      title: "Automatic renewal",
      detail: "Without a non-renewal notice by October 3, 2029, the agreement extends into a fourth year.",
    },
    {
      title: "Service credits are the primary remedy",
      detail: "Missed delivery targets earn a 5% monthly credit; repeated misses are not defined as a breach.",
    },
    {
      title: "Late payment interest",
      detail: "Overdue balances accrue 1.5% interest per month, which is higher than typical market terms.",
    },
  ],
  critical: [
    { label: "Effective date", value: "January 1, 2027" },
    { label: "Initial term", value: "36 months" },
    { label: "Non-renewal notice", value: "90 days before term end" },
    { label: "Payment terms", value: "Net 45" },
    { label: "Liability cap", value: "12 months of fees" },
    { label: "Governing law", value: "State of Delaware" },
  ],
  actions: [
    { task: "Add the October 3, 2029 non-renewal deadline to the contract calendar", owner: "Legal" },
    { task: "Confirm accounts payable can meet Net 45 to avoid 1.5% monthly interest", owner: "Finance" },
    { task: "Set up quarterly tracking of the 97% on-time delivery target", owner: "Operations" },
    { task: "Review whether repeated SLA misses should allow termination", owner: "Legal" },
  ],
}

export type WorkspaceDocument = {
  id: string
  name: string
  type: "PDF" | "DOCX" | "TXT"
  pages: number
  status: "Completed" | "Processing" | "Queued"
  processed: string
  daysAgo: number
  summary: string
  keyPoints: string[]
}

export const workspaceDocuments: WorkspaceDocument[] = [
  {
    id: "1",
    name: "northwind-halvorsen-msa.pdf",
    type: "PDF",
    pages: 38,
    status: "Completed",
    processed: "12 min ago",
    daysAgo: 0,
    summary: sampleBrief.summary,
    keyPoints: sampleBrief.keyPoints.slice(0, 3),
  },
  {
    id: "2",
    name: "q3-board-report.docx",
    type: "DOCX",
    pages: 24,
    status: "Completed",
    processed: "2 hours ago",
    daysAgo: 0,
    summary:
      "Quarterly revenue grew 8% while operating costs rose 11%, driven by warehouse expansion. The board is asked to approve a revised hiring plan and a budget reallocation toward automation.",
    keyPoints: [
      "Revenue up 8% quarter over quarter",
      "Operating costs up 11%, mainly warehouse expansion",
      "Board approval needed for revised hiring plan",
    ],
  },
  {
    id: "3",
    name: "employee-handbook-2027.pdf",
    type: "PDF",
    pages: 62,
    status: "Processing",
    processed: "Just now",
    daysAgo: 0,
    summary: "",
    keyPoints: [],
  },
  {
    id: "4",
    name: "market-research-notes.txt",
    type: "TXT",
    pages: 9,
    status: "Completed",
    processed: "Yesterday",
    daysAgo: 1,
    summary:
      "Interview notes from 14 mid-size retailers. The most common pain point is delayed last-mile delivery, and most respondents would pay more for guaranteed delivery windows.",
    keyPoints: [
      "Delayed last-mile delivery is the top pain point",
      "Strong interest in guaranteed delivery windows",
      "Price sensitivity is lower for premium tiers",
    ],
  },
  {
    id: "5",
    name: "data-processing-addendum.docx",
    type: "DOCX",
    pages: 14,
    status: "Completed",
    processed: "3 days ago",
    daysAgo: 3,
    summary:
      "Defines how the vendor handles personal data on the client's behalf, including sub-processor approval, breach notification within 72 hours, and deletion of data at contract end.",
    keyPoints: [
      "Breach notification within 72 hours",
      "Sub-processors require prior written approval",
      "Data deleted or returned at contract end",
    ],
  },
  {
    id: "6",
    name: "grant-application-guidelines.pdf",
    type: "PDF",
    pages: 31,
    status: "Queued",
    processed: "Queued",
    daysAgo: 0,
    summary: "",
    keyPoints: [],
  },
  {
    id: "7",
    name: "incident-postmortem.txt",
    type: "TXT",
    pages: 5,
    status: "Completed",
    processed: "9 days ago",
    daysAgo: 9,
    summary:
      "A configuration change caused a 47-minute outage in order routing. Root cause was a missing validation step; three follow-up actions are assigned with owners and dates.",
    keyPoints: [
      "47-minute outage in order routing",
      "Root cause: missing configuration validation",
      "Three follow-up actions assigned",
    ],
  },
]
