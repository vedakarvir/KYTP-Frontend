import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import InvoicesPage from './pages/InvoicesPage';
import PaymentsPage from './pages/PaymentsPage';
import ScannerPage from './pages/ScannerPage';
import GSTPage from './pages/GSTPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={isAuthenticated}><DashboardPage user={user} /></ProtectedRoute>} />
          <Route path="/invoices" element={<ProtectedRoute isAuthenticated={isAuthenticated}><InvoicesPage user={user} /></ProtectedRoute>} />
          <Route path="/payments" element={<ProtectedRoute isAuthenticated={isAuthenticated}><PaymentsPage user={user} /></ProtectedRoute>} />
          <Route path="/scanner" element={<ProtectedRoute isAuthenticated={isAuthenticated}><ScannerPage user={user} /></ProtectedRoute>} />
          <Route path="/gst" element={<ProtectedRoute isAuthenticated={isAuthenticated}><GSTPage user={user} /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
