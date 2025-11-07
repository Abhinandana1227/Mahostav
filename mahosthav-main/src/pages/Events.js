import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Trophy, Mail, ArrowLeft, Music, Eye } from 'lucide-react';
import Footer from '../components/Footer';
import { titleToSlug } from '../data/eventsData';

const eventsData = {
  sports: [
    {
      id: 1,
      title: 'Cricket Championship',
      desc: '11-a-side cricket tournament with knockout format',
      rules: 'Standard ICC rules, 20 overs per side',
      prize: '₹50,000 (1st), ₹25,000 (2nd)',
      contact: 'cricket@mahotsav.com',
      icon: '🏏',
      gradient: 'from-green-400 to-emerald-600'
    },
    {
      id: 2,
      title: 'Football League',
      desc: '7-a-side football tournament across multiple days',
      rules: 'FIFA standard rules, 30-minute halves',
      prize: '₹40,000 (1st), ₹20,000 (2nd)',
      contact: 'football@mahotsav.com',
      icon: '⚽',
      gradient: 'from-blue-400 to-indigo-600'
    },
    {
      id: 3,
      title: 'Basketball Showdown',
      desc: '5-a-side basketball tournament with thrilling matches',
      rules: 'NBA rules, 4 quarters of 10 minutes',
      prize: '₹30,000 (1st), ₹15,000 (2nd)',
      contact: 'basketball@mahotsav.com',
      icon: '🏀',
      gradient: 'from-orange-400 to-red-600'
    },
    {
      id: 4,
      title: 'Volleyball Challenge',
      desc: '6-a-side volleyball tournament with beach rules',
      rules: 'FIVB rules, best of 5 sets',
      prize: '₹25,000 (1st), ₹12,000 (2nd)',
      contact: 'volleyball@mahotsav.com',
      icon: '🏐',
      gradient: 'from-yellow-400 to-orange-600'
    }
  ],
  culturals: [
    {
      id: 5,
      title: 'Dance Competition',
      desc: 'Solo and group dance performances across all styles',
      rules: 'Max 8 members per group, 5-7 minutes duration',
      prize: '₹35,000 (1st), ₹18,000 (2nd)',
      contact: 'dance@mahotsav.com',
      icon: '💃',
      gradient: 'from-pink-400 to-rose-600'
    },
    {
      id: 6,
      title: 'Drama & Theatre',
      desc: 'Theatrical performances and street plays',
      rules: 'Max 12 members, 15-20 minutes duration',
      prize: '₹40,000 (1st), ₹20,000 (2nd)',
      contact: 'drama@mahotsav.com',
      icon: '🎭',
      gradient: 'from-purple-400 to-indigo-600'
    },
    {
      id: 7,
      title: 'Singing Competition',
      desc: 'Solo vocal performances in classical and contemporary',
      rules: 'Solo only, 4-6 minutes, backing track allowed',
      prize: '₹30,000 (1st), ₹15,000 (2nd)',
      contact: 'singing@mahotsav.com',
      icon: '🎤',
      gradient: 'from-cyan-400 to-blue-600'
    },
    {
      id: 8,
      title: 'Fashion Show',
      desc: 'Runway fashion and designer collections showcase',
      rules: 'Max 10 models, theme-based presentation',
      prize: '₹35,000 (1st), ₹18,000 (2nd)',
      contact: 'fashion@mahotsav.com',
      icon: '👗',
      gradient: 'from-fuchsia-400 to-pink-600'
    }
  ]
};

function EventCard({ event, index }) {
  const navigate = useNavigate();
  const eventSlug = titleToSlug(event.title);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-20 group-hover:opacity-30 rounded-2xl blur-xl transition-opacity duration-300"
           style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}></div>
      
      <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-purple-100 group-hover:border-lotus-purple-300 group-hover:scale-[1.02]">
        {/* Header with gradient */}
        <div className={`bg-gradient-to-r ${event.gradient} p-6 text-white`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {event.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-shadow">{event.title}</h3>
            </div>
            <Trophy className="text-yellow-300 animate-pulse" size={28} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-gray-700 text-lg">{event.desc}</p>
          
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <span className="text-lotus-purple-600 font-semibold min-w-[60px]">Rules:</span>
              <span className="text-gray-600">{event.rules}</span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-lotus-purple-600 font-semibold min-w-[60px]">Prize:</span>
              <span className="text-green-600 font-bold">{event.prize}</span>
            </div>
            
            <div className="flex items-start space-x-2">
              <Mail className="text-lotus-purple-600 flex-shrink-0 mt-1" size={16} />
              <span className="text-gray-600 text-sm">{event.contact}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/events/${eventSlug}`)}
              className="flex-1 py-3 bg-gradient-to-r from-lotus-purple-500 to-lotus-pink-500 text-white font-bold rounded-lg text-center hover:from-lotus-purple-600 hover:to-lotus-pink-600 transform hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <Eye size={18} />
              <span>View Details</span>
            </button>
            <Link
              to="/registration"
              className="flex-1 py-3 bg-gradient-to-r from-bright-yellow-400 to-bright-yellow-500 text-purple-900 font-bold rounded-lg text-center hover:from-bright-yellow-500 hover:to-lotus-pink-500 transform hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
            >
              Register Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Events() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Events', icon: Flower2 },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'culturals', label: 'Culturals', icon: Music }
  ];

  const getFilteredEvents = () => {
    if (activeTab === 'all') {
      return [...eventsData.sports, ...eventsData.culturals];
    }
    return eventsData[activeTab] || [];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-animated text-white py-16 px-4">
        <div className="container mx-auto">
          <Link
            to="/home"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors group"
          >
            <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
            <span>Back to Home</span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full mb-4 animate-float">
              <Flower2 size={40} />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-shadow-lg">
              Mahotsav Events
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto">
              Explore our exciting lineup of sports and cultural events
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg shadow-lg border-b border-purple-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-2 py-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                }`}
              >
                <tab.icon size={20} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="container mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {getFilteredEvents().map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: 'Total Events', value: '8+', icon: '🎯' },
            { label: 'Prize Pool', value: '₹5L+', icon: '💰' },
            { label: 'Participants', value: '1000+', icon: '👥' }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-purple-100"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Events;
