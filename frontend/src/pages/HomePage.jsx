import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Library, BookmarkPlus, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="home-container">
      {/* Hero Banner */}
      <div className="hero-card">
        <div className="hero-content">
          <div className="hero-badge">
            <BookOpen size={14} />
            <span>Library Management Hub</span>
          </div>
          <h1 className="hero-title">Library Book Management System</h1>
          <p className="hero-subtitle">
            Manage book collections, track real-time availability, and streamline member borrowing workflows efficiently.
          </p>

          <div className="hero-actions">
            <Link to="/books" className="btn btn-primary">
              <Library size={18} />
              <span>Browse Catalogue</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/borrow" className="btn btn-secondary">
              <BookmarkPlus size={18} />
              <span>Issue / Borrow Book</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid-features">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Library size={24} />
          </div>
          <h3 className="feature-title">Book Catalogue</h3>
          <p className="feature-desc">
            Explore our curated inventory with category tags and real-time loan availability status.
          </p>
          <Link to="/books" className="feature-link">
            <span>View all books</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <BookmarkPlus size={24} />
          </div>
          <h3 className="feature-title">Borrowing System</h3>
          <p className="feature-desc">
            Quickly register book issues with live summary verification and automatic return scheduling.
          </p>
          <Link to="/borrow" className="feature-link">
            <span>Borrow a book</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Clock size={24} />
          </div>
          <h3 className="feature-title">Real-Time Tracking</h3>
          <p className="feature-desc">
            Instant updates on book loan statuses, overdue tracking, and member checkout history.
          </p>
          <div className="feature-badge">
            <CheckCircle2 size={14} color="#34d399" />
            <span>Active & Synced</span>
          </div>
        </div>
      </div>

      {/* Quick Info Banner */}
      <div className="info-banner">
        <div className="info-banner-item">
          <span className="info-number">100%</span>
          <span className="info-text">Digital Tracking</span>
        </div>
        <div className="info-divider"></div>
        <div className="info-banner-item">
          <span className="info-number">Instant</span>
          <span className="info-text">Availability Status</span>
        </div>
        <div className="info-divider"></div>
        <div className="info-banner-item">
          <span className="info-number">Clean</span>
          <span className="info-text">Member Records</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
