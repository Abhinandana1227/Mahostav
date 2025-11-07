import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Trophy, Mail, Phone, MapPin, Calendar, 
  Clock, Award, CheckCircle, Info
} from 'lucide-react';
import Footer from '../components/Footer';
import { eventsDetailedData } from '../data/eventsData';

function EventDetail() {
  const { eventSlug } = useParams();
  const navigate = useNavigate();
  const event = eventsDetailedData[eventSlug];

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Event Not Found</h1>
          <Link to="/events" className="text-lotus-purple-600 hover:underline">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Hero Section */}
      <div className={`bg-gradient-to-r ${event.gradient} text-white py-20 px-4 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto relative z-10">
          <Link
            to="/events"
            className="inline-flex items-center space-x-2 text-white/90 hover:text-white mb-8 transition-colors group"
          >
            <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
            <span>Back to Events</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="text-7xl mb-6 animate-float">{event.icon}</div>
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full text-sm font-semibold mb-4">
              {event.category}
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-shadow-lg">
              {event.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {event.fullDesc}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/registration')}
                className="px-8 py-4 bg-white text-purple-900 font-bold rounded-lg hover:bg-yellow-400 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <Trophy size={20} />
                <span>Register Now</span>
              </button>
              <a
                href={`mailto:${event.contact.email}`}
                className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2"
              >
                <Mail size={20} />
                <span>Contact Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rules Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-100"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-lotus-purple-500 to-lotus-pink-500 rounded-lg flex items-center justify-center">
                  <Info className="text-white" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Rules & Regulations</h2>
              </div>
              <ul className="space-y-3">
                {event.rules.map((rule, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{rule}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Prizes Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-100"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Award className="text-white" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Prize Money</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 text-center border-2 border-yellow-300">
                  <div className="text-4xl mb-2">🥇</div>
                  <div className="text-sm text-gray-600 mb-1">First Prize</div>
                  <div className="text-2xl font-bold text-yellow-700">{event.prizes.first}</div>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center border-2 border-gray-300">
                  <div className="text-4xl mb-2">🥈</div>
                  <div className="text-sm text-gray-600 mb-1">Second Prize</div>
                  <div className="text-2xl font-bold text-gray-700">{event.prizes.second}</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center border-2 border-orange-300">
                  <div className="text-4xl mb-2">🥉</div>
                  <div className="text-sm text-gray-600 mb-1">Third Prize</div>
                  <div className="text-2xl font-bold text-orange-700">{event.prizes.third}</div>
                </div>
              </div>
              {event.prizes.additional && (
                <div>
                  <h3 className="font-semibold text-gray-700 mb-3">Additional Prizes:</h3>
                  <ul className="space-y-2">
                    {event.prizes.additional.map((prize, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Trophy className="text-lotus-purple-500" size={16} />
                        <span className="text-gray-600">{prize}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Schedule Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-100 sticky top-6"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <Calendar className="text-lotus-purple-600" size={28} />
                <span>Event Schedule</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Clock size={16} />
                    <span className="text-sm font-semibold">Registration Deadline</span>
                  </div>
                  <p className="text-gray-800 font-medium pl-6">{event.schedule.registrationDeadline}</p>
                </div>
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Calendar size={16} />
                    <span className="text-sm font-semibold">Event Dates</span>
                  </div>
                  <p className="text-gray-800 font-medium pl-6">{event.schedule.eventDates}</p>
                </div>
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <MapPin size={16} />
                    <span className="text-sm font-semibold">Venue</span>
                  </div>
                  <p className="text-gray-800 font-medium pl-6">{event.schedule.venue}</p>
                </div>
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Clock size={16} />
                    <span className="text-sm font-semibold">Timing</span>
                  </div>
                  <p className="text-gray-800 font-medium pl-6">{event.schedule.timing}</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-lotus-purple-50 to-lotus-pink-50 rounded-2xl shadow-lg p-6 border-2 border-purple-200"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="text-lotus-purple-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <a href={`mailto:${event.contact.email}`} className="text-lotus-purple-600 hover:underline font-medium break-all">
                      {event.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="text-lotus-purple-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <a href={`tel:${event.contact.phone}`} className="text-lotus-purple-600 hover:underline font-medium">
                      {event.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Info className="text-lotus-purple-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-600">Coordinator</p>
                    <p className="font-medium text-gray-800">{event.contact.coordinator}</p>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => navigate('/registration')}
                className="w-full mt-6 py-3 bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-600 text-white font-bold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Register for this Event
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default EventDetail;
