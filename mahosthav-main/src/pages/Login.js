import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flower2, Lock, Calendar, User, Shield, ChevronDown } from 'lucide-react';

function Login() {
  const [userType, setUserType] = useState('student');
  const [mhId, setMhId] = useState('');
  const [dob, setDob] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userType === 'student') {
      if (mhId && dob) {
        navigate('/home');
      }
    } else if (userType === 'admin') {
      if (username && password) {
        // Store admin authentication
        sessionStorage.setItem('adminAuthenticated', 'true');
        sessionStorage.setItem('adminLoginTime', new Date().getTime());
        sessionStorage.setItem('adminUsername', username);
        navigate('/admin/dashboard');
      }
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Half Lotus Flower on Right Side - Spinning */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none z-0"
        style={{ width: '500px', height: '500px', right: '-100px' }}
        animate={{ rotate: 360 }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <svg viewBox="0 0 500 500" className="w-full h-full opacity-40">
          {/* Half Lotus Petals - Right Side Only */}
          {/* Outer petals */}
          <ellipse cx="250" cy="250" rx="80" ry="140" fill="#c2185b" opacity="0.8" transform="rotate(0 250 250)" />
          <ellipse cx="250" cy="250" rx="80" ry="140" fill="#d81b60" opacity="0.8" transform="rotate(30 250 250)" />
          <ellipse cx="250" cy="250" rx="80" ry="140" fill="#e91e8c" opacity="0.8" transform="rotate(60 250 250)" />
          {/* Middle petals */}
          <ellipse cx="250" cy="250" rx="70" ry="120" fill="#f06292" opacity="0.85" transform="rotate(15 250 250)" />
          <ellipse cx="250" cy="250" rx="70" ry="120" fill="#f48fb1" opacity="0.85" transform="rotate(45 250 250)" />
          {/* Inner petals */}
          <ellipse cx="250" cy="250" rx="60" ry="100" fill="#ff6bb5" opacity="0.9" transform="rotate(22 250 250)" />
          <ellipse cx="250" cy="250" rx="60" ry="100" fill="#ffa3d7" opacity="0.9" transform="rotate(38 250 250)" />
          {/* Center sun/moon */}
          <circle cx="250" cy="250" r="40" fill="url(#sunGradient)" />
          <defs>
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{stopColor: '#ffd24a', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#ffffff', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          {/* Sun rays */}
          {[...Array(8)].map((_, i) => (
            <path
              key={i}
              d={`M 250 250 L ${250 + 35 * Math.cos((i * 45 - 90) * Math.PI / 180)} ${250 + 35 * Math.sin((i * 45 - 90) * Math.PI / 180)} L ${250 + 50 * Math.cos((i * 45 - 90) * Math.PI / 180)} ${250 + 50 * Math.sin((i * 45 - 90) * Math.PI / 180)} Z`}
              fill="#ffd24a"
              opacity="0.9"
            />
          ))}
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10"
      >
  <div className="glass-card glitter relative z-20 p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-xl border border-pink-300/20">
          {/* Logo/Header */}
          <motion.div 
            className="text-center mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mb-4 shadow-lg shadow-pink-500/50">
              <Flower2 className="text-white" size={48} />
            </div>
            <h2 className="brand-title text-4xl md:text-5xl whitespace-nowrap">
              MAHOTSAV
            </h2>
            <p className="brand-subtitle text-base mt-2">For Eternal Harmony</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* User Type Dropdown */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <label className="block text-sm font-medium text-gray-100 mb-2">
                <Shield className="inline mr-2" size={16} />
                Login As
              </label>
              <div className="relative">
                <select
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-pink-300/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 hover:border-pink-400 bg-white/10 text-white appearance-none cursor-pointer"
                >
                  <option value="student" className="bg-purple-900 text-white">Student</option>
                  <option value="admin" className="bg-purple-900 text-white">Admin</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" size={20} />
              </div>
            </motion.div>
            {/* Conditional Fields Based on User Type */}
            {userType === 'student' ? (
              <>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    <Lock className="inline mr-2" size={16} />
                    Mahotsav ID
                  </label>
                  <input
                    value={mhId}
                    onChange={(e) => setMhId(e.target.value)}
                    type="text"
                    placeholder="Enter your MHID (e.g., MH26000001)"
                    className="w-full px-4 py-3 border-2 border-pink-300/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 hover:border-pink-400 bg-white/10 text-white placeholder-gray-300"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    <Calendar className="inline mr-2" size={16} />
                    Date of Birth
                  </label>
                  <input
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    type="date"
                    className="w-full px-4 py-3 border-2 border-pink-300/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 hover:border-pink-400 bg-white/10 text-white"
                    required
                  />
                </motion.div>
              </>
            ) : (
              <>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    <User className="inline mr-2" size={16} />
                    Admin Username
                  </label>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    placeholder="Enter admin username"
                    className="w-full px-4 py-3 border-2 border-pink-300/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 hover:border-pink-400 bg-white/10 text-white placeholder-gray-300"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <label className="block text-sm font-medium text-gray-100 mb-2">
                    <Lock className="inline mr-2" size={16} />
                    Admin Password
                  </label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 border-2 border-pink-300/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 hover:border-pink-400 bg-white/10 text-white placeholder-gray-300"
                    required
                  />
                </motion.div>
              </>
            )}

            <motion.button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg shadow-pink-500/50 hover:shadow-pink-500/70 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group button-glow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="relative z-10">{userType === 'admin' ? 'Access Admin Panel' : 'Login to Mahotsav'}</span>
            </motion.button>
          </form>

          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-gray-200 text-sm">
              Don't have an account?{' '}
              <Link 
                to="/signup" 
                className="text-pink-300 font-semibold hover:text-gold-accent transition-colors duration-300 hover:underline"
              >
                Signup here
              </Link>
            </p>
          </motion.div>

          {/* Decorative elements */}
          <div className="absolute -top-12 -right-12 w-56 h-56 bg-pink-700/20 rounded-full blur-3xl opacity-30 animate-float"></div>
          <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-purple-800/20 rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
          {/* subtle glitter accents */}
          <div className="absolute inset-0 pointer-events-none glitter"></div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
