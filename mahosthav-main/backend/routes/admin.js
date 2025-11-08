const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const TeamRegistration = require('../models/TeamRegistration');
const User = require('../models/User');
const { sendPaymentApprovalEmail } = require('../utils/emailService');

// Middleware to verify admin (simple version)
const verifyAdmin = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized'
    });
  }
  // In production, verify JWT token here
  next();
};

// Get all registrations
router.get('/registrations', verifyAdmin, async (req, res) => {
  try {
    const { status, search } = req.query;

    let query = {};
    
    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // Search by MH-ID or name
    if (search) {
      query.$or = [
        { mhId: { $regex: search, $options: 'i' } },
        { name: { $regex: search, $options: 'i' } }
      ];
    }

    const registrations = await Registration.find(query).sort({ registeredOn: -1 });

    // Calculate stats
    const totalRegistrations = await Registration.countDocuments();
    const pendingCount = await Registration.countDocuments({ status: 'pending' });
    const completedCount = await Registration.countDocuments({ status: 'completed' });
    
    const completedRegistrations = await Registration.find({ status: 'completed' });
    const totalRevenue = completedRegistrations.reduce((sum, reg) => sum + reg.fee, 0);

    res.json({
      success: true,
      data: {
        registrations,
        stats: {
          totalRegistrations,
          pendingCount,
          completedCount,
          totalRevenue
        }
      }
    });

  } catch (error) {
    console.error('Fetch registrations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registrations',
      error: error.message
    });
  }
});

// Mark registration as paid/completed
router.put('/registrations/:id/mark-paid', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Update status to completed
    registration.status = 'completed';
    registration.paidOn = new Date();
    await registration.save();

    // Send approval email to user
    await sendPaymentApprovalEmail(
      registration.email,
      registration.name,
      registration.events,
      registration.fee,
      registration.mhId
    );

    res.json({
      success: true,
      message: 'Registration marked as paid and email sent to user',
      data: { registration }
    });

  } catch (error) {
    console.error('Mark as paid error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark as paid',
      error: error.message
    });
  }
});

// Get all team registrations
router.get('/team-registrations', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const teamRegistrations = await TeamRegistration.find(query).sort({ registeredOn: -1 });

    res.json({
      success: true,
      data: { teamRegistrations }
    });

  } catch (error) {
    console.error('Fetch team registrations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team registrations',
      error: error.message
    });
  }
});

// Mark team registration as paid
router.put('/team-registrations/:id/mark-paid', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const teamRegistration = await TeamRegistration.findById(id);
    if (!teamRegistration) {
      return res.status(404).json({
        success: false,
        message: 'Team registration not found'
      });
    }

    teamRegistration.status = 'completed';
    teamRegistration.paidOn = new Date();
    await teamRegistration.save();

    res.json({
      success: true,
      message: 'Team registration marked as paid',
      data: { teamRegistration }
    });

  } catch (error) {
    console.error('Mark team as paid error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark team as paid',
      error: error.message
    });
  }
});

// Get dashboard stats
router.get('/stats', verifyAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isAdmin: false });
    const totalRegistrations = await Registration.countDocuments();
    const pendingRegistrations = await Registration.countDocuments({ status: 'pending' });
    const completedRegistrations = await Registration.countDocuments({ status: 'completed' });
    
    const completedRegs = await Registration.find({ status: 'completed' });
    const totalRevenue = completedRegs.reduce((sum, reg) => sum + reg.fee, 0);

    const totalTeams = await TeamRegistration.countDocuments();
    const pendingTeams = await TeamRegistration.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalRegistrations,
          pendingRegistrations,
          completedRegistrations,
          totalRevenue,
          totalTeams,
          pendingTeams
        }
      }
    });

  } catch (error) {
    console.error('Fetch stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats',
      error: error.message
    });
  }
});

// Search users by MH-ID
router.get('/search-users', verifyAdmin, async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.json({
        success: true,
        data: { users: [] }
      });
    }

    const users = await User.find({
      $or: [
        { mhId: { $regex: query, $options: 'i' } },
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } }
      ]
    }).select('-password').limit(10);

    res.json({
      success: true,
      data: { users }
    });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search users',
      error: error.message
    });
  }
});

module.exports = router;
