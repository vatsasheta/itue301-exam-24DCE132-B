import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import { Library, RefreshCw, AlertCircle } from 'lucide-react';

/**
 * Task 4 & Task 1: BooksPage Component
 * Consumes GET /api/v1/books from Express backend
 * Maintains 3 states: data, loading, and error
 * Uses useEffect() for asynchronous data fetching on mount
 * Passes props to BookCard components
 */
const BooksPage = () => {
  // Required 3 states as per Task 4
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/api/v1/books';

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: Failed to fetch books from backend`);
      }

      const result = await response.json();

      // Set data from API response
      setData(result.data || result);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError(err.message || 'Failed to connect to the backend server');
    } finally {
      setLoading(false);
    }
  };

  // useEffect triggers API request on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Books Catalogue</h1>
          <p className="section-desc">
            Showing all registered library books dynamically fetched from Express REST API
          </p>
        </div>

        <button
          onClick={fetchBooks}
          className="btn btn-secondary"
          disabled={loading}
          style={{ cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          <RefreshCw size={16} className={loading ? 'spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* 1. Loading State */}
      {loading && (
        <div className="loading-box">
          <div className="spinner"></div>
          <p style={{ fontSize: '1rem', fontWeight: 500 }}>
            Fetching books from REST API (<code>/api/v1/books</code>)...
          </p>
        </div>
      )}

      {/* 2. Error State */}
      {!loading && error && (
        <div className="error-card">
          <AlertCircle size={36} color="#f87171" style={{ margin: '0 auto 0.75rem auto' }} />
          <h3>Unable to Load Books</h3>
          <p style={{ marginBottom: '1.25rem' }}>{error}</p>
          <button onClick={fetchBooks} className="btn btn-primary">
            Retry Request
          </button>
        </div>
      )}

      {/* 3. Data State (Passing props to BookCard components) */}
      {!loading && !error && data && data.length > 0 && (
        <div className="grid-cards">
          {data.map((book) => (
            <BookCard
              key={book._id || book.id || book.isbn}
              title={book.title}
              author={book.author}
              category={book.category}
              available={book.available}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && data && data.length === 0 && (
        <div className="loading-box">
          <Library size={48} color="#64748b" />
          <p>No books found in the database catalogue.</p>
        </div>
      )}
    </div>
  );
};

export default BooksPage;
