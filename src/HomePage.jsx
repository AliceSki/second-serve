import React from "react";
import "./HomePage.css";
import ChatBot from "./ChatBot";  // 👈 import stays at the top

import { Link } from "react-router-dom"; 
export default function HomePage() {
  return (
    <div className="homepage">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">SECOND Serve</div>
        <ul className="nav-links">
          <li><Link to="/login">Login</Link></li> {/* 👈 use Link */}
        
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Give Your Things a Second Serve</h1>
          <p>
            An eco-friendly way to reuse, recycle, and give items a new life.  
            Join our community and make a difference.
          </p>
          <a href="/get-started" className="cta-btn">Get Started</a>
        </div>
        <div className="hero-illustration">
          <img src="/eco-friendly-illustration.svg" alt="Eco friendly illustration" />
        </div>
      </section>

      {/* Chatbot Section */}
      <ChatBot />  {/* 👈 this actually displays your chatbot */}

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 SECOND Serve. All rights reserved.</p>
      </footer>
    </div>
  );
}
