import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ROLES } from './utils/constants';

// Layouts & Auth Guard
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// Public Pages
import Landing from './pages/Landing';
import PublicEvents from './pages/PublicEvents';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Dashboard Pages
import StudentDashboard from './pages/dashboards/StudentDashboard';
import OrganizerDashboard from './pages/dashboards/OrganizerDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import AdminParticipants from './pages/dashboards/AdminParticipants';

// Student Specific Pages
import MyRegistrations from './pages/student/MyRegistrations';

// Organizer Specific Pages
import CreateEvent from './pages/organizer/CreateEvent';
import ScanQR from './pages/organizer/ScanQR';
import EventParticipants from './pages/organizer/EventParticipants';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <div className="min-h-screen text-secondary-900 bg-secondary-50 font-sans antialiased">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/events" element={<PublicEvents />} />

            {/* Protected Routes - Dashboards */}
            <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              
              {/* Student Routes */}
              <Route path="/student/dashboard" element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="/student/registrations" element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <MyRegistrations />
                </ProtectedRoute>
              } />
              <Route path="/student/*" element={<Navigate to="/student/dashboard" replace />} />
              
              {/* Organizer Routes */}
              <Route path="/organizer/dashboard" element={
                <ProtectedRoute allowedRoles={[ROLES.ORGANIZER]}>
                  <OrganizerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/organizer/create-event" element={
                <ProtectedRoute allowedRoles={[ROLES.ORGANIZER]}>
                  <CreateEvent />
                </ProtectedRoute>
              } />
              <Route path="/organizer/scan" element={
                <ProtectedRoute allowedRoles={[ROLES.ORGANIZER]}>
                  <ScanQR />
                </ProtectedRoute>
              } />
              <Route path="/organizer/participants" element={
                <ProtectedRoute allowedRoles={[ROLES.ORGANIZER]}>
                  {/* Reuse OrganizerDashboard for participants list or create a generic list, wait we need to pass eventId to EventParticipants */}
                  <Navigate to="/organizer/dashboard" replace />
                </ProtectedRoute>
              } />
              <Route path="/organizer/events/:eventId/participants" element={
                <ProtectedRoute allowedRoles={[ROLES.ORGANIZER]}>
                  <EventParticipants />
                </ProtectedRoute>
              } />
              <Route path="/organizer/*" element={<Navigate to="/organizer/dashboard" replace />} />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/participants" element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <AdminParticipants />
                </ProtectedRoute>
              } />
              <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />

            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
