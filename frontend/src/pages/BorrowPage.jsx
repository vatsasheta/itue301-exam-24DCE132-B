import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BookmarkPlus, Calendar, User, BookOpen, CheckCircle, Clock, ArrowRight, BookCheck } from 'lucide-react';

/**
 * BorrowPage Component
 * Controlled form using useState with real-time live preview summary.
 * Submits to POST /api/v1/borrowings
 */
const BorrowPage = () => {
  const location = useLocation();

  // Controlled component state for form fields
  const [formData, setFormData] = useState({
    memberName: '',
    bookTitle: '',
    borrowDate: new Date().toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  // Pre-fill book title from query parameter if available (e.g. /borrow?book=Clean+Code)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const prefillBook = params.get('book');
    if (prefillBook) {
      setFormData((prev) => ({
        ...prev,
        bookTitle: prefillBook,
      }));
    }
  }, [location.search]);

  // Controlled input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (successMessage) setSuccessMessage(null);
    if (submitError) setSubmitError(null);
  };

  // Submit to Express backend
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
          memberName: formData.memberName.trim(),
          bookTitle: formData.bookTitle.trim(),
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
      setSubmitError(err.message || 'Error communicating with backend server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="borrow-container">
      <div className="section-header">
        <div>
          <h1 className="section-title">Borrow a Book</h1>
          <p className="section-desc">
            Complete the form to register a new book loan transaction.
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
        <div className="alert-error">
          <span>{submitError}</span>
        </div>
      )}

      <div className="form-grid-layout">
        {/* Controlled Form Section */}
        <div className="form-card">
          <h2 className="form-card-title">
            <BookmarkPlus size={20} color="#818cf8" />
            <span>Borrowing Information</span>
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Member Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="memberName">
                Member Name <span className="required-star">*</span>
              </label>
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

            {/* Book Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="bookTitle">
                Book Title <span className="required-star">*</span>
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

            {/* Dates in row */}
            <div className="form-row-dates">
              <div className="form-group">
                <label className="form-label" htmlFor="borrowDate">
                  Borrow Date <span className="required-star">*</span>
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

              <div className="form-group">
                <label className="form-label" htmlFor="returnDate">
                  Scheduled Return Date <span className="required-star">*</span>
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
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={submitting}
            >
              <BookCheck size={18} />
              <span>{submitting ? 'Registering Record...' : 'Confirm Loan Registration'}</span>
            </button>
          </form>
        </div>

        {/* Real-Time Live Preview Summary Card */}
        <div>
          <div className="live-preview-card">
            <span className="preview-badge">Live Summary</span>

            <h3 className="preview-heading">Loan Summary</h3>
            <p className="preview-subheading">
              Updates in real-time as you fill in the details.
            </p>

            <div className="preview-field">
              <span className="preview-label">
                <User size={15} className="preview-icon" />
                Member:
              </span>
              <span className={`preview-value ${!formData.memberName ? 'empty' : ''}`}>
                {formData.memberName || 'Not entered yet'}
              </span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <BookOpen size={15} className="preview-icon" />
                Book Title:
              </span>
              <span className={`preview-value ${!formData.bookTitle ? 'empty' : ''}`}>
                {formData.bookTitle || 'Not entered yet'}
              </span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <Calendar size={15} className="preview-icon" />
                Issue Date:
              </span>
              <span className="preview-value">{formData.borrowDate || 'N/A'}</span>
            </div>

            <div className="preview-field">
              <span className="preview-label">
                <Clock size={15} className="preview-icon" />
                Due Date:
              </span>
              <span className="preview-value">{formData.returnDate || 'N/A'}</span>
            </div>

            <div className="preview-field">
              <span className="preview-label">Initial Status:</span>
              <span className="status-badge available">
                <span className="status-dot"></span>
                Borrowed
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BorrowPage;
