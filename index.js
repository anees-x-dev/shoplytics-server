require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const morgan  = require('morgan');
const rateLimit = require('express-rate-limit');

const dashboardRoutes  = require('./routes/dashboard');
const ordersRoutes     = require('./routes/orders');
const productsRoutes   = require('./routes/products');
const customersRoutes  = require('./routes/customers');
const analyticsRoutes  = require('./routes/analytics');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Security ──────────────────────────────────────────────────
app.use(helmet());

// ── CORS ──────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  methods: ['GET','POST','PUT','PATCH','DELETE'],
  allowedHeaders: ['Content-Type','Authorization'],
  credentials: true,
}));

// ── Logging ───────────────────────────────────────────────────
app.use(morgan('dev'));

// ── Body parsing ──────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rate limiting ─────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 300,
  message: { error: 'Too many requests. Please slow down.' },
});
app.use('/api', limiter);

// ── Routes ────────────────────────────────────────────────────
app.use('/api/dashboard',  dashboardRoutes);
app.use('/api/orders',     ordersRoutes);
app.use('/api/products',   productsRoutes);
app.use('/api/customers',  customersRoutes);
app.use('/api/analytics',  analyticsRoutes);

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: '🚀 Shoplytics API is running!',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV,
  });
});

// ── 404 ───────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Global error handler ──────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('❌ Error:', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀  Shoplytics Server  →  http://localhost:${PORT}`);
  console.log(`🩺  Health Check      →  http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
