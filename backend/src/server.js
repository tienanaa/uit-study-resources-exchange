const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');
const { isSupabaseConfigured } = require('./config/supabase');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

app.get('/', (_req, res) => {
  res.json({
    name: 'Studex UIT API',
    version: '1.0.0',
    health: '/api/v1/health',
  });
});

app.use('/api/v1', apiRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'NOT_FOUND', message: 'Endpoint không tồn tại.' });
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error('[Studex API Error]', err);
  res.status(500).json({
    error: 'INTERNAL_SERVER_ERROR',
    message: 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Studex UIT Backend running on http://localhost:${PORT}`);
    if (!isSupabaseConfigured) {
      console.warn(
        '[Warning] SUPABASE_URL / SUPABASE_KEY chưa được cấu hình hợp lệ trong backend/.env.'
      );
    }
  });
}

module.exports = app;
