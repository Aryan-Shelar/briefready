export type BriefFinding = {
  category: 'Confirmed' | 'Unclear' | 'Missing'
  kind: string
  title: string
  explanation: string
  evidence: string | null
  importance: 'high' | 'medium' | 'low'
}

export type BriefReadyResult = {
  projectTitle: string
  summary: string
  originalRequest: string
  findings: BriefFinding[]
  counts: { confirmed: number; unclear: number; missing: number }
  
  readiness: {
    score: number
    level: string
    explanation: string
    risks: {
      title: string
      category: 'Unclear' | 'Missing'
      importance: 'high' | 'medium' | 'low'
      explanation: string
      recommendedAction: string
    }[]
    nextActions: {
      action: string
      reason: string
      priority: 'high' | 'medium' | 'low'
    }[]
  }

  vagueTerms: { term: string; reason: string; evidence: string | null }[]
  brief: { sections: { heading: string; items: string[] }[]; note: string }
  checklist: { task: string; sourceEvidence: string | null; completed: boolean }[]
  clientQuestions: { question: string; reason: string; priority: 'high' | 'medium' | 'low' }[]
  unresolvedItems: BriefFinding[]
  disclaimer: string
}

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(/\/$/, '')

async function readResponse(response: Response): Promise<BriefReadyResult> {
  const body = await response.json()
  if (!response.ok) throw new Error(body.error || 'The analysis request failed.')
  return body.result as BriefReadyResult
}

export async function analyzeRequest(requestText: string): Promise<BriefReadyResult> {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ requestText }),
  })
  return readResponse(response)
}

export async function analyzeFile(file: File): Promise<BriefReadyResult> {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch(`${API_URL}/api/documents/analyze`, { method: 'POST', body: formData })
  return readResponse(response)
}
