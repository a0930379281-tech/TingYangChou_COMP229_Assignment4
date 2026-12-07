
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API Routes
const apiRoutes = [
  ['contacts', 'contacts'],
  ['projects', 'projects'],
  ['qualifications', 'qualifications'],
  ['users', 'users']
];

for (const [route, file] of apiRoutes) {
  app.use(
    '/api/' + route,
    require('./server/routes/' + file)
  );
}

// Authentication API
app.use('/api/auth', require('./server/routes/auth'));

// Serve React frontend in production
if (process.env.NODE_ENV === 'production') {
  const clientDistPath = path.join(__dirname, 'client', 'dist');

  app.use(express.static(clientDistPath));

  // React Router fallback
  // Exclude API requests
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => {
    res.sendFile(
      path.join(clientDistPath, 'index.html')
    );
  });
}

// API 404 handler
app.use('/api', (req, res) => {
  res.status(404).json({
    message: 'API route not found'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(500).json({
    message: 'Internal server error'
  });
});

// Export app for automated tests
module.exports = app;

// Start server only when executed directly
if (require.main === module) {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error(
      'Set MONGO_URI and JWT_SECRET in environment variables'
    );
    process.exit(1);
  }

  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log('MongoDB connected');

      app.listen(port, '0.0.0.0', () => {
        console.log('App running on port ' + port);
      });
    })
    .catch((error) => {
      console.error(
        'MongoDB connection failed:',
        error.message
      );

      process.exit(1);
    });
}
