const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Database Connection
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✓ MongoDB connected'))
  .catch(err => console.log('⚠ MongoDB connection error:', err.message));
} else {
  console.log('⚠ MONGO_URI not set - running without database');
}

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/requirements', require('./routes/requirements'));
app.use('/api/testcases', require('./routes/testCases'));
app.use('/api/compliance', require('./routes/compliance'));
app.use('/api/integrations', require('./routes/integrations'));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Healthcare Test Generator API is running' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Healthcare Test Generator Backend running on port ${PORT}`);
});
