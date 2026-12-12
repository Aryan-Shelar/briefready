import { z } from 'zod';

export const FindingSchema = z.object({
  category: z.enum(['Confirmed', 'Unclear', 'Missing']),
  kind: z.enum(['deliverable', 'feature', 'constraint', 'date', 'responsibility', 'content', 'other']),
  title: z.string().min(1).max(180),
  explanation: z.string().min(1).max(600),
  evidence: z.string().nullable(),
  importance: z.enum(['high', 'medium', 'low']),
});

export const GeminiAnalysisSchema = z.object({
  projectTitle: z.string().min(1).max(120),
  summary: z.string().min(1).max(1000),
  findings: z.array(FindingSchema).max(60),
  vagueTerms: z.array(z.object({
    term: z.string().min(1).max(80),
    reason: z.string().min(1).max(300),
    evidence: z.string().nullable(),
  })).max(30),
  clientQuestions: z.array(z.object({
    question: z.string().min(1).max(400),
    reason: z.string().min(1).max(400),
    priority: z.enum(['high', 'medium', 'low']),
  })).max(20),
});

export const AnalyzeRequestSchema = z.object({
  requestText: z.string().trim().min(20, 'Please enter at least 20 characters.').max(20000),
});

export type GeminiAnalysis = z.infer<typeof GeminiAnalysisSchema>;
export type Finding = z.infer<typeof FindingSchema>;
