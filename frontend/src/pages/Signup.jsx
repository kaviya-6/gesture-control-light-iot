import React, { useState } from 'react';
import { API, setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Signup({ onAuth }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/signup', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      // ensure API has the token for subsequent requests
      setAuthToken(res.data.token);
      onAuth && onAuth(res.data.user);
      nav('/dashboard');
    } catch (err) {
      console.error('Signup failed', err);
      const msg = err?.response?.data?.message || err.message || 'Signup failed';
      alert(msg);
    }
  };
  return (
    <div className="auth-bg">
      <form className="card" onSubmit={submit}>
        {/* Optional: add icon/logo here */}
        <h3>Create Account</h3>
        <input placeholder="Full Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Sign Up</button>
        <div className="alt">
          Already have an account? <span onClick={() => nav('/login')}>Sign in</span>
        </div>
      </form>
    </div>
  );
}
