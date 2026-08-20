import React from 'react';
import { User, Tag, CheckCircle2, XCircle } from 'lucide-react';

/**
 * Task 1: BookCard Component
 * Accepts props: title, author, category, available
 * Displays all four values with visual distinction for availability status
 */
const BookCard = ({ title, author, category, available }) => {
  const isAvailable = Boolean(available);

  return (
    <div className="book-card">
      <div>
        <div className="book-card-header">
          <h3 className="book-title">{title || 'Untitled Book'}</h3>
          {/* Availability status badge with distinct styling */}
          <span className={`status-badge ${isAvailable ? 'available' : 'unavailable'}`}>
            <span className="status-dot"></span>
            {isAvailable ? 'Available' : 'Not Available'}
          </span>
        </div>

        <div className="book-author">
          <User size={15} color="#94a3b8" />
          <span>{author || 'Unknown Author'}</span>
        </div>
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <div className="book-category-tag">
          <Tag size={13} color="#a5b4fc" />
          <span>{category || 'General'}</span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
