import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BorrowPage from './pages/BorrowPage';

/**
 * Task 2: React Router Configuration
 * Routes:
 *  - /        -> HomePage
 *  - /books   -> BooksPage
 *  - /borrow  -> BorrowPage
 */
function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/borrow" element={<BorrowPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            ITUE301 Advanced Web Development Frameworks Practical Examination (SET B)
            <br />
            <strong>Candidate:</strong> 24DCE132 | <strong>Batch:</strong> B | CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
