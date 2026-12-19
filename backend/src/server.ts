
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { analyzeRouter } from './routes/analyze.js';
import { documentsRouter } from './routes/documents.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();
// Trust Render's reverse proxy for correct client IP detection
app.set('trust proxy', 1);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to BriefReady API!",
    status: "Backend is running successfully"
  });
});

const port = Number(process.env.PORT || 4000);
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((x) => x.trim());

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json({ limit: '1mb' }));

app.use('/api', rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false
}));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'BriefReady API',
    model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    features: ['request-review', 'document-summary']
  });
});

app.use('/api/analyze', analyzeRouter);
app.use('/api/documents', documentsRouter);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`BriefReady API running at http://localhost:${port}`);
});
