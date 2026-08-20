import React, { useState } from 'react';
import { BookmarkPlus, Calendar, User, BookOpen, CheckCircle, Clock } from 'lucide-react';

/**
 * Task 2: BorrowPage Component
 * Controlled form using useState
 * Contains: Member name, Book title, Borrow date, Return date
 * Displays entered/selected values in real-time as state changes
 * Submits to POST /api/v1/borrowings
 */
const BorrowPage = () => {
  // Controlled component state for all required form fields
  const [formData, setFormData] = useState({
    memberName: '',
    bookTitle: '',
    borrowDate: new Date().toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  // Controlled input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear alerts on modification
    if (successMessage) setSuccessMessage(null);
    if (submitError) setSubmitError(null);
  };

  // Submit to Express backend (Task 3 / Task 5 integration)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.memberName.trim() || !formData.bookTitle.trim()) {
      setSubmitError('Please enter both Member Name and Book Title.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch('http://localhost:5000/api/v1/borrowings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          memberName: formData.memberName,
          bookTitle: formData.bookTitle,
          borrowDate: formData.borrowDate,
          returnDate: formData.returnDate,
          status: 'borrowed',
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit borrowing request');
      }

      setSuccessMessage(
        `Borrowing record successfully registered for "${formData.bookTitle}" by ${formData.memberName}!`
      );
      // Reset form
      setFormData({
        memberName: '',
        bookTitle: '',
        borrowDate: new Date().toISOString().split('T')[0],
        returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      });
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitError(err.message || 'Error communicating with backend');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Borrow a Book</h1>
          <p className="section-desc">
            Fill out the controlled form below to register a book borrowing transaction.
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="alert-success">
          <CheckCircle size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {submitError && (
        <div className="error-card" style={{ padding: '1rem', margin: '0 0 1.5rem 0' }}>
          <span>{submitError}</span>
        </div>
      )}

      <div className="form-grid-layout">
        {/* Controlled Form Section */}
        <div className="form-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookmarkPlus size={20} color="#818cf8" />
            <span>Borrowing Information Form</span>
          </h2>

          <form onSubmit={handleSubmit}>
            {/* 1. Member Name (Controlled) */}
            <div className="form-group">
              <label className="form-label" htmlFor="memberName">
                Member Name <span style={{ color: '#f87171' }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="memberName"
                  type="text"
                  name="memberName"
                  className="form-input"
                  placeholder="e.g. John Doe"
                  value={formData.memberName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* 2. Book Title (Controlled) */}
            <div className="form-group">
              <label className="form-label" htmlFor="bookTitle">
                Book Title <span style={{ color: '#f87171' }}>*</span>
              </label>
              <input
                id="bookTitle"
                type="text"
                name="bookTitle"
                className="form-input"
                placeholder="e.g. Clean Code: A Handbook of Agile"
                value={formData.bookTitle}
                onChange={handleChange}
                required
              />
            </div>

            {/* 3. Borrow Date (Controlled) */}
            <div className="form-group">
              <label className="form-label" htmlFor="borrowDate">
                Borrow Date <span style={{ color: '#f87171' }}>*</span>
              </label>
              <input
                id="borrowDate"
                type="date"
                name="borrowDate"
                className="form-input"
                value={formData.borrowDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* 4. Return Date (Controlled) */}
            <div className="form-group">
              <label className="form-label" htmlFor="returnDate">
                Return Date <span style={{ color: '#f87171' }}>*</span>
              </label>
              <input
                id="returnDate"
                type="date"
                name="returnDate"
                className="form-input"
                value={formData.returnDate}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.5rem' }}
              disabled={submitting}
            >
              <BookmarkPlus size={18} />
              <span>{submitting ? 'Submitting Record...' : 'Confirm Borrowing'}</span>
            </button>
          </form>
        </div>

        {/* Meaningful Real-Time State Display / Live Summary Card (Task 2 Requirement) */}
        <div>
          <div className="live-preview-card">
            <span className="preview-badge">Live State Preview</span>

            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', color: '#fff' }}>
              Transaction Summary
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Live updates as state values change via <code style={{ color: '#a5b4fc' }}>useState</code> controlled inputs.
            </p>

            <div className="preview-field">
              <span className="preview-label">
                <User size={15} style={{ display: 'inline', marginRight: '6px' }} />
                Member Name:
              </span>
              <span className={`preview-value ${!formData.memberName ? 'empty' : ''}`}>
                {formData.memberName || '(Waiting for input...)'}
              </span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <BookOpen size={15} style={{ display: 'inline', marginRight: '6px' }} />
                Selected Book:
              </span>
              <span className={`preview-value ${!formData.bookTitle ? 'empty' : ''}`}>
                {formData.bookTitle || '(Waiting for input...)'}
              </span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <Calendar size={15} style={{ display: 'inline', marginRight: '6px' }} />
                Borrow Date:
              </span>
              <span className="preview-value">{formData.borrowDate || 'N/A'}</span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <Clock size={15} style={{ display: 'inline', marginRight: '6px' }} />
                Scheduled Return:
              </span>
              <span className="preview-value">{formData.returnDate || 'N/A'}</span>
            </div>

            <div className="preview-field">
              <span className="preview-label">Status:</span>
              <span className="status-badge available" style={{ fontSize: '0.72rem' }}>
                <span className="status-dot"></span>
                borrowed (default)
              </span>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', color: '#94a3b8' }}>
            💡 <strong>Task 2 State Verification:</strong> Notice how typing into the form immediately updates the live state preview above without causing a full-page reload.
          </div>
        </div>
      </div>
    </div>
  );
};

export default BorrowPage;
