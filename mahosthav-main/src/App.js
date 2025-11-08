import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Registration from './pages/Registration';
import TeamRegistrations from './pages/TeamRegistrations';
import TeamRegistrationForm from './pages/TeamRegistrationForm';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventSlug" element={<EventDetail />} />
          <Route path="/registration" element={<Registration />} />
          <Route 
            path="/team-registrations" 
            element={
              <ProtectedRoute>
                <TeamRegistrations />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/team-registration-form" 
            element={
              <ProtectedRoute>
                <TeamRegistrationForm />
              </ProtectedRoute>
            } 
          />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            } 
          />
          {/* Redirect old /admin route to login */}
          <Route path="/admin" element={<AdminLogin />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

export default App;
