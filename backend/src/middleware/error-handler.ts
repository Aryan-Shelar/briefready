import type { ErrorRequestHandler } from 'express';
import multer from 'multer';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    res.status(400).json({ error: error.code === 'LIMIT_FILE_SIZE' ? 'File is larger than the 10 MB limit.' : error.message });
    return;
  }
  const message = error instanceof Error ? error.message : 'Unexpected server error.';
  const isUploadValidation = message.includes('Only PDF, DOCX and TXT');
  const status = message.includes('GEMINI_API_KEY') ? 503 : isUploadValidation ? 400 : 500;
  console.error('[BriefReady API]', message);
  res.status(status).json({ error: status === 500 ? 'Analysis failed. Please try again.' : message });
};
