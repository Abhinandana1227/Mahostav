const User = require('../models/User');

// Generate unique MH-ID
const generateMhId = async () => {
  const year = 2026;
  let isUnique = false;
  let mhId = '';

  while (!isUnique) {
    // Generate random 4-digit number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    mhId = `MH-${year}-${randomNum}`;

    // Check if MH-ID already exists
    const existingUser = await User.findOne({ mhId });
    if (!existingUser) {
      isUnique = true;
    }
  }

  return mhId;
};

// Generate unique Team ID
const generateTeamId = async () => {
  const TeamRegistration = require('../models/TeamRegistration');
  let isUnique = false;
  let teamId = '';

  while (!isUnique) {
    // Generate random 6-digit number
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    teamId = `TS-${randomNum}`;

    // Check if Team ID already exists
    const existingTeam = await TeamRegistration.findOne({ teamId });
    if (!existingTeam) {
      isUnique = true;
    }
  }

  return teamId;
};

module.exports = {
  generateMhId,
  generateTeamId
};
