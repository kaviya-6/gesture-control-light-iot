import React from "react";
import "./Landing.css";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-bg">
      <div className="landing-overlay">
        <div className="landing-content">
          <div className="landing-left">
            <div className="landing-logo">&#8767;</div>
            <h1 className="landing-title">
              Gesture-Controlled <br /> LED System
            </h1>
            <p className="landing-desc">
              Upgrade operation theatre lighting: <span className="landing-hygienic">hygienic</span>, <span className="landing-safe">safe</span> and <span className="landing-seamless">seamless</span> with gestures.
            </p>
            <div className="landing-btns">
              <button onClick={() => navigate("/login")} className="btn-primary">
                Log In Now
              </button>
              <button onClick={() => navigate("/signup")} className="btn-secondary">
                Register
              </button>
            </div>
          </div>
          <div className="landing-right">
            <img
              src="https://th.bing.com/th/id/OIP.FrFaZWfTJNFPXSKRjEC64gHaEJ?w=277&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3"
              alt="Gesture Control"
              className="landing-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
