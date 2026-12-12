# BriefReady — Gemini backend + Next.js integration

This starter keeps your existing Next.js visual components and adds a separate Express + TypeScript backend. It supports both parts of your Option C selection:

1. **Original hackathon planner workflow:** paste one client project request and receive Confirmed / Unclear / Missing findings, exact source evidence, vague wording flags, an editable draft brief, a deliverables checklist and prioritized client questions.
2. **Document-intelligence website workflow:** upload PDF, DOCX or TXT and receive an executive summary, key points, important findings, critical information and action items.

The page navigation is split into separate routes: `/`, `/features`, `/how-it-works`, `/sample-brief`, `/workspace`, `/privacy`.

> Scope note: the Round 1 proposal describes the pasted-request workflow as the MVP and explicitly lists accounts, long-term history and uploaded-document formats as out of scope / future scope. Option C adds document intelligence as an extension. For the hackathon demo, explain this as the expanded experience while keeping the evidence-linked, no-assumption project review as the core differentiator.

## 1. Requirements

- Node.js **22 or later** (required by the current `@google/genai` JavaScript SDK).
- npm.
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

The backend uses Google's official `@google/genai` SDK and the Interactions API with structured JSON output. See the [SDK documentation](https://googleapis.github.io/js-genai/) and [structured output guide](https://ai.google.dev/gemini-api/docs/structured-output).

## 2. Project layout

```text
briefready_frontend/
├── app/                         # Next.js App Router pages
│   ├── page.tsx                 # Home
│   ├── features/page.tsx
│   ├── how-it-works/page.tsx
│   ├── sample-brief/page.tsx
│   ├── workspace/page.tsx
│   └── privacy/page.tsx
├── components/
│   ├── brief-analyzer.tsx       # Original project-request analysis UI
│   ├── document-analyzer.tsx    # Uploaded document analysis + local workspace
│   └── navbar.tsx
├── lib/briefready-api.ts        # Frontend API calls for request review
└── backend/
    ├── src/server.ts            # Express app, CORS, health check, rate limit
    ├── src/routes/analyze.ts    # Pasted request + planner file analysis
    ├── src/routes/documents.ts  # Document summary upload endpoint
    ├── src/services/gemini.ts   # Gemini project-request analysis
    ├── src/services/document-gemini.ts # Gemini document summarization
    ├── src/services/brief-builder.ts   # Evidence checks + safe brief generation
    └── src/schemas/             # Zod output validation
```

## 3. Configure Gemini (backend)

Open a terminal in the project folder, then:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`. On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `backend/.env` and replace the placeholder with your real API key:

```env
GEMINI_API_KEY=put_your_real_key_here
GEMINI_MODEL=gemini-3.8-flash
PORT=4000
FRONTEND_ORIGIN=http://localhost:3000
MAX_REQUEST_CHARS=20000
MAX_DOCUMENT_CHARS=80000
```

Keep this key private. It belongs only in `backend/.env`; never put it in `NEXT_PUBLIC_*`, frontend code, screenshots, or GitHub.

Start the backend:

```bash
npm run dev
```

You should see `BriefReady API running at http://localhost:4000`.

Open [http://localhost:4000/api/health](http://localhost:4000/api/health). A healthy response includes `status: "ok"` and the enabled feature names.

## 4. Start the Next.js frontend

Open a **second terminal** in the project root (the folder containing the main `package.json`, not the `backend` folder).

Copy `.env.local.example` to `.env.local`:

```powershell
Copy-Item .env.local.example .env.local
```

The file should contain:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Then install and start Next.js:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 5. What each page does

- **Home (`/`)** — brand introduction and main call to action.
- **Features (`/features`)** — feature overview.
- **How It Works (`/how-it-works`)** — workflow explanation.
- **Sample Brief (`/sample-brief`)** — static sample output.
- **Workspace (`/workspace`)** — uploaded-document analysis and pasted project-request analysis.
- **Privacy (`/privacy`)** — describes Gemini processing and browser-local saved briefs.

The original visual components and styling are retained; the navbar now navigates between pages instead of scrolling through one long landing page.

## 6. Backend API endpoints

### Health

`GET /api/health`

Checks that the Express server is running.

### Analyze a client project request

`POST /api/analyze`

JSON body:

```json
{ "requestText": "Build a modern website quickly..." }
```

Returns the original request, findings, counts, vague terms, a brief assembled from Confirmed findings only, a checklist and prioritized client questions.

### Analyze a document for the document-intelligence workflow

`POST /api/documents/analyze`

Send `multipart/form-data` with one field named `file`. Accepted extensions: `.pdf`, `.docx`, `.txt`. Maximum upload size: 10 MB.

Returns:

- `title` and `documentType`
- `executiveSummary`
- `keyPoints[]`
- `importantFindings[]`
- `criticalInformation[]`
- `actionItems[]`

### Analyze an uploaded file as a client request

`POST /api/analyze/file`

Also accepts one PDF, DOCX or TXT in multipart field `file`, but routes its extracted text through the **project request reviewer** rather than the document-summary workflow.

## 7. Beginner explanation: how the connection works

1. A person types a project request or selects a file in the Next.js page.
2. The browser sends that input to the Express API at `localhost:4000`.
3. Express validates the request and extracts text from PDF / DOCX / TXT when needed.
4. The backend sends only the extracted text and instructions to Gemini using the server-side API key.
5. Gemini returns structured JSON. Zod checks that the response has the expected fields and allowed labels.
6. For the project-request workflow, the backend verifies that evidence quotes actually occur in the original request. Unsupported Confirmed / Unclear items are downgraded to Unclear. The brief and checklist use Confirmed findings only; unknown fields stay `To be confirmed`.
7. Express sends the safe result back to Next.js, which renders it for the user to review and edit/copy.

## 8. Workspace and privacy behavior in this starter

- No MongoDB, account system, cloud document history or team collaboration is included.
- Uploaded source files and extracted text are processed in backend memory; this starter does not write them to disk or a database.
- The document workspace stores generated summaries in the current browser's `localStorage` only. They are not synced across devices. Clearing browser storage removes them.
- The original Round 1 plan explicitly avoids persistent history in the first MVP. If the team later decides to add accounts or cloud history, add authentication, per-user authorization, database retention/deletion rules and secure file storage before doing so.
- The selected text is sent to Google Gemini for analysis. Review Google's current data-use terms and your event's privacy requirements before using confidential client documents.
- Text-based PDFs are supported. Scanned/image-only PDFs need OCR, which is not included here.

## 9. Test the project-request reviewer

Paste this sample in Workspace:

```text
Build a modern website for our bakery. It should have a home page, menu page and contact page. Customers should be able to see our products and contact us through a form. We need it quickly. We will provide the photos and product descriptions.
```

Check that:

- The three pages and contact form are identified as stated.
- “modern” and “quickly” are flagged as vague because those words occur in the source.
- Unstated decisions (for example, exact deadline) remain unresolved rather than guessed.
- Confirmed / Unclear evidence quotes are copied from the original request.

## 10. Test document summarization

Upload a text-based PDF, DOCX or TXT file. Check that the result shows an executive summary, key points, important findings, critical information and action items. Verify every date, amount, party and action against the source document; AI output is a draft, not a substitute for reading important legal or financial terms.

## 11. Troubleshooting

- **`GEMINI_API_KEY is missing`** — confirm `backend/.env` exists and contains the key; restart the backend.
- **Browser says `Failed to fetch`** — ensure backend and frontend are both running, and `NEXT_PUBLIC_API_URL` is `http://localhost:4000`.
- **CORS error** — set `FRONTEND_ORIGIN` to the exact frontend origin and restart the backend.
- **Gemini model error** — check that the model is available to your AI Studio key; change `GEMINI_MODEL` to a supported model.
- **Scanned PDF returns too little text** — use a text-selectable PDF or DOCX/TXT; OCR is not included.
- **Upload exceeds limit** — the server limit is 10 MB.

## 12. Before deployment

- Set `FRONTEND_ORIGIN` to your exact deployed frontend origin (not `*`).
- Set the frontend's `NEXT_PUBLIC_API_URL` to your deployed backend URL and rebuild Next.js.
- Add `GEMINI_API_KEY` as a secret environment variable in the backend hosting dashboard.
- Set Gemini usage / billing limits and monitor API usage.
- Do not commit `.env` or `.env.local`.
- Test with non-sensitive sample documents first. This starter has basic rate limiting, not production-grade abuse protection.
