import { z } from 'zod';

export const DocumentAnalysisSchema = z.object({
  title: z.string().min(1).max(180),
  documentType: z.string().min(1).max(100),
  executiveSummary: z.string().min(1).max(3000),
  keyPoints: z.array(z.string().min(1).max(700)).max(30),
  importantFindings: z.array(z.object({
    title: z.string().min(1).max(180), detail: z.string().min(1).max(1000),
    severity: z.enum(['high', 'medium', 'low']), evidence: z.string().max(1000),
  })).max(30),
  criticalInformation: z.array(z.object({ label: z.string().min(1).max(120), value: z.string().min(1).max(500), evidence: z.string().max(1000) })).max(30),
  actionItems: z.array(z.object({ task: z.string().min(1).max(500), owner: z.string().min(1).max(120), priority: z.enum(['high', 'medium', 'low']), evidence: z.string().max(1000) })).max(30),
});
export type DocumentAnalysis = z.infer<typeof DocumentAnalysisSchema>;
