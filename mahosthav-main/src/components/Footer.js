import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flower2, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-lotus-purple-900 to-lotus-purple-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-bright-yellow-400 to-lotus-pink-500 p-2 rounded-full">
                <Flower2 size={28} />
              </div>
              <span className="text-2xl font-bold">Mahotsav</span>
            </div>
            <p className="text-purple-200 mb-4 italic">
              For Eternal Harmony
            </p>
            <p className="text-purple-300 text-sm">
              Join us for an unforgettable celebration of culture, sports, and harmony at Mahotsav 2026.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4 text-bright-yellow-400">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: '/home', label: 'Home' },
                { to: '/events', label: 'Events' },
                { to: '/registration', label: 'Registration' },
                { to: '/admin/login', label: 'Admin Panel' }
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-purple-200 hover:text-bright-yellow-400 transition-colors duration-300 inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-bright-yellow-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4 text-bright-yellow-400">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="text-lotus-pink-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-purple-200 text-sm">Email</p>
                  <a href="mailto:info@mahotsav.com" className="text-white hover:text-bright-yellow-400 transition-colors">
                    info@mahotsav.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-lotus-pink-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-purple-200 text-sm">Phone</p>
                  <a href="tel:+911234567890" className="text-white hover:text-bright-yellow-400 transition-colors">
                    +91 123 456 7890
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-lotus-pink-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-purple-200 text-sm">Location</p>
                  <p className="text-white">Campus Grounds</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4 text-bright-yellow-400">Follow Us</h3>
            <p className="text-purple-200 text-sm mb-4">
              Stay connected for updates and announcements
            </p>
            <div className="flex space-x-3">
              {[
                { Icon: Instagram, href: 'https://www.instagram.com/vignan_mahotsav/', color: 'hover:bg-pink-600' },
                { Icon: Facebook, href: 'https://facebook.com/mahotsav2026', color: 'hover:bg-blue-600' },
                { Icon: Twitter, href: 'https://twitter.com/mahotsav2026', color: 'hover:bg-sky-500' },
                { Icon: Youtube, href: 'https://www.youtube.com/@VignanUniversityAP', color: 'hover:bg-red-600' }
                
              ].map(({ Icon, href, color }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center ${color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-purple-300 text-sm text-center md:text-left">
              © {currentYear} Mahotsav Cultural Fest. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#privacy" className="text-purple-300 hover:text-bright-yellow-400 transition-colors">
                Privacy Policy
              </a>
              <span className="text-purple-600">|</span>
              <a href="#terms" className="text-purple-300 hover:text-bright-yellow-400 transition-colors">
                Terms of Service
              </a>
              <span className="text-purple-600">|</span>
              <a href="#faq" className="text-purple-300 hover:text-bright-yellow-400 transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-lotus-pink-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-bright-yellow-400/10 rounded-full blur-3xl -z-10"></div>
    </footer>
  );
}

export default Footer;
