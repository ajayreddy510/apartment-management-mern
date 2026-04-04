const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import all models to ensure they're registered
const User = require('./models/User');
const Apartment = require('./models/Apartment');
const Resident = require('./models/Resident');
const MaintenanceRequest = require('./models/MaintenanceRequest');
const Payment = require('./models/Payment');
const Notice = require('./models/Notice');
const LoginHistory = require('./models/LoginHistory');

const authRoutes = require('./routes/authRoutes');
const apartmentRoutes = require('./routes/apartmentRoutes');
const maintenanceRoutes = require('./routes/maintenanceRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const noticeRoutes = require('./routes/noticeRoutes');
const residentRoutes = require('./routes/residentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL;

// Middleware
const corsOptions = CLIENT_URL
  ? { origin: CLIENT_URL, credentials: true }
  : { origin: true, credentials: true };

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/apartments', apartmentRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/residents', residentRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Comprehensive connection status endpoint
app.get('/api/status', async (req, res) => {
  try {
    const mongooseState = mongoose.connection.readyState;
    const mongoConnected = mongooseState === 1; // 1 = connected

    const stats = {
      server: {
        status: 'running',
        port: PORT,
        timestamp: new Date().toISOString()
      },
      database: {
        status: mongoConnected ? 'connected' : 'disconnected',
        name: mongoose.connection.name,
        host: mongoose.connection.host,
        readyState: mongooseState
      },
      api: {
        endpoints: [
          '/api/auth (login, register, logout, profile)',
          '/api/apartments',
          '/api/maintenance',
          '/api/payments',
          '/api/notices'
        ]
      }
    };

    if (!mongoConnected) {
      stats.database.error = 'MongoDB is not connected';
      return res.status(503).json(stats);
    }

    res.json(stats);
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Connection check failed',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`MongoDB URI: ${process.env.MONGODB_URI}`);
  console.log('Press Ctrl+C to stop the server');
});
