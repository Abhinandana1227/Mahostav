const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const TeamRegistration = require('../models/TeamRegistration');
const User = require('../models/User');
const { sendRegistrationConfirmation } = require('../utils/emailService');
const { generateTeamId } = require('../utils/generateMhId');

// Submit individual registration
router.post('/submit', async (req, res) => {
  try {
    const { mhId, gender, events } = req.body;

    // Validate required fields
    if (!mhId || !gender || !events || events.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Find user by MH-ID
    const user = await User.findOne({ mhId });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Invalid MH-ID. User not found.'
      });
    }

    // Calculate fee based on gender and event categories
    const hasSports = events.some(event => {
      const sportsEvents = ['Cricket Championship', 'Football League', 'Basketball Showdown', 
                           'Volleyball Challenge', 'Table Tennis Championship', 'Badminton Tournament'];
      return sportsEvents.includes(event);
    });

    const hasCulturals = events.some(event => {
      const culturalEvents = ['Dance Competition', 'Singing Competition', 'Drama & Theatre', 
                             'Fashion Show', 'Battle of Bands', 'Stand-Up Comedy', 
                             'Art Exhibition', 'Photography Contest'];
      return culturalEvents.includes(event);
    });

    let fee = 0;
    if (gender === 'Female') {
      if (hasSports && hasCulturals) {
        fee = 250;
      } else if (hasSports) {
        fee = 250;
      } else if (hasCulturals) {
        fee = 200;
      }
    } else if (gender === 'Male') {
      if (hasSports && hasCulturals) {
        fee = 300;
      } else if (hasSports) {
        fee = 300;
      } else if (hasCulturals) {
        fee = 250;
      }
    } else if (gender === 'Others') {
      fee = 0;
    }

    // Create registration
    const registration = new Registration({
      mhId: user.mhId,
      name: user.name,
      email: user.email,
      gender: user.gender,
      events,
      fee,
      status: 'pending'
    });

    await registration.save();

    // Send confirmation email
    await sendRegistrationConfirmation(user.email, user.name, events, fee, user.mhId);

    res.status(201).json({
      success: true,
      message: 'Registration submitted successfully! Waiting for admin approval.',
      data: {
        registration: {
          mhId: registration.mhId,
          events: registration.events,
          fee: registration.fee,
          status: registration.status,
          registeredOn: registration.registeredOn
        }
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
});

// Get user's registrations
router.get('/my-registrations/:mhId', async (req, res) => {
  try {
    const { mhId } = req.params;

    const registrations = await Registration.find({ mhId }).sort({ registeredOn: -1 });

    res.json({
      success: true,
      data: { registrations }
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

// Submit team registration
router.post('/team/submit', async (req, res) => {
  try {
    const { category, event, groupName, teamLeaderName, teamLeaderEmail, teamLeaderMhId, memberIds } = req.body;

    // Validate required fields
    if (!category || !event || !groupName || !teamLeaderName || !teamLeaderEmail || !teamLeaderMhId || !memberIds || memberIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Verify team leader exists
    const teamLeader = await User.findOne({ mhId: teamLeaderMhId });
    if (!teamLeader) {
      return res.status(404).json({
        success: false,
        message: 'Invalid team leader MH-ID'
      });
    }

    // Generate unique team ID
    const teamId = await generateTeamId();

    // Calculate fee (example: ₹500 per team)
    const fee = 500;

    // Create team registration
    const teamRegistration = new TeamRegistration({
      teamId,
      groupName,
      category,
      event,
      teamLeaderName,
      teamLeaderEmail,
      teamLeaderMhId,
      memberIds,
      memberCount: memberIds.length,
      fee,
      status: 'pending'
    });

    await teamRegistration.save();

    res.status(201).json({
      success: true,
      message: 'Team registration submitted successfully!',
      data: {
        teamRegistration: {
          teamId: teamRegistration.teamId,
          groupName: teamRegistration.groupName,
          event: teamRegistration.event,
          memberCount: teamRegistration.memberCount,
          fee: teamRegistration.fee,
          status: teamRegistration.status
        }
      }
    });

  } catch (error) {
    console.error('Team registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Team registration failed',
      error: error.message
    });
  }
});

// Get team registrations by leader MH-ID
router.get('/team/my-registrations/:mhId', async (req, res) => {
  try {
    const { mhId } = req.params;

    const teamRegistrations = await TeamRegistration.find({ teamLeaderMhId: mhId }).sort({ registeredOn: -1 });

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

module.exports = router;
