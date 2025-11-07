import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Shield, CheckCircle, XCircle, Mail, User, CreditCard, Calendar, ArrowLeft, Filter, LogOut } from 'lucide-react';
import Footer from '../components/Footer';

// Mock data for registrations
const initialRegistrations = [
  {
    id: 1,
    mhId: 'MH-2026-0001',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    gender: 'Female',
    events: ['Dance Competition', 'Singing Competition'],
    fee: 450,
    status: 'pending',
    registeredOn: '2025-11-05'
  },
  {
    id: 2,
    mhId: 'MH-2026-0002',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@example.com',
    gender: 'Male',
    events: ['Cricket Championship', 'Football League'],
    fee: 550,
    status: 'pending',
    registeredOn: '2025-11-05'
  },
  {
    id: 3,
    mhId: 'MH-2026-0003',
    name: 'Ananya Reddy',
    email: 'ananya.reddy@example.com',
    gender: 'Female',
    events: ['Drama & Theatre'],
    fee: 350,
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
    fee: 550,
    status: 'paid',
    registeredOn: '2025-11-04'
  },
  {
    id: 5,
    mhId: 'MH-2026-0005',
    name: 'Sneha Patel',
    email: 'sneha.patel@example.com',
    gender: 'Female',
    events: ['Fashion Show', 'Dance Competition'],
    fee: 450,
    status: 'paid',
    registeredOn: '2025-11-03'
  }
];

function Admin() {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [filter, setFilter] = useState('all');
  const [emailSent, setEmailSent] = useState(null);

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminLoginTime');
    navigate('/admin/login');
  };

  const handleMarkAsPaid = (id) => {
    setRegistrations((prev) =>
      prev.map((reg) =>
        reg.id === id ? { ...reg, status: 'paid' } : reg
      )
    );
    
    // Simulate email sending
    const registration = registrations.find(reg => reg.id === id);
    setEmailSent(registration);
    setTimeout(() => setEmailSent(null), 3000);
  };

  const getFilteredRegistrations = () => {
    if (filter === 'all') return registrations;
    return registrations.filter(reg => reg.status === filter);
  };

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    paid: registrations.filter(r => r.status === 'paid').length,
    revenue: registrations.filter(r => r.status === 'paid').reduce((sum, r) => sum + r.fee, 0)
  };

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
            
            <button
              onClick={handleLogout}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-lg transition-all duration-300 border border-white/20"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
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
              Manage event registrations and payments
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Registrations', value: stats.total, icon: User, color: 'from-blue-500 to-blue-600' },
            { label: 'Pending', value: stats.pending, icon: Calendar, color: 'from-yellow-500 to-orange-600' },
            { label: 'Confirmed', value: stats.paid, icon: CheckCircle, color: 'from-green-500 to-green-600' },
            { label: 'Revenue', value: `₹${stats.revenue}`, icon: CreditCard, color: 'from-purple-500 to-pink-600' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-3`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-4 mb-6 border-2 border-purple-100"
        >
          <div className="flex items-center space-x-4">
            <Filter className="text-lotus-purple-600" size={20} />
            <span className="font-semibold text-gray-700">Filter by Status:</span>
            <div className="flex space-x-2">
              {[
                { id: 'all', label: 'All' },
                { id: 'pending', label: 'Pending' },
                { id: 'paid', label: 'Paid' }
              ].map((filterOption) => (
                <button
                  key={filterOption.id}
                  onClick={() => setFilter(filterOption.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    filter === filterOption.id
                      ? 'bg-lotus-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filterOption.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-purple-100"
        >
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
                  {getFilteredRegistrations().map((reg, index) => (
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
                        {reg.status === 'paid' ? (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            <CheckCircle size={14} className="mr-1" />
                            Paid
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                            <XCircle size={14} className="mr-1" />
                            Pending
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
                          <span className="text-green-600 font-medium flex items-center">
                            <Mail size={16} className="mr-1" />
                            Email Sent
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {getFilteredRegistrations().length === 0 && (
            <div className="text-center py-12">
              <Flower2 className="text-gray-300 mx-auto mb-4" size={48} />
              <p className="text-gray-500 text-lg">No registrations found</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Admin;
