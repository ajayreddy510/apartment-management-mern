const mongoose = require('mongoose');

const loginHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  email: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['Admin', 'Manager', 'Resident'],
    required: true
  },
  ipAddress: String,
  userAgent: String,
  status: {
    type: String,
    enum: ['success', 'failed'],
    default: 'success'
  },
  failureReason: String,
  loginTime: {
    type: Date,
    default: Date.now
  },
  logoutTime: Date,
  sessionDuration: Number // in seconds
});

module.exports = mongoose.model('LoginHistory', loginHistorySchema);
