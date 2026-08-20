import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Library, BookmarkPlus, Layers, Database, ShieldCheck } from 'lucide-react';

const HomePage = () => {
  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-card">
        <h1 className="hero-title">Library Book Management System</h1>
        <p className="hero-subtitle">
          Digitizing books, members, and borrowing workflows for college libraries. Built with React, Express.js, and MongoDB.
        </p>

        <div className="candidate-strip">
          <span><strong>Candidate:</strong> 24DCE132</span>
          <span>•</span>
          <span><strong>Batch:</strong> B</span>
          <span>•</span>
          <span><strong>Exam Set:</strong> SET B</span>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/books" className="btn btn-primary">
            <Library size={18} />
            <span>Browse Books Catalogue</span>
          </Link>
          <Link to="/borrow" className="btn btn-secondary">
            <BookmarkPlus size={18} />
            <span>Borrow a Book</span>
          </Link>
        </div>
      </div>

      {/* System Highlights / Stats */}
      <div className="grid-stats">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Library size={24} />
          </div>
          <div>
            <div className="stat-label">Task 1 & 4</div>
            <div className="stat-value">Books Catalogue</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <BookmarkPlus size={24} />
          </div>
          <div>
            <div className="stat-label">Task 2</div>
            <div className="stat-value">Borrowing Form</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Layers size={24} />
          </div>
          <div>
            <div className="stat-label">Task 3</div>
            <div className="stat-value">Express REST API</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Database size={24} />
          </div>
          <div>
            <div className="stat-label">Task 5</div>
            <div className="stat-value">MongoDB Schemas</div>
          </div>
        </div>
      </div>

      {/* Architecture Overview Section */}
      <div className="form-card" style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: '#fff' }}>
          Practical Examination Specification Checklist
        </h2>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#94a3b8' }}>
            <ShieldCheck size={18} color="#34d399" />
            <span><strong>Task 1:</strong> Component Architecture (HomePage, BooksPage, BorrowPage, BookCard with props & status badge)</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#94a3b8' }}>
            <ShieldCheck size={18} color="#34d399" />
            <span><strong>Task 2:</strong> React Router client-side routing & controlled state management with live preview</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#94a3b8' }}>
            <ShieldCheck size={18} color="#34d399" />
            <span><strong>Task 3:</strong> Express REST API with custom <code style={{ color: '#a5b4fc' }}>requestLogger</code> & global JSON <code style={{ color: '#a5b4fc' }}>errorHandler</code></span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#94a3b8' }}>
            <ShieldCheck size={18} color="#34d399" />
            <span><strong>Task 4:</strong> REST API Consumption via async <code style={{ color: '#a5b4fc' }}>useEffect</code> handling <code style={{ color: '#a5b4fc' }}>data</code>, <code style={{ color: '#a5b4fc' }}>loading</code>, and <code style={{ color: '#a5b4fc' }}>error</code> states</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#94a3b8' }}>
            <ShieldCheck size={18} color="#34d399" />
            <span><strong>Task 5:</strong> Mongoose Schemas (Book, Member, Borrowing) with references, enum validation & error handling</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
