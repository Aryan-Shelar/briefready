import { Router } from 'express';
import multer from 'multer';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse/lib/pdf-parse.js') as (
  buffer: Buffer
) => Promise<{ text: string }>;
import mammoth from 'mammoth';
import { summarizeDocument } from '../services/document-gemini.js';

export const documentsRouter = Router();
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_CHARS = Number(process.env.MAX_DOCUMENT_CHARS || 80000);
const MIME_BY_EXT: Record<string, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  txt: 'text/plain',
};
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ext = file.originalname.split('.').pop()?.toLowerCase() || '';
    if (MIME_BY_EXT[ext] && (file.mimetype === MIME_BY_EXT[ext] || file.mimetype === 'application/octet-stream')) cb(null, true);
    else cb(new Error('Only PDF, DOCX and TXT files are supported.'));
  },
});

documentsRouter.post('/analyze', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) { res.status(400).json({ error: 'Please select a PDF, DOCX or TXT file.' }); return; }
    const ext = req.file.originalname.split('.').pop()?.toLowerCase();
    let extracted = '';
    if (ext === 'pdf') extracted = (await pdf(req.file.buffer)).text;
    else if (ext === 'docx') extracted = (await mammoth.extractRawText({ buffer: req.file.buffer })).value;
    else extracted = req.file.buffer.toString('utf8');
    const documentText = extracted.replace(/\u0000/g, '').trim();
    if (documentText.length < 40) { res.status(400).json({ error: 'We could not extract enough text. This may be a scanned PDF; try a text-based PDF, DOCX or TXT.' }); return; }
    if (documentText.length > MAX_TEXT_CHARS) { res.status(413).json({ error: `This document contains too much text. Please keep it under ${MAX_TEXT_CHARS.toLocaleString()} characters.` }); return; }
    const result = await summarizeDocument(documentText);
    res.json({ success: true, fileName: req.file.originalname, characterCount: documentText.length, result });
  } catch (error) { next(error); }
});
