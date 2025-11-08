const mongoose = require('mongoose');

const teamRegistrationSchema = new mongoose.Schema({
  teamId: {
    type: String,
    required: true,
    unique: true
  },
  groupName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Sports', 'Culturals'],
    required: true
  },
  event: {
    type: String,
    required: true
  },
  teamLeaderName: {
    type: String,
    required: true
  },
  teamLeaderEmail: {
    type: String,
    required: true
  },
  teamLeaderMhId: {
    type: String,
    required: true,
    ref: 'User'
  },
  memberIds: [{
    type: String,
    required: true
  }],
  memberCount: {
    type: Number,
    required: true
  },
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
  }
});

// Index for faster queries
teamRegistrationSchema.index({ teamId: 1 });
teamRegistrationSchema.index({ teamLeaderMhId: 1 });
teamRegistrationSchema.index({ registeredOn: -1 });

module.exports = mongoose.model('TeamRegistration', teamRegistrationSchema);
