import type { GeminiAnalysis, Finding } from '../schemas/analysis.js';

function containsEvidence(source: string, evidence: string | null): boolean {
  if (!evidence?.trim()) return false;
  return source.toLocaleLowerCase().includes(evidence.trim().toLocaleLowerCase());
}

export function buildSafeResult(source: string, analysis: GeminiAnalysis) {
  // A model cannot label an item Confirmed/Unclear unless its quote is present in the source.
  const findings: Finding[] = analysis.findings.map((finding) => {
    if (finding.category !== 'Missing' && !containsEvidence(source, finding.evidence)) {
      return {
        ...finding,
        category: 'Unclear',
        evidence: null,
        explanation: `${finding.explanation} The model did not provide a verifiable exact source quote, so this must be checked manually.`,
      };
    }
    if (finding.category === 'Missing') return { ...finding, evidence: null };
    return finding;
  });

  const confirmed = findings.filter((item) => item.category === 'Confirmed');
  const unresolved = findings.filter((item) => item.category !== 'Confirmed');
  const checklist = confirmed
    .filter((item) => item.kind === 'deliverable' || item.kind === 'feature')
    .map((item) => ({ task: item.title, sourceEvidence: item.evidence, completed: false }));

  const briefSections = [
    { heading: 'Project overview', items: confirmed.filter((x) => x.kind === 'other').map((x) => x.title) },
    { heading: 'Deliverables', items: confirmed.filter((x) => x.kind === 'deliverable').map((x) => x.title) },
    { heading: 'Features', items: confirmed.filter((x) => x.kind === 'feature').map((x) => x.title) },
    { heading: 'Constraints', items: confirmed.filter((x) => x.kind === 'constraint').map((x) => x.title) },
    { heading: 'Dates and timeline', items: confirmed.filter((x) => x.kind === 'date').map((x) => x.title) },
    { heading: 'Responsibilities', items: confirmed.filter((x) => x.kind === 'responsibility').map((x) => x.title) },
    { heading: 'Content', items: confirmed.filter((x) => x.kind === 'content').map((x) => x.title) },
  ];

  return {
    projectTitle: analysis.projectTitle,
    summary: analysis.summary,
    originalRequest: source,
    findings,
    counts: {
      confirmed: findings.filter((x) => x.category === 'Confirmed').length,
      unclear: findings.filter((x) => x.category === 'Unclear').length,
      missing: findings.filter((x) => x.category === 'Missing').length,
    },
    vagueTerms: analysis.vagueTerms.filter((item) => containsEvidence(source, item.evidence)),
    brief: {
      sections: briefSections.map((section) => ({
        ...section,
        items: section.items.length ? section.items : ['To be confirmed'],
      })),
      note: 'This draft contains only details classified as Confirmed. Items marked “To be confirmed” were not stated clearly in the original request.',
    },
    checklist,
    clientQuestions: analysis.clientQuestions,
    unresolvedItems: unresolved,
    disclaimer: 'AI-generated draft. Review all findings with the client before treating them as agreed project requirements.',
  };
}
