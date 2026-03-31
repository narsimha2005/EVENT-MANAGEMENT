import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar        from './components/Navbar';
import Login         from './pages/Login';
import Register      from './pages/Register';
import Events        from './pages/Events';
import BookingPage   from './pages/BookingPage';
import MyBookings    from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import './styles.css';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  return isLoggedIn() ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { isAdmin, isLoggedIn, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!isLoggedIn()) return <Navigate to="/login" replace />;
  if (!isAdmin())    return <Navigate to="/events" replace />;
  return children;
};

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Navigate to="/events" replace />} />
        <Route path="/login"      element={<Login />} />
        <Route path="/register"   element={<Register />} />
        <Route path="/events"     element={<Events />} />
        <Route path="/book/:eventId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
        <Route path="/my-bookings"   element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
        <Route path="/admin"         element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
