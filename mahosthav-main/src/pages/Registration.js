import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, CreditCard, Users, CheckCircle, ArrowLeft, IndianRupee, Sparkles } from 'lucide-react';
import Footer from '../components/Footer';

const eventsList = [
  { id: 1, name: 'Cricket Championship', category: 'sports' },
  { id: 2, name: 'Football League', category: 'sports' },
  { id: 3, name: 'Basketball Showdown', category: 'sports' },
  { id: 4, name: 'Volleyball Challenge', category: 'sports' },
  { id: 9, name: 'Badminton Tournament', category: 'sports' },
  { id: 10, name: 'Table Tennis Championship', category: 'sports' },
  { id: 11, name: 'Athletics & Track Events', category: 'sports' },
  { id: 12, name: 'Chess Championship', category: 'sports' },
  { id: 5, name: 'Dance Competition', category: 'cultural' },
  { id: 6, name: 'Drama & Theatre', category: 'cultural' },
  { id: 7, name: 'Singing Competition', category: 'cultural' },
  { id: 8, name: 'Fashion Show', category: 'cultural' },
  { id: 13, name: 'Battle of Bands', category: 'cultural' },
  { id: 14, name: 'Stand-Up Comedy', category: 'cultural' },
  { id: 15, name: 'Art Exhibition', category: 'cultural' },
  { id: 16, name: 'Photography Contest', category: 'cultural' }
];

function Registration() {
  const [formData, setFormData] = useState({
    mhId: '',
    gender: 'Female'
  });
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEventToggle = (eventId) => {
    setSelectedEvents((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  const calculateFee = () => {
    // Check if any selected events are sports or culturals
    const hasSports = selectedEvents.some(id => {
      const event = eventsList.find(e => e.id === id);
      return event && event.category === 'sports';
    });
    
    const hasCulturals = selectedEvents.some(id => {
      const event = eventsList.find(e => e.id === id);
      return event && event.category === 'cultural';
    });

    // Fixed pricing based on gender and categories
    if (formData.gender === 'Female') {
      if (hasSports && hasCulturals) {
        return 250; // Both sports and culturals
      } else if (hasSports) {
        return 250; // Sports only
      } else if (hasCulturals) {
        return 200; // Culturals only
      }
    } else if (formData.gender === 'Male') {
      if (hasSports && hasCulturals) {
        return 300; // Both sports and culturals (higher of the two)
      } else if (hasSports) {
        return 300; // Sports only
      } else if (hasCulturals) {
        return 250; // Culturals only
      }
    } else if (formData.gender === 'Others') {
      return 0; // Free for Others
    }
    
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedEvents.length === 0) {
      alert('Please select at least one event');
      return;
    }
    setSubmitted(true);
  };

  const handleNewRegistration = () => {
    setFormData({ mhId: '', gender: 'Female' });
    setSelectedEvents([]);
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-animated text-white py-12 px-4">
        <div className="container mx-auto">
          <Link
            to="/home"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 transition-colors group"
          >
            <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
            <span>Back to Home</span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mb-4 animate-float">
              <Flower2 size={32} />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-2 text-shadow-lg">
              Event Registration
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Register for your favorite events at Mahotsav 2026
            </p>
          </motion.div>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 border-2 border-purple-100">
                {/* Personal Info */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-lotus-purple-800 mb-6 flex items-center">
                    <CreditCard className="mr-3" size={28} />
                    Personal Information
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mahotsav ID (MHID)
                      </label>
                      <input
                        name="mhId"
                        value={formData.mhId}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g., MH26000001"
                        className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Users className="inline mr-2" size={16} />
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 font-medium"
                        required
                      >
                        <option value="Female" className="text-gray-800 bg-white">Female</option>
                        <option value="Male" className="text-gray-800 bg-white">Male</option>
                        <option value="Others" className="text-gray-800 bg-white">Others</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Event Selection */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-lotus-purple-800 mb-6 flex items-center">
                    <Sparkles className="mr-3" size={28} />
                    Select Events
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {eventsList.map((event) => (
                      <motion.label
                        key={event.id}
                        className={`relative flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          selectedEvents.includes(event.id)
                            ? 'border-lotus-purple-500 bg-lotus-purple-50 shadow-lg scale-[1.02]'
                            : 'border-purple-200 hover:border-purple-300 hover:bg-purple-50'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedEvents.includes(event.id)}
                          onChange={() => handleEventToggle(event.id)}
                          className="mt-1 h-5 w-5 text-lotus-purple-600 rounded focus:ring-lotus-purple-500 cursor-pointer"
                        />
                        <div className="ml-3 flex-1">
                          <span className="block font-semibold text-gray-800">{event.name}</span>
                          <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${
                            event.category === 'sports'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-pink-100 text-pink-700'
                          }`}>
                            {event.category}
                          </span>
                        </div>
                        {selectedEvents.includes(event.id) && (
                          <CheckCircle className="text-lotus-purple-600 flex-shrink-0" size={24} />
                        )}
                      </motion.label>
                    ))}
                  </div>

                  {selectedEvents.length === 0 && (
                    <p className="mt-4 text-sm text-gray-500 italic">
                      Please select at least one event to continue
                    </p>
                  )}
                </div>

                {/* Fee Summary */}
                <div className="mb-8 p-6 bg-gradient-to-r from-lotus-purple-50 to-lotus-pink-50 rounded-xl border-2 border-lotus-purple-200">
                  <h3 className="text-xl font-bold text-lotus-purple-800 mb-4 flex items-center">
                    <IndianRupee className="mr-2" size={24} />
                    Fee Summary
                  </h3>
                  
                  <div className="space-y-3 text-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Selected Events:</span>
                      <span className="font-semibold text-lotus-purple-700">{selectedEvents.length} event(s)</span>
                    </div>
                    
                    <div className="h-px bg-lotus-purple-300 my-3"></div>
                    
                    <div className="flex justify-between items-center text-xl font-bold text-lotus-purple-900">
                      <span>Total Fee:</span>
                      <span className="flex items-center">
                        ₹{calculateFee()}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg">
                    <p className="text-sm font-bold text-green-800 mb-2">
                      🎉 <strong>Unlimited Events Access!</strong>
                    </p>
                    <div className="text-xs text-green-700 space-y-1">
                      <p><strong>Female:</strong> Culturals ₹200 | Sports ₹250 | Both ₹250</p>
                      <p><strong>Male:</strong> Culturals ₹250 | Sports ₹300 | Both ₹300</p>
                      <p><strong>Others:</strong> FREE - All events included! 🎊</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-600 text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <CheckCircle className="mr-2" size={24} />
                    Complete Registration
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-lotus-pink-600 to-lotus-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center border-2 border-green-200">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6"
                >
                  <CheckCircle className="text-green-600" size={48} />
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
                  Registration Successful!
                </h2>
                
                <div className="mb-6 p-6 bg-green-50 rounded-xl border border-green-200">
                  <p className="text-lg text-green-900 mb-4">
                    Your registration for <strong>{selectedEvents.length} event(s)</strong> has been submitted successfully.
                  </p>
                  <p className="text-green-700">
                    Total amount: <span className="font-bold text-2xl">₹{calculateFee()}</span>
                  </p>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
                  <p className="text-yellow-900 font-semibold mb-2">⏳ Awaiting Admin Approval</p>
                  <p className="text-yellow-800 text-sm">
                    You will receive a confirmation email once the admin approves your registration and payment.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleNewRegistration}
                    className="w-full py-3 bg-lotus-purple-600 text-white font-semibold rounded-lg hover:bg-lotus-purple-700 transition-colors duration-300"
                  >
                    Register for More Events
                  </button>
                  
                  <Link
                    to="/home"
                    className="block w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors duration-300"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Registration;
