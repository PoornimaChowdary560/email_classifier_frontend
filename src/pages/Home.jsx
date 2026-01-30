import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">MailInsight</h1>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-primary">Sign Up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>AI-Powered Email Classification Platform</h2>
          <p>
            Automatically classify, analyze, and manage emails using intelligent
            reporting and inbox insights.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn-primary">Login</Link>
            <Link to="/register" className="btn-outline">Create Account</Link>
          </div>
        </div>

        <div className="hero-image">
          {/* Replace with your downloaded image */}
          <img src="/images/email-dashboard.png" alt="Dashboard Preview" />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h3>Core Features</h3>

        <div className="feature-grid">
          <div className="feature-card">
            <h4>Email Classification</h4>
            <p>Automatically categorize emails using smart classification models.</p>
          </div>

          <div className="feature-card">
            <h4>Inbox Management</h4>
            <p>View, filter, and analyze your classified inbox in one place.</p>
          </div>

          <div className="feature-card">
            <h4>CSV Upload</h4>
            <p>Bulk upload emails using CSV files for large-scale analysis.</p>
          </div>

          <div className="feature-card">
            <h4>Reports & Insights</h4>
            <p>Generate detailed reports and insights for decision making.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 MailInsight. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
