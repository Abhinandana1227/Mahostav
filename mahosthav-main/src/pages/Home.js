import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flower2, Calendar, Clock, Sparkles, PartyPopper } from 'lucide-react';
import Footer from '../components/Footer';

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const eventDate = new Date('2026-02-05T00:00:00');
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = eventDate.getTime() - now;
      
      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          mins: Math.floor((diff / (1000 * 60)) % 60),
          secs: Math.floor((diff / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days, icon: Calendar },
    { label: 'Hours', value: timeLeft.hours, icon: Clock },
    { label: 'Minutes', value: timeLeft.mins, icon: Sparkles },
    { label: 'Seconds', value: timeLeft.secs, icon: PartyPopper }
  ];

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mt-8">
      {timeBlocks.map((block, index) => (
        <motion.div
          key={block.label}
          className="relative group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-lotus-purple-400 to-lotus-pink-400 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-lotus-purple-700 to-lotus-purple-900 px-6 py-4 md:px-8 md:py-6 rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-300 border-2 border-purple-400/30">
            <block.icon className="text-bright-yellow-400 mx-auto mb-2" size={24} />
            <div className="text-4xl md:text-5xl font-bold text-white text-center mb-1">
              {String(block.value).padStart(2, '0')}
            </div>
            <div className="text-purple-200 text-xs md:text-sm text-center uppercase tracking-wider">
              {block.label}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
            
            <div className="flex items-center space-x-2 md:space-x-4">
              <Link
                to="/events"
                className="px-4 md:px-6 py-2 bg-bright-yellow-400 text-purple-900 font-semibold rounded-full hover:bg-bright-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
              >
                Events
              </Link>
              <Link
                to="/registration"
                className="px-4 md:px-6 py-2 bg-lotus-pink-500 text-white font-semibold rounded-full hover:bg-lotus-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
              >
                Register
              </Link>
              <Link
                to="/team-registration"
                className="px-4 md:px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold rounded-full hover:from-purple-600 hover:to-purple-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
              >
                Team Registration
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Main Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-4 text-shadow-lg">
              <span className="inline-block animate-float">Mahotsav</span>
            </h1>
            <div className="flex items-center justify-center space-x-3 mb-4">
              <motion.div
                className="h-1 w-16 bg-gradient-to-r from-transparent to-bright-yellow-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
              <Flower2 className="text-bright-yellow-400 animate-pulse" size={32} />
              <motion.div
                className="h-1 w-16 bg-gradient-to-l from-transparent to-bright-yellow-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </div>
            <p className="text-2xl md:text-4xl text-purple-100 font-light italic">
              For Eternal Harmony
            </p>
          </motion.div>

          {/* Event Date */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-lg px-8 py-4 rounded-full border border-white/20">
              <Calendar className="text-bright-yellow-400" size={24} />
              <span className="text-white text-lg md:text-xl font-semibold">
                February 5, 2026
              </span>
            </div>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Event Begins In
            </h2>
            <div className="h-1 w-24 bg-bright-yellow-400 mx-auto mb-8 rounded-full"></div>
            <Countdown />
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="mt-16 flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <Link
              to="/events"
              className="group relative px-8 py-4 bg-gradient-to-r from-bright-yellow-400 to-bright-yellow-500 text-purple-900 font-bold rounded-full text-lg shadow-2xl hover:shadow-bright-yellow-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Explore Events
                <Sparkles className="ml-2 group-hover:rotate-12 transition-transform" size={20} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-bright-yellow-500 to-lotus-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            
            <Link
              to="/registration"
              className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-bold rounded-full text-lg border-2 border-white/30 hover:bg-white/20 transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Register Now
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          {[
            { title: 'Cultural Events', desc: 'Dance, Drama, Singing & More', icon: '🎭' },
            { title: 'Sports Events', desc: 'Cricket, Football & Athletics', icon: '⚽' },
            { title: 'Grand Prizes', desc: 'Win Amazing Rewards', icon: '🏆' }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + index * 0.1 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-purple-200">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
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

export default Home;
