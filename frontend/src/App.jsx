import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import { setAuthToken } from './api';

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuthToken(token);
  }, []);
  return (
    <>
      {user && <Navbar onLogout={() => { localStorage.clear(); setUser(null); window.location = '/'; }} />}
      <main className={user ? 'page-content' : ''}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup" element={<Signup onAuth={u => setUser(u)} />} />
          <Route path="/login" element={<Login onAuth={u => setUser(u)} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}
export default App;
