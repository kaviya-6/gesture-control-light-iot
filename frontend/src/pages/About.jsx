import React from 'react';
import { Hand, Shield } from 'lucide-react'; // You can use Lucide, react-icons, or SVGs
import './About.css';

export default function About() {
  return (
    <div className="about-bg">
      <div className="about-container">
        <h1 className="about-title">About Smart Gesture Light Control</h1>
        <div className="about-subtitle">Touch-free lighting control for operation theatres</div>

        <div className="about-bigcard">
          <h2>Project Overview</h2>
          <p className="about-bigcard-desc">
            Smart Gesture Light Control enables medical professionals to control operation theatre lighting without physical contact, maintaining sterility and reducing contamination risks during surgical procedures.
          </p>
        </div>

        <div className="about-row">
          <div className="about-card">
            <div className="about-icon"><Hand size={36} strokeWidth={2.3} color="#9333ea" /></div>
            <h3>Gesture-Based Control</h3>
            <p>
              Use AI-powered finger detection to control lights touch-free. Show different finger counts to toggle specific lights or control all lights simultaneously.
            </p>
          </div>
          <div className="about-card">
            <div className="about-icon"><Shield size={36} strokeWidth={2.3} color="#9333ea" /></div>
            <h3>Maximum Hygiene</h3>
            <p>
              Eliminate physical contact with switches or touchscreens, maintaining sterility in critical medical environments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
