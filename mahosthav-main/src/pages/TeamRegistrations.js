import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Users, Trophy, ArrowLeft, ChevronRight, Calendar, DollarSign, UserPlus } from 'lucide-react';
import Footer from '../components/Footer';

// Team Events Data
const teamEvents = {
  Sports: {
    icon: '⚽',
    color: 'from-blue-500 to-cyan-600',
    bgGradient: 'from-blue-50 to-cyan-50',
    events: [
      {
        id: 1,
        name: 'Cricket Championship',
        slug: 'cricket-championship',
        teamSize: 11,
        fee: 1000,
        date: 'Dec 15-16, 2025',
        description: 'Showcase your cricket skills in this thrilling championship. Form your dream team and compete for glory!',
        image: '🏏',
        rules: ['11 players per team', 'T20 format', 'Professional umpiring', 'Winner takes trophy + cash prize']
      },
      {
        id: 2,
        name: 'Football League',
        slug: 'football-league',
        teamSize: 5,
        fee: 800,
        date: 'Dec 17-18, 2025',
        description: 'Five-a-side football tournament with fast-paced action and intense competition.',
        image: '⚽',
        rules: ['5 players per team', '2 substitutes allowed', '20-minute halves', 'Knockout format']
      },
      {
        id: 3,
        name: 'Volleyball Challenge',
        slug: 'volleyball-challenge',
        teamSize: 6,
        fee: 600,
        date: 'Dec 19, 2025',
        description: 'Spike, set, and serve your way to victory in this exciting volleyball tournament.',
        image: '🏐',
        rules: ['6 players per team', 'Best of 3 sets', 'Rally scoring', 'Indoor court']
      },
      {
        id: 4,
        name: 'Basketball Showdown',
        slug: 'basketball-showdown',
        teamSize: 5,
        fee: 700,
        date: 'Dec 20, 2025',
        description: 'Dribble, shoot, and dunk your way to the championship in this basketball extravaganza.',
        image: '🏀',
        rules: ['5 players per team', '4 quarters of 10 mins', '3-point line', 'Professional referees']
      },
      {
        id: 5,
        name: 'Badminton Doubles',
        slug: 'badminton-doubles',
        teamSize: 2,
        fee: 400,
        date: 'Dec 21, 2025',
        description: 'Partner up for this doubles badminton tournament featuring skilled rallies and strategic play.',
        image: '🏸',
        rules: ['2 players per team', 'Best of 3 games', '21 points per game', 'Knockout rounds']
      },
      {
        id: 6,
        name: 'Table Tennis Doubles',
        slug: 'table-tennis-doubles',
        teamSize: 2,
        fee: 350,
        date: 'Dec 22, 2025',
        description: 'Fast-paced table tennis action with your partner. Quick reflexes and teamwork required!',
        image: '🏓',
        rules: ['2 players per team', 'Best of 5 games', '11 points per game', 'Alternate serving']
      },
      {
        id: 7,
        name: 'Athletics Relay',
        slug: 'athletics-relay',
        teamSize: 4,
        fee: 500,
        date: 'Dec 23, 2025',
        description: 'Sprint to victory in this 4x100m relay race. Speed, coordination, and perfect baton exchanges!',
        image: '🏃',
        rules: ['4 runners per team', '100m per runner', 'Baton exchange zones', 'Track spikes allowed']
      }
    ]
  },
  Culturals: {
    icon: '🎭',
    color: 'from-purple-500 to-pink-600',
    bgGradient: 'from-purple-50 to-pink-50',
    events: [
      {
        id: 8,
        name: 'Group Dance',
        slug: 'group-dance',
        teamSize: 6,
        fee: 500,
        date: 'Dec 15, 2025',
        description: 'Choreograph and perform with your crew. Any dance style welcome - from hip-hop to classical!',
        image: '💃',
        rules: ['6-8 dancers', '5-7 minute performance', 'Any dance style', 'Original choreography preferred']
      },
      {
        id: 9,
        name: 'Group Singing',
        slug: 'group-singing',
        teamSize: 6,
        fee: 400,
        date: 'Dec 16, 2025',
        description: 'Harmonize with your group and create beautiful music together. A cappella or instrumental!',
        image: '🎤',
        rules: ['4-6 singers', '5 minute performance', 'Any genre', 'Backing track allowed']
      },
      {
        id: 10,
        name: 'Battle of Bands',
        slug: 'battle-of-bands',
        teamSize: 6,
        fee: 800,
        date: 'Dec 17-18, 2025',
        description: 'Rock the stage with your band! Original compositions and covers both welcome.',
        image: '🎸',
        rules: ['4-6 members', '15 minute set', 'Own instruments', 'Sound check provided']
      },
      {
        id: 11,
        name: 'Drama & Theatre',
        slug: 'drama-theatre',
        teamSize: 12,
        fee: 900,
        date: 'Dec 19-20, 2025',
        description: 'Bring stories to life on stage! Showcase your acting prowess in this theatrical competition.',
        image: '🎬',
        rules: ['8-12 actors', '20 minute play', 'Any theme', 'Props allowed']
      },
      {
        id: 12,
        name: 'Fashion Show',
        slug: 'fashion-show',
        teamSize: 10,
        fee: 700,
        date: 'Dec 21, 2025',
        description: 'Walk the ramp with style and grace. Theme-based fashion showcase with creative designs.',
        image: '👗',
        rules: ['8-10 models', 'Theme-based', '10 minute show', 'Original designs encouraged']
      }
    ]
  }
};

function TeamRegistrations() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSelectedEvent(null);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedEvent(null);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleRegister = (event) => {
    // Navigate to team registration form with event details
    navigate('/team-registration-form', { state: { event, category: selectedCategory } });
  };

  return (
    <div className="min-h-screen bg-gradient-animated">
      {/* Sticky Navbar */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-lotus-purple-900/95 backdrop-blur-lg shadow-xl' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/admin/dashboard" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-br from-bright-yellow-400 to-lotus-pink-500 p-2 rounded-full group-hover:rotate-12 transition-transform duration-300">
                <Flower2 className="text-white" size={28} />
              </div>
              <span className="text-2xl font-bold text-white">Mahotsav</span>
            </Link>
            
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center space-x-2 px-6 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full transition-all duration-300 border border-white/20 text-white"
            >
              <ArrowLeft size={18} />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Page Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center space-x-3 mb-4">
            <Users className="text-bright-yellow-400" size={48} />
            <h1 className="text-4xl md:text-6xl font-bold text-white">Team Registrations</h1>
          </div>
          <p className="text-purple-200 text-lg md:text-xl">Choose your category and register your team</p>
          <div className="h-1 w-32 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            // Category Selection View
            <motion.div
              key="categories"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            >
              {Object.entries(teamEvents).map(([category, data], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryClick(category)}
                  className="cursor-pointer group"
                >
                  <div className={`relative bg-gradient-to-br ${data.color} p-1 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden`}>
                    {/* Animated background effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0 overflow-hidden">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-white/30 rounded-full"
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                          }}
                          animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.8, 0.3],
                            scale: [1, 1.5, 1]
                          }}
                          transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: i * 0.3
                          }}
                        />
                      ))}
                    </div>

                    <div className={`relative bg-gradient-to-br ${data.bgGradient} rounded-3xl p-12 aspect-square flex flex-col items-center justify-center text-center space-y-6`}>
                      {/* Icon */}
                      <motion.div
                        className="text-8xl mb-4"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {data.icon}
                      </motion.div>

                      {/* Category Name */}
                      <h2 className="text-4xl font-extrabold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                        {category}
                      </h2>

                      {/* Event Count */}
                      <div className="flex items-center space-x-2 text-gray-700">
                        <Trophy size={20} />
                        <span className="font-semibold">{data.events.length} Events</span>
                      </div>

                      {/* Hover Arrow */}
                      <motion.div
                        className="absolute bottom-8 right-8 bg-white rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100"
                        initial={{ x: -20 }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronRight className="text-gray-800" size={24} />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : !selectedEvent ? (
            // Events List View
            <motion.div
              key="events"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              {/* Back Button */}
              <motion.button
                onClick={handleBackToCategories}
                className="mb-8 inline-flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full transition-all duration-300 border border-white/20 text-white"
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={20} />
                <span>Back to Categories</span>
              </motion.button>

              {/* Category Header */}
              <div className="text-center mb-12">
                <div className="text-6xl mb-4">{teamEvents[selectedCategory].icon}</div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{selectedCategory} Events</h2>
                <p className="text-purple-200">Choose an event to view details and register</p>
              </div>

              {/* Events Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamEvents[selectedCategory].events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -10 }}
                    className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 group"
                  >
                    {/* Event Image/Icon */}
                    <div className={`bg-gradient-to-br ${teamEvents[selectedCategory].color} p-8 text-center`}>
                      <motion.div
                        className="text-6xl"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {event.image}
                      </motion.div>
                    </div>

                    {/* Event Details */}
                    <div className="p-6 space-y-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-bright-yellow-400 transition-colors duration-300">
                        {event.name}
                      </h3>

                      <div className="space-y-2 text-purple-200">
                        <div className="flex items-center space-x-2">
                          <Users size={16} />
                          <span className="text-sm">Team Size: {event.teamSize} members</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign size={16} />
                          <span className="text-sm">Fee: ₹{event.fee}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar size={16} />
                          <span className="text-sm">{event.date}</span>
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="flex space-x-3 pt-4">
                        <button
                          onClick={() => handleEventClick(event)}
                          className="flex-1 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-300 font-semibold"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => handleRegister(event)}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 hover:from-bright-yellow-500 hover:to-lotus-pink-600 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          Register
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            // Event Details View
            <motion.div
              key="details"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              {/* Back Button */}
              <motion.button
                onClick={() => setSelectedEvent(null)}
                className="mb-8 inline-flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full transition-all duration-300 border border-white/20 text-white"
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={20} />
                <span>Back to Events</span>
              </motion.button>

              {/* Event Details Card */}
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                {/* Header */}
                <div className={`bg-gradient-to-br ${teamEvents[selectedCategory].color} p-12 text-center`}>
                  <motion.div
                    className="text-8xl mb-4"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {selectedEvent.image}
                  </motion.div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{selectedEvent.name}</h2>
                  <div className="flex items-center justify-center space-x-6 text-white/90">
                    <div className="flex items-center space-x-2">
                      <Users size={20} />
                      <span>{selectedEvent.teamSize} Members</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign size={20} />
                      <span>₹{selectedEvent.fee}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={20} />
                      <span>{selectedEvent.date}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-12 space-y-8">
                  {/* Description */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">About</h3>
                    <p className="text-purple-200 text-lg leading-relaxed">{selectedEvent.description}</p>
                  </div>

                  {/* Rules */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Rules & Guidelines</h3>
                    <ul className="space-y-3">
                      {selectedEvent.rules.map((rule, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3 text-purple-200"
                        >
                          <div className="bg-bright-yellow-400 rounded-full p-1 mt-1">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <span className="text-lg">{rule}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Register Button */}
                  <motion.button
                    onClick={() => handleRegister(selectedEvent)}
                    className="w-full py-4 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 hover:from-bright-yellow-500 hover:to-lotus-pink-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <UserPlus size={24} />
                    <span>Register Your Team</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 360],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <Users size={80 + Math.random() * 40} />
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default TeamRegistrations;
