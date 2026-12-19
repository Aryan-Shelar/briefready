
import type { GeminiAnalysis, Finding } from '../schemas/analysis.js';

function containsEvidence(source: string, evidence: string | null): boolean {
  if (!evidence?.trim()) return false;
  return source.toLocaleLowerCase().includes(evidence.trim().toLocaleLowerCase());
}

function getReadinessDeduction(finding: Finding): number {
  const deductions = {
    Unclear: { high: 8, medium: 5, low: 2 },
    Missing: { high: 12, medium: 7, low: 3 },
  };

  if (finding.category === 'Confirmed') return 0;

  return deductions[finding.category][finding.importance];
}

function getReadinessLevel(score: number): string {
  if (score >= 85) return 'Ready';
  if (score >= 65) return 'Nearly Ready';
  if (score >= 40) return 'Needs Attention';
  return 'Not Ready';
}

export function buildSafeResult(source: string, analysis: GeminiAnalysis) {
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
    .map((item) => ({
      task: item.title,
      sourceEvidence: item.evidence,
      completed: false,
    }));

  const briefSections = [
    { heading: 'Project overview', items: confirmed.filter((x) => x.kind === 'other').map((x) => x.title) },
    { heading: 'Deliverables', items: confirmed.filter((x) => x.kind === 'deliverable').map((x) => x.title) },
    { heading: 'Features', items: confirmed.filter((x) => x.kind === 'feature').map((x) => x.title) },
    { heading: 'Constraints', items: confirmed.filter((x) => x.kind === 'constraint').map((x) => x.title) },
    { heading: 'Dates and timeline', items: confirmed.filter((x) => x.kind === 'date').map((x) => x.title) },
    { heading: 'Responsibilities', items: confirmed.filter((x) => x.kind === 'responsibility').map((x) => x.title) },
    { heading: 'Content', items: confirmed.filter((x) => x.kind === 'content').map((x) => x.title) },
  ];

  // Calculate a transparent readiness score from unresolved findings.
  const totalDeduction = unresolved.reduce(
    (total, finding) => total + getReadinessDeduction(finding),
    0
  );

  const readinessScore = Math.max(0, Math.min(100, 100 - totalDeduction));

  const risks = unresolved.map((finding) => ({
    title: finding.title,
    category: finding.category,
    importance: finding.importance,
    explanation: finding.explanation,
    recommendedAction:
      finding.category === 'Missing'
        ? `Ask the client to provide details about: ${finding.title}`
        : `Confirm the exact requirement for: ${finding.title}`,
  }));

  const nextActions = [...analysis.clientQuestions]
    .sort((a, b) => {
      const priority = { high: 0, medium: 1, low: 2 };
      return priority[a.priority] - priority[b.priority];
    })
    .slice(0, 5)
    .map((question) => ({
      action: question.question,
      reason: question.reason,
      priority: question.priority,
    }));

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

    readiness: {
      score: readinessScore,
      level: getReadinessLevel(readinessScore),
      explanation: 'The score starts at 100. Points are deducted for unclear and missing requirements according to their importance. It is a project-request completeness indicator, not a guarantee of project success.',
      risks,
      nextActions,
    },

    vagueTerms: analysis.vagueTerms.filter((item) =>
      containsEvidence(source, item.evidence)
    ),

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
