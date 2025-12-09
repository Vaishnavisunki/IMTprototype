import React from "react";
import "./LandingPage.css";
import heroChart from "../assets/react.svg"; 
import logo from "../assets/react.svg"; 
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

export default function HomePage() {
  const navigate = useNavigate();
  const { isSignedIn } = useUser(); // 🔥 Detect if user already logged in

  const handleStart = () => {
    if (isSignedIn) {
      navigate("/main");     // Already logged in -> go to dashboard
    } else {
      navigate("/login");    // Not logged in -> go to login page
    }
  };

  return (
    <div className="home-wrapper">

      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <img src={logo} alt="Logo" className="logo" />
          <h2 className="site-title">Insight Memory Trader</h2>
        </div>
      </header>

      <div className="divider"></div>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>AI-Powered Trading Agents for Smarter Stock Decisions</h1>
          <p>
            Our multi-agent LLMs analyze market data, news sentiment, and 
            risk factors in real-time to provide superior trading insights.
          </p>

          <button className="google-btn" onClick={handleStart}>
            Get Started →
          </button>
        </div>

        <div className="hero-image">
          <img src={heroChart} alt="Chart" />
        </div>
      </section>

      {/* AGENTS SECTION */}
      <section className="agents-section">
        <h2>Meet Your AI Trading Team</h2>

        <div className="agent-grid">

          <div className="agent-card">
            <h3>Market Analyst Agent</h3>
            <p>Performs technical & fundamental analysis to spot trends.</p>
          </div>

          <div className="agent-card">
            <h3>News Agent</h3>
            <p>Analyzes global news & sentiment for portfolio impact.</p>
          </div>

          <div className="agent-card">
            <h3>Risk Agent</h3>
            <p>Monitors volatility & exposure to minimize losses.</p>
          </div>

          <div className="agent-card">
            <h3>Trader Agent</h3>
            <p>Executes precise trades using smart agent analytics.</p>
          </div>

        </div>
      </section>
    </div>
  );
}
