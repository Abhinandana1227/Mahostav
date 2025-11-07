// Centralized event data with detailed information
export const eventsDetailedData = {
  'cricket-championship': {
    id: 1,
    title: 'Cricket Championship',
    shortDesc: '11-a-side cricket tournament with knockout format',
    fullDesc: 'Join us for an electrifying cricket championship featuring teams from across the nation.',
    icon: '🏏',
    gradient: 'from-green-400 to-emerald-600',
    category: 'Sports',
    rules: [
      'Standard ICC rules apply',
      '20 overs per side',
      'Knockout format tournament',
      'Maximum 15 players per team'
    ],
    prizes: {
      first: '₹50,000',
      second: '₹25,000',
      third: '₹10,000',
      additional: ['Best Batsman: ₹5,000', 'Best Bowler: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 15, 2025',
      eventDates: 'January 10-15, 2026',
      venue: 'Main Sports Ground, Campus',
      timing: '9:00 AM - 6:00 PM'
    },
    contact: {
      email: 'cricket@mahotsav.com',
      phone: '+91 98765 43210',
      coordinator: 'Rahul Sharma'
    }
  },
  'football-league': {
    id: 2,
    title: 'Football League',
    shortDesc: '7-a-side football tournament across multiple days',
    fullDesc: 'Experience the beautiful game at Mahotsav!',
    icon: '⚽',
    gradient: 'from-blue-400 to-indigo-600',
    category: 'Sports',
    rules: [
      'FIFA standard rules',
      '7 players per side',
      '30-minute halves',
      'Maximum 12 players per squad'
    ],
    prizes: {
      first: '₹40,000',
      second: '₹20,000',
      third: '₹8,000',
      additional: ['Golden Boot: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 20, 2025',
      eventDates: 'January 12-18, 2026',
      venue: 'Football Turf, Sports Complex',
      timing: '8:00 AM - 7:00 PM'
    },
    contact: {
      email: 'football@mahotsav.com',
      phone: '+91 98765 43211',
      coordinator: 'Arjun Patel'
    }
  },
  'basketball-showdown': {
    id: 3,
    title: 'Basketball Showdown',
    shortDesc: '5-a-side basketball tournament with thrilling matches',
    fullDesc: 'Showcase your basketball skills in this high-energy tournament.',
    icon: '🏀',
    gradient: 'from-orange-400 to-red-600',
    category: 'Sports',
    rules: [
      'NBA standard rules',
      '5 players per team',
      '4 quarters of 10 minutes each',
      'Maximum 10 players per squad'
    ],
    prizes: {
      first: '₹30,000',
      second: '₹15,000',
      third: '₹7,000',
      additional: ['MVP Award: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 18, 2025',
      eventDates: 'January 14-17, 2026',
      venue: 'Indoor Basketball Court',
      timing: '10:00 AM - 8:00 PM'
    },
    contact: {
      email: 'basketball@mahotsav.com',
      phone: '+91 98765 43212',
      coordinator: 'Priya Singh'
    }
  },
  'volleyball-challenge': {
    id: 4,
    title: 'Volleyball Challenge',
    shortDesc: '6-a-side volleyball tournament with beach rules',
    fullDesc: 'Spike your way to victory in this exciting volleyball tournament.',
    icon: '🏐',
    gradient: 'from-yellow-400 to-orange-600',
    category: 'Sports',
    rules: [
      'FIVB standard rules',
      '6 players per team',
      'Best of 5 sets',
      'Rally point system'
    ],
    prizes: {
      first: '₹25,000',
      second: '₹12,000',
      third: '₹6,000',
      additional: ['Best Spiker: ₹3,000']
    },
    schedule: {
      registrationDeadline: 'December 22, 2025',
      eventDates: 'January 16-19, 2026',
      venue: 'Volleyball Court, Sports Arena',
      timing: '9:00 AM - 6:00 PM'
    },
    contact: {
      email: 'volleyball@mahotsav.com',
      phone: '+91 98765 43213',
      coordinator: 'Sneha Reddy'
    }
  },
  'dance-competition': {
    id: 5,
    title: 'Dance Competition',
    shortDesc: 'Solo and group dance performances across all styles',
    fullDesc: 'Express yourself through dance! All dance forms welcome.',
    icon: '💃',
    gradient: 'from-pink-400 to-rose-600',
    category: 'Cultural',
    rules: [
      'Solo and group categories',
      'Maximum 8 members per group',
      'Performance duration: 5-7 minutes',
      'All dance forms allowed'
    ],
    prizes: {
      first: '₹35,000',
      second: '₹18,000',
      third: '₹8,000',
      additional: ['Best Choreography: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 25, 2025',
      eventDates: 'January 20-21, 2026',
      venue: 'Main Auditorium',
      timing: '5:00 PM - 10:00 PM'
    },
    contact: {
      email: 'dance@mahotsav.com',
      phone: '+91 98765 43214',
      coordinator: 'Ananya Kapoor'
    }
  },
  'drama-theatre': {
    id: 6,
    title: 'Drama & Theatre',
    shortDesc: 'Theatrical performances and street plays',
    fullDesc: 'Bring stories to life on stage!',
    icon: '🎭',
    gradient: 'from-purple-400 to-indigo-600',
    category: 'Cultural',
    rules: [
      'Maximum 12 members per team',
      'Performance duration: 15-20 minutes',
      'Original or adapted scripts allowed',
      'Props and sets allowed'
    ],
    prizes: {
      first: '₹40,000',
      second: '₹20,000',
      third: '₹10,000',
      additional: ['Best Actor: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 28, 2025',
      eventDates: 'January 22-23, 2026',
      venue: 'Open Air Theatre',
      timing: '6:00 PM - 10:00 PM'
    },
    contact: {
      email: 'drama@mahotsav.com',
      phone: '+91 98765 43215',
      coordinator: 'Vikram Malhotra'
    }
  },
  'singing-competition': {
    id: 7,
    title: 'Singing Competition',
    shortDesc: 'Solo vocal performances in classical and contemporary',
    fullDesc: 'Let your voice be heard!',
    icon: '🎤',
    gradient: 'from-cyan-400 to-blue-600',
    category: 'Cultural',
    rules: [
      'Solo performances only',
      'Duration: 4-6 minutes',
      'Backing track allowed (no vocals)',
      'All genres welcome'
    ],
    prizes: {
      first: '₹30,000',
      second: '₹15,000',
      third: '₹7,000',
      additional: ['Best Classical: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 30, 2025',
      eventDates: 'January 24-25, 2026',
      venue: 'Music Hall, Cultural Center',
      timing: '4:00 PM - 9:00 PM'
    },
    contact: {
      email: 'singing@mahotsav.com',
      phone: '+91 98765 43216',
      coordinator: 'Shreya Ghoshal'
    }
  },
  'fashion-show': {
    id: 8,
    title: 'Fashion Show',
    shortDesc: 'Runway fashion and designer collections showcase',
    fullDesc: 'Walk the ramp in style!',
    icon: '👗',
    gradient: 'from-fuchsia-400 to-pink-600',
    category: 'Cultural',
    rules: [
      'Maximum 10 models per team',
      'Theme-based presentation',
      'Duration: 8-10 minutes',
      'Minimum 3 outfit changes'
    ],
    prizes: {
      first: '₹35,000',
      second: '₹18,000',
      third: '₹8,000',
      additional: ['Best Designer: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'January 2, 2026',
      eventDates: 'January 26-27, 2026',
      venue: 'Grand Auditorium',
      timing: '7:00 PM - 11:00 PM'
    },
    contact: {
      email: 'fashion@mahotsav.com',
      phone: '+91 98765 43217',
      coordinator: 'Riya Mehta'
    }
  },
  'badminton-tournament': {
    id: 9,
    title: 'Badminton Tournament',
    shortDesc: 'Singles and doubles badminton championship',
    fullDesc: 'Smash your way to victory in this exciting badminton tournament!',
    icon: '🏸',
    gradient: 'from-teal-400 to-cyan-600',
    category: 'Sports',
    rules: [
      'Singles and doubles categories',
      'Best of 3 games format',
      '21 points per game',
      'BWF standard rules apply'
    ],
    prizes: {
      first: '₹28,000',
      second: '₹14,000',
      third: '₹6,000',
      additional: ['Best Player: ₹4,000']
    },
    schedule: {
      registrationDeadline: 'December 23, 2025',
      eventDates: 'January 18-20, 2026',
      venue: 'Indoor Badminton Courts',
      timing: '8:00 AM - 7:00 PM'
    },
    contact: {
      email: 'badminton@mahotsav.com',
      phone: '+91 98765 43218',
      coordinator: 'Saina Verma'
    }
  },
  'table-tennis': {
    id: 10,
    title: 'Table Tennis Championship',
    shortDesc: 'Fast-paced table tennis singles and doubles',
    fullDesc: 'Experience the thrill of table tennis at its finest!',
    icon: '🏓',
    gradient: 'from-red-400 to-pink-600',
    category: 'Sports',
    rules: [
      'Singles and doubles events',
      'Best of 5 games',
      '11 points per game',
      'ITTF rules apply'
    ],
    prizes: {
      first: '₹22,000',
      second: '₹11,000',
      third: '₹5,000',
      additional: ['Fastest Serve: ₹3,000']
    },
    schedule: {
      registrationDeadline: 'December 26, 2025',
      eventDates: 'January 21-23, 2026',
      venue: 'Table Tennis Hall',
      timing: '9:00 AM - 6:00 PM'
    },
    contact: {
      email: 'tabletennis@mahotsav.com',
      phone: '+91 98765 43219',
      coordinator: 'Manika Batra'
    }
  },
  'athletics-track': {
    id: 11,
    title: 'Athletics & Track Events',
    shortDesc: '100m, 200m, 400m sprints and relay races',
    fullDesc: 'Run for glory in various track and field events!',
    icon: '🏃',
    gradient: 'from-amber-400 to-orange-600',
    category: 'Sports',
    rules: [
      'Individual and relay events',
      'IAAF standard rules',
      'Spikes allowed',
      'Qualifying rounds for finals'
    ],
    prizes: {
      first: '₹35,000',
      second: '₹18,000',
      third: '₹8,000',
      additional: ['Fastest Runner: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'December 28, 2025',
      eventDates: 'January 24-26, 2026',
      venue: 'Athletic Track, Sports Complex',
      timing: '7:00 AM - 5:00 PM'
    },
    contact: {
      email: 'athletics@mahotsav.com',
      phone: '+91 98765 43220',
      coordinator: 'Neeraj Chopra'
    }
  },
  'chess-championship': {
    id: 12,
    title: 'Chess Championship',
    shortDesc: 'Strategic chess tournament for all skill levels',
    fullDesc: 'Test your strategic thinking in this intense chess competition!',
    icon: '♟️',
    gradient: 'from-gray-400 to-slate-600',
    category: 'Sports',
    rules: [
      'FIDE standard rules',
      'Time control: 15+10',
      'Swiss system tournament',
      'Minimum 7 rounds'
    ],
    prizes: {
      first: '₹20,000',
      second: '₹10,000',
      third: '₹5,000',
      additional: ['Best Female Player: ₹3,000']
    },
    schedule: {
      registrationDeadline: 'December 30, 2025',
      eventDates: 'January 27-29, 2026',
      venue: 'Chess Hall, Academic Block',
      timing: '10:00 AM - 8:00 PM'
    },
    contact: {
      email: 'chess@mahotsav.com',
      phone: '+91 98765 43221',
      coordinator: 'Viswanathan Anand'
    }
  },
  'band-competition': {
    id: 13,
    title: 'Battle of Bands',
    shortDesc: 'Live band performances across all genres',
    fullDesc: 'Rock the stage with your band and win amazing prizes!',
    icon: '🎸',
    gradient: 'from-violet-400 to-purple-600',
    category: 'Cultural',
    rules: [
      'Maximum 6 members per band',
      'Performance duration: 15-20 minutes',
      'Original and cover songs allowed',
      'All genres welcome'
    ],
    prizes: {
      first: '₹45,000',
      second: '₹22,000',
      third: '₹10,000',
      additional: ['Best Guitarist: ₹5,000', 'Best Vocalist: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'January 3, 2026',
      eventDates: 'January 28-29, 2026',
      venue: 'Open Air Amphitheatre',
      timing: '6:00 PM - 11:00 PM'
    },
    contact: {
      email: 'bands@mahotsav.com',
      phone: '+91 98765 43222',
      coordinator: 'Farhan Akhtar'
    }
  },
  'stand-up-comedy': {
    id: 14,
    title: 'Stand-Up Comedy',
    shortDesc: 'Solo comedy performances and open mic',
    fullDesc: 'Make the audience laugh with your wit and humor!',
    icon: '😂',
    gradient: 'from-yellow-400 to-amber-600',
    category: 'Cultural',
    rules: [
      'Solo performances only',
      'Duration: 5-8 minutes',
      'Original content preferred',
      'Clean comedy encouraged'
    ],
    prizes: {
      first: '₹25,000',
      second: '₹12,000',
      third: '₹6,000',
      additional: ['Audience Favorite: ₹4,000']
    },
    schedule: {
      registrationDeadline: 'January 5, 2026',
      eventDates: 'January 30-31, 2026',
      venue: 'Comedy Club, Student Center',
      timing: '7:00 PM - 10:00 PM'
    },
    contact: {
      email: 'comedy@mahotsav.com',
      phone: '+91 98765 43223',
      coordinator: 'Zakir Khan'
    }
  },
  'art-exhibition': {
    id: 15,
    title: 'Art Exhibition',
    shortDesc: 'Painting, sculpture, and digital art showcase',
    fullDesc: 'Display your artistic talents in this grand exhibition!',
    icon: '🎨',
    gradient: 'from-rose-400 to-red-600',
    category: 'Cultural',
    rules: [
      'All art forms welcome',
      'Maximum 3 entries per artist',
      'Original artwork only',
      'Theme: "Harmony in Diversity"'
    ],
    prizes: {
      first: '₹30,000',
      second: '₹15,000',
      third: '₹7,000',
      additional: ['People\'s Choice: ₹5,000']
    },
    schedule: {
      registrationDeadline: 'January 7, 2026',
      eventDates: 'February 1-3, 2026',
      venue: 'Art Gallery, Cultural Center',
      timing: '10:00 AM - 8:00 PM'
    },
    contact: {
      email: 'art@mahotsav.com',
      phone: '+91 98765 43224',
      coordinator: 'M.F. Husain'
    }
  },
  'photography-contest': {
    id: 16,
    title: 'Photography Contest',
    shortDesc: 'Capture moments through your lens',
    fullDesc: 'Showcase your photography skills and win exciting prizes!',
    icon: '📷',
    gradient: 'from-indigo-400 to-blue-600',
    category: 'Cultural',
    rules: [
      'Maximum 5 entries per participant',
      'Digital and film photography allowed',
      'Theme-based categories',
      'No heavy editing allowed'
    ],
    prizes: {
      first: '₹28,000',
      second: '₹14,000',
      third: '₹6,000',
      additional: ['Best Portrait: ₹4,000']
    },
    schedule: {
      registrationDeadline: 'January 8, 2026',
      eventDates: 'February 2-4, 2026',
      venue: 'Exhibition Hall',
      timing: '11:00 AM - 7:00 PM'
    },
    contact: {
      email: 'photography@mahotsav.com',
      phone: '+91 98765 43225',
      coordinator: 'Raghu Rai'
    }
  }
  ,
  'kabaddi-tournament': {
    id: 17,
    title: 'Kabaddi Tournament',
    shortDesc: 'Traditional kabaddi with team strategy and strength',
    fullDesc: 'A classic kabaddi tournament bringing agility and teamwork to the field.',
    icon: '🤼',
    gradient: 'from-red-400 to-yellow-600',
    category: 'Sports',
    rules: [
      'Standard kabaddi rules',
      '7 players per side',
      'Timed raids and revival rules',
      'Knockout & league format'
    ],
    prizes: { first: '₹30,000', second: '₹15,000', third: '₹7,000' },
    schedule: { registrationDeadline: 'January 5, 2026', eventDates: 'February 5-7, 2026', venue: 'Main Sports Ground', timing: '9:00 AM - 6:00 PM' },
    contact: { email: 'kabaddi@mahotsav.com', phone: '+91 98765 43226', coordinator: 'Pawan Kumar' }
  },
  'yoga-challenge': {
    id: 18,
    title: 'Yoga & Wellness Challenge',
    shortDesc: 'Individual and group yoga sessions focusing on wellness',
    fullDesc: 'A calm, focused event celebrating yoga, health, and mindfulness.',
    icon: '🧘',
    gradient: 'from-green-400 to-teal-600',
    category: 'Sports',
    rules: ['Solo & team events', 'Timed asana sequences', 'Beginner and advanced categories'],
    prizes: { first: '₹15,000', second: '₹8,000', third: '₹4,000' },
    schedule: { registrationDeadline: 'January 10, 2026', eventDates: 'February 8, 2026', venue: 'Wellness Lawn', timing: '6:00 AM - 9:00 AM' },
    contact: { email: 'yoga@mahotsav.com', phone: '+91 98765 43227', coordinator: 'Ritika Desai' }
  },
  'classical-vocal': {
    id: 19,
    title: 'Classical Vocal Recital',
    shortDesc: 'Classical and semi-classical vocal performances',
    fullDesc: 'A showcase for classical vocalists across traditions to perform and be judged.',
    icon: '🎼',
    gradient: 'from-indigo-400 to-purple-600',
    category: 'Cultural',
    rules: ['Solo performances', 'Duration 6-8 minutes', 'Accompaniment allowed'],
    prizes: { first: '₹25,000', second: '₹12,000', third: '₹6,000' },
    schedule: { registrationDeadline: 'January 12, 2026', eventDates: 'February 10-11, 2026', venue: 'Music Hall', timing: '5:00 PM - 10:00 PM' },
    contact: { email: 'classical@mahotsav.com', phone: '+91 98765 43228', coordinator: 'Pandit Ravi' }
  },
  'street-dance-battle': {
    id: 20,
    title: 'Street Dance Battle',
    shortDesc: 'High-energy street dance battles and crews',
    fullDesc: 'Bring your crew and battle it out in street styles—popping, locking, breaking and more.',
    icon: '🕺',
    gradient: 'from-pink-400 to-fuchsia-600',
    category: 'Cultural',
    rules: ['Crew battles allowed', '3 vs 3 format', 'Rounds of freestyle battles'],
    prizes: { first: '₹28,000', second: '₹14,000', third: '₹6,000' },
    schedule: { registrationDeadline: 'January 15, 2026', eventDates: 'February 12-13, 2026', venue: 'Open Plaza', timing: '6:00 PM - 11:00 PM' },
    contact: { email: 'streetdance@mahotsav.com', phone: '+91 98765 43229', coordinator: 'Rohan Kapoor' }
  },
  'ultimate-frisbee': {
    id: 21,
    title: 'Ultimate Frisbee',
    shortDesc: 'Fast paced non-contact team frisbee sport',
    fullDesc: 'Teams compete in strategic, fast-moving ultimate frisbee matches.',
    icon: '🥏',
    gradient: 'from-cyan-400 to-blue-600',
    category: 'Sports',
    rules: ['7 players per side', 'Non-contact rules', 'Timed halves'],
    prizes: { first: '₹20,000', second: '₹10,000', third: '₹5,000' },
    schedule: { registrationDeadline: 'January 18, 2026', eventDates: 'February 15-16, 2026', venue: 'Sports Field', timing: '8:00 AM - 6:00 PM' },
    contact: { email: 'frisbee@mahotsav.com', phone: '+91 98765 43230', coordinator: 'Maya Rao' }
  }
};

// Helper function to convert title to slug
export const titleToSlug = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};
