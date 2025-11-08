import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, CreditCard, Phone, Mail, Users, Calendar, CheckCircle, Flower2, GraduationCap } from 'lucide-react';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    collegeId: '',
    collegeName: '',
    customCollegeName: '',
    mobile: '',
    email: '',
    gender: 'Female',
    dob: ''
  });
  const [registered, setRegistered] = useState(false);
  const [colleges, setColleges] = useState([]);
  const [loadingColleges, setLoadingColleges] = useState(true);
  const [showCustomCollege, setShowCustomCollege] = useState(false);

  // Fetch colleges from API
  useEffect(() => {
    const fetchColleges = async () => {
      // Set a timeout for the API call
      const timeoutId = setTimeout(() => {
        console.log('API timeout - using fallback colleges');
        loadFallbackColleges();
      }, 10000); // 10 second timeout

      try {
        const controller = new AbortController();
        const timeoutSignal = setTimeout(() => controller.abort(), 8000);

        const response = await fetch('https://colleges-api.onrender.com/colleges', {
          signal: controller.signal
        });
        
        clearTimeout(timeoutSignal);
        clearTimeout(timeoutId);
        
        const data = await response.json();
        console.log('API Response:', data);
        
        // Filter colleges from Andhra Pradesh
        const apColleges = data.filter(college => 
          college.state && (
            college.state.toLowerCase().includes('andhra pradesh') ||
            college.state.toLowerCase().includes('ap')
          )
        );
        
        console.log('AP Colleges found:', apColleges.length);
        
        if (apColleges.length > 0) {
          // Sort alphabetically
          const sortedColleges = apColleges.sort((a, b) => 
            a.college.localeCompare(b.college)
          );
          
          setColleges(sortedColleges);
          setLoadingColleges(false);
        } else {
          // If no AP colleges found, use fallback
          loadFallbackColleges();
        }
      } catch (error) {
        clearTimeout(timeoutId);
        console.error('Error fetching colleges:', error);
        loadFallbackColleges();
      }
    };
    
    const loadFallbackColleges = () => {
      // Comprehensive fallback list of AP colleges
      setColleges([
        { college: 'Acharya Nagarjuna University, Guntur' },
        { college: 'Andhra University, Visakhapatnam' },
        { college: 'Centurion University, Vizianagaram' },
        { college: 'Chaitanya Bharathi Institute of Technology, Hyderabad' },
        { college: 'Gayatri Vidya Parishad College of Engineering, Visakhapatnam' },
        { college: 'GITAM University, Visakhapatnam' },
        { college: 'GMR Institute of Technology, Rajam' },
        { college: 'Jawaharlal Nehru Technological University, Anantapur' },
        { college: 'Jawaharlal Nehru Technological University, Kakinada' },
        { college: 'KL University, Vijayawada' },
        { college: 'Koneru Lakshmaiah Education Foundation, Guntur' },
        { college: 'Lakireddy Bali Reddy College of Engineering, Mylavaram' },
        { college: 'Narayana Engineering College, Nellore' },
        { college: 'Prasad V. Potluri Siddhartha Institute of Technology, Vijayawada' },
        { college: 'Raghu Engineering College, Visakhapatnam' },
        { college: 'RVR & JC College of Engineering, Guntur' },
        { college: 'Sagi Rama Krishnam Raju Engineering College, Bhimavaram' },
        { college: 'Shri Vishnu Engineering College for Women, Bhimavaram' },
        { college: 'SRM University, Amaravati' },
        { college: 'Sri Padmavati Mahila Visvavidyalayam, Tirupati' },
        { college: 'Sri Venkateswara University, Tirupati' },
        { college: 'Srinivasa Ramanujan Institute of Technology, Anantapur' },
        { college: 'Vasavi College of Engineering, Hyderabad' },
        { college: 'Vignan University, Guntur' },
        { college: 'Vignan\'s Foundation for Science, Technology and Research, Guntur' },
        { college: 'VIT-AP University, Amaravati' },
        { college: 'Vishnu Institute of Technology, Bhimavaram' },
        { college: 'Yogi Vemana University, Kadapa' }
      ]);
      setLoadingColleges(false);
    };
    
    fetchColleges();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle college name selection
    if (name === 'collegeName') {
      if (value === 'Others') {
        setShowCustomCollege(true);
        setFormData({
          ...formData,
          collegeName: value,
          customCollegeName: ''
        });
      } else {
        setShowCustomCollege(false);
        setFormData({
          ...formData,
          collegeName: value,
          customCollegeName: ''
        });
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => setRegistered(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-animated flex items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/95 backdrop-blur-lg p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-2xl border border-purple-200 relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-lotus-purple-200 to-lotus-pink-200 rounded-full blur-3xl opacity-20 -z-0"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-bright-yellow-200 to-lotus-pink-200 rounded-full blur-3xl opacity-20 -z-0"></div>

        <div className="relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-lotus-purple-600 to-lotus-pink-500 rounded-full mb-3 animate-float">
              <Flower2 className="text-white" size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-lotus-purple-700 to-lotus-pink-600 bg-clip-text text-transparent">
              Join Mahotsav
            </h2>
            <p className="text-gray-600 text-sm mt-2">Create your account and be part of eternal harmony</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline mr-2" size={16} />
                  Full Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CreditCard className="inline mr-2" size={16} />
                  College ID Number
                </label>
                <input
                  name="collegeId"
                  value={formData.collegeId}
                  onChange={handleChange}
                  type="text"
                  placeholder="College ID Number"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                  required
                />
              </motion.div>
            </div>

            {/* College Name Dropdown */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <GraduationCap className="inline mr-2" size={16} />
                College Name
              </label>
              <select
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800"
                style={{ color: '#1f2937' }}
                required
              >
                <option value="" style={{ color: '#6b7280' }}>Select your college...</option>
                {loadingColleges ? (
                  <option disabled style={{ color: '#6b7280' }}>Loading colleges...</option>
                ) : (
                  colleges.map((college, index) => (
                    <option key={index} value={college.college} style={{ color: '#1f2937' }}>
                      {college.college}
                    </option>
                  ))
                )}
                <option value="Others" style={{ color: '#1f2937' }}>Others (Type your college name)</option>
              </select>
            </motion.div>

            {/* Custom College Name Field */}
            <AnimatePresence>
              {showCustomCollege && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <GraduationCap className="inline mr-2" size={16} />
                    Enter Your College Name
                  </label>
                  <input
                    name="customCollegeName"
                    value={formData.customCollegeName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Type your college name"
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                    required
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="inline mr-2" size={16} />
                  Mobile Number
                </label>
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  type="tel"
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="inline mr-2" size={16} />
                  Email ID
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800 placeholder-gray-400"
                  required
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="inline mr-2" size={16} />
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800"
                  style={{ color: '#1f2937' }}
                  required
                >
                  <option value="Female" style={{ color: '#1f2937' }}>Female</option>
                  <option value="Male" style={{ color: '#1f2937' }}>Male</option>
                  <option value="Others" style={{ color: '#1f2937' }}>Others</option>
                </select>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline mr-2" size={16} />
                  Date of Birth
                </label>
                <input
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  type="date"
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lotus-purple-500 focus:border-transparent transition-all duration-300 hover:border-purple-300 bg-white text-gray-800"
                  required
                />
              </motion.div>
            </div>

            <motion.button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-lotus-pink-500 to-lotus-pink-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-6 relative overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <span className="relative z-10 flex items-center justify-center">
                <CheckCircle className="mr-2" size={20} />
                Register for Mahotsav
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-lotus-pink-600 to-lotus-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
          </form>

          <AnimatePresence>
            {registered && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 p-4 bg-green-50 border-2 border-green-400 rounded-lg flex items-center space-x-3"
              >
                <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-green-800 font-semibold">Registration Successful!</p>
                  <p className="text-green-700 text-sm">Check your email for your Mahotsav ID (MHID format: MH26xxxxx).</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <Link 
                to="/" 
                className="text-lotus-purple-600 font-semibold hover:text-lotus-pink-600 transition-colors duration-300 hover:underline"
              >
                Login here
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;
