import React from 'react';
import { User, Tag, BookmarkPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Reusable BookCard Component
 * Props: title, author, category, available
 * Displays details with visual distinction for availability status
 */
const BookCard = ({ title, author, category, available }) => {
  const isAvailable = Boolean(available);

  return (
    <div className="book-card">
      <div className="book-card-top">
        <div className="book-card-header">
          <h3 className="book-title">{title || 'Untitled Book'}</h3>
          <span className={`status-badge ${isAvailable ? 'available' : 'unavailable'}`}>
            <span className="status-dot"></span>
            {isAvailable ? 'Available' : 'Borrowed'}
          </span>
        </div>

        <div className="book-author">
          <User size={15} />
          <span>{author || 'Unknown Author'}</span>
        </div>
      </div>

      <div className="book-card-footer">
        <div className="book-category-tag">
          <Tag size={13} />
          <span>{category || 'General'}</span>
        </div>

        {isAvailable ? (
          <Link
            to={`/borrow?book=${encodeURIComponent(title || '')}`}
            className="book-borrow-btn"
            title="Borrow this book"
          >
            <BookmarkPlus size={14} />
            <span>Borrow</span>
          </Link>
        ) : (
          <span className="book-borrow-disabled">On Loan</span>
        )}
      </div>
    </div>
  );
};

export default BookCard;
