import { Router } from 'express';
import multer from 'multer';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse/lib/pdf-parse.js') as (
  buffer: Buffer
) => Promise<{ text: string }>;
import mammoth from 'mammoth';
import { AnalyzeRequestSchema } from '../schemas/analysis.js';
import { analyzeWithGemini } from '../services/gemini.js';
import { buildSafeResult } from '../services/brief-builder.js';

export const analyzeRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const allowed = ['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowed.includes(file.mimetype)) callback(null, true);
    else callback(new Error('Only PDF, DOCX and TXT files are supported.'));
  },
});

const maxChars = Number(process.env.MAX_REQUEST_CHARS || 20000);

async function runAnalysis(requestText: string) {
  if (requestText.length > maxChars) {
    const error = new Error(`Request is too long. Please keep it under ${maxChars.toLocaleString()} characters.`);
    error.name = 'InputTooLongError';
    throw error;
  }
  const analysis = await analyzeWithGemini(requestText);
  return buildSafeResult(requestText, analysis);
}

analyzeRouter.post('/', async (req, res, next) => {
  try {
    const parsed = AnalyzeRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid request.' });
      return;
    }
    const result = await runAnalysis(parsed.data.requestText);
    res.json({ success: true, result });
  } catch (error) {
    if (error instanceof Error && error.name === 'InputTooLongError') {
      res.status(413).json({ error: error.message });
      return;
    }
    next(error);
  }
});

analyzeRouter.post('/file', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Please attach a PDF, DOCX or TXT file.' });
      return;
    }
    let extractedText = '';
    if (req.file.mimetype === 'application/pdf') {
      const parsedPdf = await pdf(req.file.buffer);
      extractedText = parsedPdf.text;
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const docx = await mammoth.extractRawText({ buffer: req.file.buffer });
      extractedText = docx.value;
    } else {
      extractedText = req.file.buffer.toString('utf8');
    }
    const cleaned = extractedText.replace(/\u0000/g, '').trim();
    if (cleaned.length < 20) {
      res.status(400).json({ error: 'We could not extract enough readable text from this file. Try a text-based PDF, DOCX or TXT file.' });
      return;
    }
    const result = await runAnalysis(cleaned);
    res.json({ success: true, fileName: req.file.originalname, result });
  } catch (error) {
    if (error instanceof Error && error.name === 'InputTooLongError') {
      res.status(413).json({ error: error.message });
      return;
    }
    next(error);
  }
});
