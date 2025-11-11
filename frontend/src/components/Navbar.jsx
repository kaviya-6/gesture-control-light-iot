import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ onLogout }) {
  const location = useLocation();

  const isActive = path => location.pathname === path;

  return (
    <nav className="navbar">
  <div className="nav-left">
    <Link to="/dashboard" className="navbar-brand">
      Gesture Controlled LED System
    </Link>
  </div>

  <div className="nav-right">
    <div className="nav-links">
      <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
      <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>Dashboard</Link>
      <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
      <Link to="/contact" className="cta-button">
        Contact Us
      </Link>
      <button onClick={onLogout} className="cta-button ghost">
        Logout
      </button>
    </div>
  </div>
</nav>
  );
}
