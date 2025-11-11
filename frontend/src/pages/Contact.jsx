import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/contact', { // UPDATE if needed
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (response.ok) {
        alert('Message sent!');
        setForm({ name: '', email: '', message: '' });
      } else {
        alert('Failed to send message.');
      }
    } catch (err) {
      alert('Network error.');
    }
    setLoading(false);
  };

  return (
    <div className="contact-bg">
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>
        <div className="contact-subtitle">
          Get in touch with our team for support, inquiries, or feedback
        </div>
        <form className="contact-card" onSubmit={handleSubmit}>
          <h2 className="contact-form-title">Send Us a Message</h2>
          <div className="contact-form-subtitle">
            Fill out the form and we'll get back to you as soon as possible
          </div>
          <label>Name</label>
          <input
            name="name"
            type="text"
            placeholder="Dr. John Smith"
            value={form.name}
            onChange={handleChange}
            required
          />
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="john.smith@hospital.com"
            value={form.email}
            onChange={handleChange}
            required
          />
          <label>Message</label>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us how we can help you..."
            value={form.message}
            onChange={handleChange}
            required
          />
          <button className="contact-btn" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
