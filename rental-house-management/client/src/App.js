import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import TenantDashboard from './pages/TenantDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminSettings from './pages/AdminSettings';
import TenantPayments from './pages/TenantPayments';

function App() {
  return (
    <div className="app-shell">
      <nav className="main-nav">
        <Link to="/">Visitors</Link>
        <Link to="/login">Tenant Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin Login</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/tenant" element={<TenantDashboard />} />
          <Route path="/tenant/payments" element={<TenantPayments />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;