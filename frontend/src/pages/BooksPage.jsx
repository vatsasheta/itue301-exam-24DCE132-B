import React, { useState, useEffect, useMemo } from 'react';
import BookCard from '../components/BookCard';
import { Library, RefreshCw, AlertCircle, Search, Filter } from 'lucide-react';

/**
 * BooksPage Component
 * Fetches book catalogue from /api/v1/books
 * Handles data, loading, and error states cleanly
 */
const BooksPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('all'); // 'all', 'available', 'unavailable'

  const API_URL = 'http://localhost:5000/api/v1/books';

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: Failed to fetch books`);
      }

      const result = await response.json();
      setData(result.data || result);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError(err.message || 'Failed to connect to the backend server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Filtered books based on search query and status filter
  const filteredBooks = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return data.filter((book) => {
      const matchesSearch =
        (book.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (book.author || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (book.category || '').toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (availabilityFilter === 'available') return Boolean(book.available);
      if (availabilityFilter === 'unavailable') return !Boolean(book.available);
      return true;
    });
  }, [data, searchQuery, availabilityFilter]);

  return (
    <div className="books-container">
      {/* Header */}
      <div className="section-header">
        <div>
          <h1 className="section-title">Books Catalogue</h1>
          <p className="section-desc">
            Explore available books, categories, and loan availability.
          </p>
        </div>

        <button
          onClick={fetchBooks}
          className="btn btn-secondary"
          disabled={loading}
          title="Refresh books list"
        >
          <RefreshCw size={16} className={loading ? 'spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="catalogue-toolbar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, author, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="clear-search-btn"
              type="button"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filter-group">
          <button
            className={`filter-btn ${availabilityFilter === 'all' ? 'active' : ''}`}
            onClick={() => setAvailabilityFilter('all')}
          >
            All ({data.length})
          </button>
          <button
            className={`filter-btn ${availabilityFilter === 'available' ? 'active' : ''}`}
            onClick={() => setAvailabilityFilter('available')}
          >
            Available ({data.filter((b) => b.available).length})
          </button>
          <button
            className={`filter-btn ${availabilityFilter === 'unavailable' ? 'active' : ''}`}
            onClick={() => setAvailabilityFilter('unavailable')}
          >
            On Loan ({data.filter((b) => !b.available).length})
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-box">
          <div className="spinner"></div>
          <p>Loading books catalogue...</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="error-card">
          <AlertCircle size={36} color="#f87171" style={{ margin: '0 auto 0.75rem auto' }} />
          <h3>Unable to Load Books</h3>
          <p style={{ marginBottom: '1.25rem' }}>{error}</p>
          <button onClick={fetchBooks} className="btn btn-primary">
            Retry Connection
          </button>
        </div>
      )}

      {/* Data State */}
      {!loading && !error && filteredBooks.length > 0 && (
        <div className="grid-cards">
          {filteredBooks.map((book) => (
            <BookCard
              key={book._id || book.id || book.isbn || book.title}
              title={book.title}
              author={book.author}
              category={book.category}
              available={book.available}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredBooks.length === 0 && (
        <div className="empty-box">
          <Library size={48} color="#64748b" />
          <h3>No books found</h3>
          <p>
            {searchQuery || availabilityFilter !== 'all'
              ? 'Try adjusting your search query or filter options.'
              : 'The library catalogue is currently empty.'}
          </p>
          {(searchQuery || availabilityFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setAvailabilityFilter('all');
              }}
              className="btn btn-secondary"
              style={{ marginTop: '1rem' }}
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BooksPage;
