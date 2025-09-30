const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

// Create Express app
const app = express();

// ============= Middleware =============

// CORS - Enable Cross-Origin Resource Sharing (allow all origins)
app.use(cors());

// Body Parser - Parse JSON and URL-encoded data
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request Logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
app.get('/', (req, res) => {
  res.json({
    message: '🎉 Welcome to CRUD API with MongoDB!',
    status: 'Server is running',
    version: '1.0.0',
    endpoints: {
      users: {
        getAll: 'GET /api/users',
        getById: 'GET /api/users/:id',
        create: 'POST /api/users',
        update: 'PUT /api/users/:id',
        patch: 'PATCH /api/users/:id',
        delete: 'DELETE /api/users/:id',
        softDelete: 'DELETE /api/users/:id/soft',
        stats: 'GET /api/users/stats'
      }
    },
  });
});

// Health Check Route
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: 'connected'
  });
});

// API Routes
app.use('/api/users', userRoutes);

// 404 Handler - Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// IMPORTANT: Export the app
module.exports = app;