import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import PrivateRoute, { GuestRoute } from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    <>
      <div className="bg-slideshow">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <Router>
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Apenas para utilizadores NÃO autenticados */}
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* Requer autenticação */}
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

          {/* Requer role Staff */}
          <Route path="/admin" element={<PrivateRoute requiredRole="Staff"><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute requiredRole="Staff"><AdminUsers /></PrivateRoute>} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
