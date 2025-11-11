import React, { useState } from 'react';
import { API, setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setAuthToken(res.data.token);
      onAuth && onAuth(res.data.user);
      nav('/dashboard');
    } catch (err) {
      console.error('Login failed', err);
      const msg = err?.response?.data?.message || err.message || 'Login failed';
      alert(msg);
    }
  };
  return (
    <div className="auth-bg">
      <form className="card" onSubmit={submit}>
        {/* Optional: add icon/logo here */}
        <h3>Welcome Back</h3>
        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Sign In</button>
        <div className="alt">
          Don't have an account? <span onClick={() => nav('/signup')}>Sign up</span>
        </div>
      </form>
    </div>
  );
}
