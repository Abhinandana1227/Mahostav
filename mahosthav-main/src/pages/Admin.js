import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CheckCircle, Mail, User, CreditCard, ArrowLeft, LogOut, Users, Calendar, TrendingUp, DollarSign, Clock, Filter, Search, X } from 'lucide-react';
import Footer from '../components/Footer';

// Mock data with both pending and completed registrations
const initialRegistrations = [
  {
    id: 1,
    mhId: 'MH-2026-0001',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    gender: 'Female',
    events: ['Dance Competition', 'Singing Competition'],
    fee: 200,
    status: 'pending',
    registeredOn: '2025-11-07'
  },
  {
    id: 2,
    mhId: 'MH-2026-0002',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@example.com',
    gender: 'Male',
    events: ['Cricket Championship', 'Football League'],
    fee: 300,
    status: 'pending',
    registeredOn: '2025-11-07'
  },
  {
    id: 3,
    mhId: 'MH-2026-0003',
    name: 'Ananya Reddy',
    email: 'ananya.reddy@example.com',
    gender: 'Female',
    events: ['Drama & Theatre'],
    fee: 200,
    status: 'pending',
    registeredOn: '2025-11-06'
  },
  {
    id: 4,
    mhId: 'MH-2026-0004',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    gender: 'Male',
    events: ['Basketball Showdown', 'Volleyball Challenge'],
    fee: 300,
    status: 'completed',
    registeredOn: '2025-11-05',
    paidOn: '2025-11-05'
  },
  {
    id: 5,
    mhId: 'MH-2026-0005',
    name: 'Sneha Patel',
    email: 'sneha.patel@example.com',
    gender: 'Female',
    events: ['Fashion Show', 'Dance Competition'],
    fee: 200,
    status: 'completed',
    registeredOn: '2025-11-04',
    paidOn: '2025-11-04'
  },
  {
    id: 6,
    mhId: 'MH-2026-0006',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@example.com',
    gender: 'Male',
    events: ['Cricket Championship', 'Football League', 'Basketball Showdown'],
    fee: 300,
    status: 'completed',
    registeredOn: '2025-11-04',
    paidOn: '2025-11-04'
  },
  {
    id: 7,
    mhId: 'MH-2026-0007',
    name: 'Kavya Nair',
    email: 'kavya.nair@example.com',
    gender: 'Female',
    events: ['Singing Competition', 'Drama & Theatre'],
    fee: 200,
    status: 'completed',
    registeredOn: '2025-11-03',
    paidOn: '2025-11-03'
  },
  {
    id: 8,
    mhId: 'MH-2026-0008',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@example.com',
    gender: 'Male',
    events: ['Battle of Bands', 'Stand-Up Comedy'],
    fee: 250,
    status: 'completed',
    registeredOn: '2025-11-03',
    paidOn: '2025-11-03'
  },
  {
    id: 9,
    mhId: 'MH-2026-0009',
    name: 'Ishita Gupta',
    email: 'ishita.gupta@example.com',
    gender: 'Female',
    events: ['Art Exhibition', 'Photography Contest'],
    fee: 200,
    status: 'pending',
    registeredOn: '2025-11-06'
  },
  {
    id: 10,
    mhId: 'MH-2026-0010',
    name: 'Aditya Verma',
    email: 'aditya.verma@example.com',
    gender: 'Male',
    events: ['Table Tennis Championship', 'Badminton Tournament'],
    fee: 300,
    status: 'completed',
    registeredOn: '2025-11-02',
    paidOn: '2025-11-02'
  }
];

function Admin() {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [emailSent, setEmailSent] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
  const [searchQuery, setSearchQuery] = useState('');
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminLoginTime');
    navigate('/admin/login');
  };

  const handleMarkAsPaid = (id) => {
    const today = new Date().toISOString().split('T')[0];
    setRegistrations((prev) =>
      prev.map((reg) =>
        reg.id === id ? { ...reg, status: 'completed', paidOn: today } : reg
      )
    );
    
    const registration = registrations.find(reg => reg.id === id);
    setEmailSent(registration);
    setTimeout(() => setEmailSent(null), 3000);
  };

  // Calculate stats
  const totalRegistrations = registrations.length;
  const pendingCount = registrations.filter(r => r.status === 'pending').length;
  const completedCount = registrations.filter(r => r.status === 'completed').length;
  const totalRevenue = registrations
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.fee, 0);

  // Get MH-ID recommendations based on search query
  const getRecommendations = () => {
    if (!searchQuery.trim()) return [];
    return registrations
      .filter(reg => reg.mhId.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5); // Limit to 5 recommendations
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowRecommendations(value.length > 0);
  };

  const handleSelectRecommendation = (mhId) => {
    setSearchQuery(mhId);
    setShowRecommendations(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowRecommendations(false);
  };

  // Filter registrations by filter and search
  const filteredRegistrations = registrations.filter(reg => {
    // Apply status filter
    const matchesFilter = filter === 'all' || reg.status === filter;
    
    // Apply search filter
    const matchesSearch = !searchQuery.trim() || 
      reg.mhId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const recommendations = getRecommendations();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-animated text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-start mb-6">
            <Link
              to="/home"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
            >
              <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
              <span>Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/team-registrations"
                className="inline-flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-bright-yellow-400 to-lotus-pink-500 hover:from-bright-yellow-500 hover:to-lotus-pink-600 backdrop-blur-lg rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-white font-semibold"
              >
                <Users size={18} />
                <span>Team Registrations</span>
              </Link>
              
              <button
                onClick={handleLogout}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-lg transition-all duration-300 border border-white/20"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mb-4 animate-float">
              <Shield size={32} />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-2 text-shadow-lg">
              Admin Dashboard
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Manage pending registrations and team registration
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Registrations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <Users className="text-white" size={28} />
              </div>
              <TrendingUp className="text-white/60" size={24} />
            </div>
            <h3 className="text-white/80 text-sm font-medium mb-1">Total Registrations</h3>
            <p className="text-4xl font-bold text-white">{totalRegistrations}</p>
          </motion.div>

          {/* Pending */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <Clock className="text-white" size={28} />
              </div>
              <Calendar className="text-white/60" size={24} />
            </div>
            <h3 className="text-white/80 text-sm font-medium mb-1">Pending Payments</h3>
            <p className="text-4xl font-bold text-white">{pendingCount}</p>
          </motion.div>

          {/* Completed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <CheckCircle className="text-white" size={28} />
              </div>
              <TrendingUp className="text-white/60" size={24} />
            </div>
            <h3 className="text-white/80 text-sm font-medium mb-1">Completed Payments</h3>
            <p className="text-4xl font-bold text-white">{completedCount}</p>
          </motion.div>

          {/* Revenue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-xl">
                <DollarSign className="text-white" size={28} />
              </div>
              <CreditCard className="text-white/60" size={24} />
            </div>
            <h3 className="text-white/80 text-sm font-medium mb-1">Total Revenue</h3>
            <p className="text-4xl font-bold text-white">₹{totalRevenue}</p>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative"
        >
          <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-purple-100 mb-6">
            <div className="relative">
              <div className="flex items-center space-x-3">
                <Search className="text-gray-400" size={24} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => searchQuery && setShowRecommendations(true)}
                  placeholder="Search by MH-ID or Name (e.g., MH-2026-0001)"
                  className="flex-1 px-4 py-3 text-gray-800 bg-gray-50 rounded-lg border-2 border-gray-200 focus:border-lotus-purple-500 focus:outline-none transition-all duration-300 font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  >
                    <X className="text-gray-500" size={20} />
                  </button>
                )}
              </div>

              {/* Recommendations Dropdown */}
              <AnimatePresence>
                {showRecommendations && recommendations.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border-2 border-purple-200 z-50 overflow-hidden"
                  >
                    <div className="p-2">
                      <p className="text-xs text-gray-500 px-3 py-2 font-semibold">Matching MH-IDs</p>
                      {recommendations.map((reg, index) => (
                        <motion.button
                          key={reg.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleSelectRecommendation(reg.mhId)}
                          className="w-full text-left px-3 py-3 hover:bg-purple-50 rounded-lg transition-all duration-200 flex items-center justify-between group"
                        >
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <CreditCard className="text-lotus-purple-600" size={16} />
                              <span className="font-bold text-gray-800">{reg.mhId}</span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">{reg.name}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {reg.status === 'pending' ? (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
                                Pending
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                                Paid
                              </span>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Registrations Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100 mb-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <User className="mr-3 text-lotus-purple-600" size={28} />
                Individual Registrations
                {searchQuery && (
                  <span className="ml-3 text-sm font-normal text-gray-600">
                    (Searching: "{searchQuery}")
                  </span>
                )}
              </h2>
              
              {/* Filter Buttons */}
              <div className="flex items-center space-x-2">
                <Filter className="text-gray-600" size={20} />
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    filter === 'all'
                      ? 'bg-lotus-purple-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All ({totalRegistrations})
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    filter === 'pending'
                      ? 'bg-yellow-500 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Pending ({pendingCount})
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    filter === 'completed'
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Completed ({completedCount})
                </button>
              </div>
            </div>
          </div>

          {/* Email Notification */}
          <AnimatePresence>
            {emailSent && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-6 p-4 bg-green-50 border-2 border-green-400 rounded-xl flex items-center space-x-3 shadow-lg"
              >
                <Mail className="text-green-600" size={24} />
                <div className="flex-1">
                  <p className="text-green-800 font-semibold">
                    Email sent to {emailSent.name}
                  </p>
                  <p className="text-green-700 text-sm">
                    Confirmation email for {emailSent.events.join(', ')} has been sent to {emailSent.email}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Registrations Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-purple-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">MH-ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Events</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Fee</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <AnimatePresence mode="popLayout">
                    {filteredRegistrations.map((reg, index) => (
                      <motion.tr
                        key={reg.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.05 }}
                        className="hover:bg-purple-50 transition-colors duration-200"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <CreditCard className="text-lotus-purple-600" size={16} />
                            <span className="font-medium text-gray-900">{reg.mhId}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <div className="font-medium text-gray-900">{reg.name}</div>
                            <div className="text-sm text-gray-500">{reg.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            {reg.events.map((event, i) => (
                              <div key={i} className="text-sm text-gray-700 flex items-center">
                                <span className="w-2 h-2 bg-lotus-purple-400 rounded-full mr-2"></span>
                                {event}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-bold text-green-600">₹{reg.fee}</span>
                        </td>
                        <td className="px-6 py-4">
                          {reg.status === 'pending' ? (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800 border border-yellow-300">
                              <Clock size={14} className="mr-1" />
                              Pending
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800 border border-green-300">
                              <CheckCircle size={14} className="mr-1" />
                              Completed
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {reg.status === 'pending' ? (
                            <button
                              onClick={() => handleMarkAsPaid(reg.id)}
                              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-medium rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                              <CheckCircle size={16} className="mr-1" />
                              Mark as Paid
                            </button>
                          ) : (
                            <div className="text-sm text-gray-600">
                              <div className="font-medium">Paid on</div>
                              <div className="text-xs">{reg.paidOn}</div>
                            </div>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {filteredRegistrations.length === 0 && (
              <div className="text-center py-12">
                <User className="text-gray-300 mx-auto mb-4" size={48} />
                <p className="text-gray-500 text-lg">
                  {filter === 'pending' && 'No pending registrations'}
                  {filter === 'completed' && 'No completed registrations'}
                  {filter === 'all' && 'No registrations found'}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Admin;
