import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Users, Trophy, Mail, User, Hash, ArrowLeft, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

function TeamRegistrationForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { event, category } = location.state || {};

  const [formData, setFormData] = useState({
    groupName: '',
    teamLeaderName: '',
    teamLeaderEmail: '',
    memberIds: event ? Array(event.teamSize).fill('') : []
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedTeamId, setGeneratedTeamId] = useState('');

  // Redirect if no event data
  React.useEffect(() => {
    if (!event) {
      navigate('/team-registrations');
    }
  }, [event, navigate]);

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
    
    if (!formData.groupName || !formData.teamLeaderName || !formData.teamLeaderEmail) {
      alert('Please fill in all team details');
      return;
    }

    const emptyIds = formData.memberIds.filter(id => !id.trim());
    if (emptyIds.length > 0) {
      alert('Please fill in all member MHIDs');
      return;
    }

    const teamId = generateTeamMHID();
    setGeneratedTeamId(teamId);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    navigate('/team-registrations');
  };

  if (!event) return null;

  return (
    <div className="min-h-screen bg-gradient-animated">
      {/* Sticky Navbar */}
      <motion.nav
        className="sticky top-0 z-50 bg-lotus-purple-900/95 backdrop-blur-lg shadow-xl"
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
              to="/team-registrations"
              className="inline-flex items-center space-x-2 px-6 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full transition-all duration-300 border border-white/20 text-white"
            >
              <ArrowLeft size={18} />
              <span>Back to Events</span>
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
            <Users className="text-bright-yellow-400" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Team Registration</h1>
          </div>
          <p className="text-purple-200 text-lg">{event.name}</p>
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
                    Your Team MHID:
                  </p>
                  <p className="text-3xl font-bold text-bright-yellow-400 text-center tracking-wider">
                    {generatedTeamId}
                  </p>
                </div>
                <p className="text-white text-center text-lg mb-6">
                  Thank you! A unique MHID for your team has been sent to your team leader's email:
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
                      <h3 className="text-xl font-bold text-white">{event.name}</h3>
                      <p className="text-purple-200">Team Size: {event.teamSize} members</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-purple-200 text-sm">Registration Fee</p>
                    <p className="text-3xl font-bold text-bright-yellow-400">₹{event.fee}</p>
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

                {/* Team Members MHIDs */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-xl font-bold text-white flex items-center space-x-2 mt-8">
                    <Hash className="text-bright-yellow-400" size={24} />
                    <span>Team Members MHIDs</span>
                  </h3>
                  <p className="text-gray-100 text-base font-medium">
                    Enter the MHID for each team member ({event.teamSize} members required)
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
                          Member {index + 1} MHID *
                        </label>
                        <input
                          type="text"
                          value={id}
                          onChange={(e) => handleMemberIdChange(index, e.target.value)}
                          placeholder={`MH26${String(index + 1).padStart(6, '0')}`}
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
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default TeamRegistrationForm;
