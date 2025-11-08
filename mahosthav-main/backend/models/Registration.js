const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  mhId: {
    type: String,
    required: true,
    ref: 'User'
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Others'],
    required: true
  },
  events: [{
    type: String,
    required: true
  }],
  fee: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'rejected'],
    default: 'pending'
  },
  registeredOn: {
    type: Date,
    default: Date.now
  },
  paidOn: {
    type: Date
  },
  paymentMethod: {
    type: String
  },
  transactionId: {
    type: String
  },
  adminNotes: {
    type: String
  }
});

// Index for faster queries
registrationSchema.index({ mhId: 1, status: 1 });
registrationSchema.index({ registeredOn: -1 });

module.exports = mongoose.model('Registration', registrationSchema);
