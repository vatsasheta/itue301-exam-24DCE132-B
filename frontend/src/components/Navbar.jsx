import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BookOpen, Home, Library, BookmarkPlus } from 'lucide-react';

/**
 * Task 2: Navigation Component
 * Contains React Router links to /, /books, /borrow without full-page reload
 */
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <BookOpen size={26} color="#818cf8" />
          <span>LibriTrack</span>
          <span className="nav-brand-badge">SET B</span>
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              end
            >
              <Home size={18} />
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/books"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              <Library size={18} />
              <span>Books</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/borrow"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              <BookmarkPlus size={18} />
              <span>Borrow Book</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
