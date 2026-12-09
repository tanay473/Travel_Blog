// travel-blog-backend/src/app.js

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const postRoutes = require('./routes/posts');

const app = express();

function buildCorsOptions() {
  const rawOrigins = process.env.FRONTEND_URL || process.env.CORS_ORIGINS || '';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const allowPreviewDeployments = process.env.ALLOW_VERCEL_PREVIEWS !== 'false';

  return {
    origin(origin, callback) {
      // Allow server-to-server, curl, and same-origin requests with no Origin header
      if (!origin) {
        return callback(null, true);
      }

      // If no explicit allowlist is configured, allow all origins (matches local dev behavior)
      if (allowedOrigins.length === 0) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      if (allowPreviewDeployments && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
  };
}

const corsOptions = buildCorsOptions();

app.use(cors(corsOptions));
app.options('/{*splat}', cors(corsOptions));
app.use(express.json({ limit: '2mb' }));

// Ensure MongoDB connection resolves before route handlers check isDbConnected()
app.use('/api', async (req, res, next) => {
  await connectDB();
  next();
});

// Routes
app.use('/api', postRoutes);

// Health & root routes
app.get('/api/health', async (req, res) => {
  await connectDB();
  res.json({
    status: 'ok',
    dbConnected: mongoose.connection.readyState === 1,
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Travel Blog API with Gemini 2.5 Flash NLP Tagging Service is running!',
    status: 'ok',
  });
});

// Return JSON errors cleanly (including CORS rejections)
app.use((err, req, res, next) => {
  const status = err.status || (err.message && err.message.startsWith('CORS policy') ? 403 : 500);
  res.status(status).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
