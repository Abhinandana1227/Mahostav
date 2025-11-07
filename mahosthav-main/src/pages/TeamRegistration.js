import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Users, Trophy, Mail, User, Hash, ArrowLeft, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

function TeamRegistration() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [category, setCategory] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');
  const [formData, setFormData] = useState({
    groupName: '',
    teamLeaderName: '',
    teamLeaderEmail: '',
    memberIds: []
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedTeamId, setGeneratedTeamId] = useState('');

  // Event configurations
  const eventConfig = {
    Sports: {
      Cricket: { members: 11, price: 1000 },
      Football: { members: 5, price: 800 },
      Volleyball: { members: 6, price: 600 },
      Basketball: { members: 5, price: 700 },
      Badminton: { members: 2, price: 400 },
      'Table Tennis': { members: 2, price: 350 },
      'Athletics Relay': { members: 4, price: 500 }
    },
    Culturals: {
      'Group Dance': { members: 6, price: 500 },
      'Group Singing': { members: 6, price: 400 },
      'Battle of Bands': { members: 6, price: 800 },
      'Drama & Theatre': { members: 12, price: 900 },
      'Fashion Show': { members: 10, price: 700 }
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset form when category or event changes
  React.useEffect(() => {
    if (category && selectedEvent) {
      const memberCount = eventConfig[category][selectedEvent].members;
      setFormData({
        groupName: '',
        teamLeaderName: '',
        teamLeaderEmail: '',
        memberIds: Array(memberCount).fill('')
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, selectedEvent]);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setSelectedEvent('');
    setIsSubmitted(false);
  };

  const handleEventChange = (e) => {
    setSelectedEvent(e.target.value);
    setIsSubmitted(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMemberIdChange = (index, value) => {
    const newMemberIds = [...formData.memberIds];
    newMemberIds[index] = value;
    setFormData({
      ...formData,
      memberIds: newMemberIds
    });
  };

  const generateTeamMHID = () => {
    const prefix = category === 'Sports' ? 'TS' : 'TC';
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `${prefix}-${randomNum}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    if (!formData.groupName || !formData.teamLeaderName || !formData.teamLeaderEmail) {
      alert('Please fill in all team details');
      return;
    }

    const emptyIds = formData.memberIds.filter(id => !id.trim());
    if (emptyIds.length > 0) {
      alert('Please fill in all member MH-IDs');
      return;
    }

    // Generate team MH-ID
    const teamId = generateTeamMHID();
    setGeneratedTeamId(teamId);
    setIsSubmitted(true);

    // Scroll to top to show confirmation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setCategory('');
    setSelectedEvent('');
    setFormData({
      groupName: '',
      teamLeaderName: '',
      teamLeaderEmail: '',
      memberIds: []
    });
    setIsSubmitted(false);
    setGeneratedTeamId('');
  };

  const currentEventConfig = category && selectedEvent ? eventConfig[category][selectedEvent] : null;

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
            <Link to="/home" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-br from-bright-yellow-400 to-lotus-pink-500 p-2 rounded-full group-hover:rotate-12 transition-transform duration-300">
                <Flower2 className="text-white" size={28} />
              </div>
              <span className="text-2xl font-bold text-white">Mahotsav</span>
            </Link>
            
            <div className="flex items-center space-x-2 md:space-x-6">
              <Link
                to="/events"
                className="px-6 py-2 bg-bright-yellow-400 text-purple-900 font-semibold rounded-full hover:bg-bright-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Events
              </Link>
              <Link
                to="/registration"
                className="px-6 py-2 bg-lotus-pink-500 text-white font-semibold rounded-full hover:bg-lotus-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/home"
            className="inline-flex items-center space-x-2 text-white hover:text-bright-yellow-400 transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Page Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center space-x-3 mb-4">
            <Users className="text-bright-yellow-400" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Team Registration</h1>
          </div>
          <p className="text-purple-200 text-lg">Register your team for group events</p>
          <div className="h-1 w-32 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 rounded-2xl shadow-2xl border-2 border-green-300">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircle className="text-white" size={60} />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-4">
                  Registration Successful! 🎉
                </h2>
                <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl mb-4">
                  <p className="text-white text-center text-lg mb-2">
                    Your Team MH-ID:
                  </p>
                  <p className="text-3xl font-bold text-bright-yellow-400 text-center tracking-wider">
                    {generatedTeamId}
                  </p>
                </div>
                <p className="text-white text-center text-lg mb-6">
                  Thank you! A unique MH-ID for your team has been sent to your team leader's email:
                  <br />
                  <span className="font-semibold text-bright-yellow-400">{formData.teamLeaderEmail}</span>
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={resetForm}
                    className="px-8 py-3 bg-white text-green-600 font-bold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Register Another Team
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Registration Form */}
        {!isSubmitted && (
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
              {/* Category Selection */}
              <motion.div
                className="mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-white text-xl font-bold mb-4">
                  Select Category
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Sports', 'Culturals'].map((cat) => (
                    <motion.button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`p-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                        category === cat
                          ? 'bg-gradient-to-br from-bright-yellow-400 to-bright-yellow-500 text-purple-900 shadow-xl'
                          : 'bg-white/10 text-white hover:bg-white/20 border-2 border-white/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {cat === 'Sports' ? '⚽' : '🎭'} {cat}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Event Selection */}
              <AnimatePresence mode="wait">
                {category && (
                  <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <label className="block text-white text-xl font-bold mb-4">
                      Select Event
                    </label>
                    <select
                      value={selectedEvent}
                      onChange={handleEventChange}
                      className="w-full px-6 py-4 bg-white/30 backdrop-blur-lg text-white rounded-2xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 text-lg font-medium"
                    >
                      <option value="" className="bg-purple-900">Choose an event...</option>
                      {Object.keys(eventConfig[category]).map((event) => (
                        <option key={event} value={event} className="bg-purple-900">
                          {event}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Event Details & Form */}
              <AnimatePresence mode="wait">
                {selectedEvent && currentEventConfig && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Event Info Card */}
                    <motion.div
                      className="bg-gradient-to-br from-lotus-purple-600 to-lotus-purple-800 p-6 rounded-2xl mb-8 border-2 border-purple-400/30"
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center space-x-3">
                          <Trophy className="text-bright-yellow-400" size={32} />
                          <div>
                            <h3 className="text-xl font-bold text-white">{selectedEvent}</h3>
                            <p className="text-purple-200">Team Size: {currentEventConfig.members} members</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-purple-200 text-sm">Registration Fee</p>
                          <p className="text-3xl font-bold text-bright-yellow-400">₹{currentEventConfig.price}</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Team Details */}
                      <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                          <Users className="text-bright-yellow-400" size={24} />
                          <span>Team Details</span>
                        </h3>

                        {/* Group Name */}
                        <div>
                          <label className="block text-white mb-2 font-semibold text-lg">
                            Group Name *
                          </label>
                          <input
                            type="text"
                            name="groupName"
                            value={formData.groupName}
                            onChange={handleInputChange}
                            placeholder="Enter your team name"
                            required
                            className="w-full px-6 py-4 bg-white/30 backdrop-blur-lg text-white placeholder-purple-200 rounded-2xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 font-medium"
                          />
                        </div>

                        {/* Team Leader Name */}
                        <div>
                          <label className="block text-white mb-2 font-semibold flex items-center space-x-2 text-lg">
                            <User size={18} />
                            <span>Team Leader Name *</span>
                          </label>
                          <input
                            type="text"
                            name="teamLeaderName"
                            value={formData.teamLeaderName}
                            onChange={handleInputChange}
                            placeholder="Enter team leader's name"
                            required
                            className="w-full px-6 py-4 bg-white/30 backdrop-blur-lg text-white placeholder-purple-200 rounded-2xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 font-medium"
                          />
                        </div>

                        {/* Team Leader Email */}
                        <div>
                          <label className="block text-white mb-2 font-semibold flex items-center space-x-2 text-lg">
                            <Mail size={18} />
                            <span>Team Leader Email *</span>
                          </label>
                          <input
                            type="email"
                            name="teamLeaderEmail"
                            value={formData.teamLeaderEmail}
                            onChange={handleInputChange}
                            placeholder="Enter team leader's email"
                            required
                            className="w-full px-6 py-4 bg-white/30 backdrop-blur-lg text-white placeholder-purple-200 rounded-2xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 font-medium"
                          />
                        </div>
                      </motion.div>

                      {/* Team Members MH-IDs */}
                      <motion.div
                        className="space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h3 className="text-xl font-bold text-white flex items-center space-x-2 mt-8">
                          <Hash className="text-bright-yellow-400" size={24} />
                          <span>Team Members MH-IDs</span>
                        </h3>
                        <p className="text-gray-100 text-base font-medium">
                          Enter the MH-ID for each team member ({currentEventConfig.members} members required)
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {formData.memberIds.map((id, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + index * 0.05 }}
                            >
                              <label className="block text-white mb-2 text-sm font-bold">
                                Member {index + 1} MH-ID *
                              </label>
                              <input
                                type="text"
                                value={id}
                                onChange={(e) => handleMemberIdChange(index, e.target.value)}
                                placeholder={`MH-${String(index + 1).padStart(6, '0')}`}
                                required
                                className="w-full px-4 py-3 bg-white/30 backdrop-blur-lg text-white placeholder-purple-200 rounded-xl border-2 border-white/40 focus:border-bright-yellow-400 focus:outline-none transition-all duration-300 font-medium"
                              />
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      {/* Submit Button */}
                      <motion.div
                        className="pt-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <button
                          type="submit"
                          className="w-full py-5 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-bright-yellow-500/50 transform hover:scale-105 transition-all duration-300"
                        >
                          Register Team
                        </button>
                      </motion.div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Initial State Message */}
              {!category && (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Users className="text-purple-300 mx-auto mb-4" size={64} />
                  <p className="text-purple-200 text-lg">
                    Select a category to begin team registration
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <Flower2 size={60 + Math.random() * 40} />
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default TeamRegistration;
