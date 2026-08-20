# Library Book Management System

**Course:** ITUE301 — Advanced Web Development Frameworks  
**Examination:** Open-Book Practical Examination (SET B)  
**Candidate Name / Roll No:** `24DCE132`  
**Batch:** `B`  
**Academic Year:** 2026–27  
**Institution:** Faculty of Technology and Engineering — CSPIT-IT, Charotar University of Science and Technology (CHARUSAT)  

---

## 1. Project Overview

The **Library Book Management System** is a full-stack web application designed to digitize books, library members, and borrowing transactions.

### Key Features by Task:
- **Task 1 — React Component Architecture:** Reusable `BookCard` component with props (`title`, `author`, `category`, `available`) and dynamic visual styling for book availability status.
- **Task 2 — React Routing & State Management:** Single-Page Application (SPA) navigation using React Router (`/`, `/books`, `/borrow`) without full page reloads. Includes a controlled form with real-time live preview using `useState`.
- **Task 3 — Express REST API & Middleware:** RESTful endpoints for books and borrowings with custom global `requestLogger` (`[METHOD] [PATH] [TIMESTAMP]`) and centralized JSON `errorHandler`.
- **Task 4 — REST API Consumption in React:** Asynchronous API consumption with `useEffect()` handling `data`, `loading`, and `error` states cleanly.
- **Task 5 — MongoDB + Mongoose Schemas & Validation:** Mongoose models for `Book`, `Member`, and `Borrowing` with references (`ref`), enum constraints (`borrowed`, `returned`, `overdue`), and structured JSON error responses on validation failures.

---

## 2. Directory Structure

```text
itue301-exam-24DCE132-B/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookCard.jsx         # Card with availability status visual styling
│   │   │   └── Navbar.jsx           # SPA Navigation links without page reload
│   │   ├── pages/
│   │   │   ├── HomePage.jsx         # System overview & exam checklist
│   │   │   ├── BooksPage.jsx        # Consumes /api/v1/books (data, loading, error)
│   │   │   └── BorrowPage.jsx       # Controlled borrowing form with live state preview
│   │   ├── App.jsx                  # React Router configuration
│   │   ├── index.css                # Premium modern styling
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Book.js                  # title, author, category, isbn, available
│   │   ├── Member.js                # name, email, phone, department
│   │   └── Borrowing.js             # memberId (ref), bookId (ref), borrowDate, returnDate, status
│   ├── middleware/
│   │   ├── requestLogger.js         # Logs: [METHOD] [PATH] [TIMESTAMP]
│   │   └── errorHandler.js          # Structured JSON error response
│   ├── server.js                    # Express app entry point
│   ├── .env.example
│   ├── .env
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 3. Environment Variables

Create a `.env` file inside `backend/` (or copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/library_db
NODE_ENV=development
```

> **Note:** `.env` is ignored by git as per instructions. An `.env.example` file is committed.

---

## 4. Setup & Running Instructions

### A. Backend Setup & Run

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (supports both `npm start` and `node server.js`):
   ```bash
   npm start
   # or
   node server.js
   ```
4. The server runs at `http://localhost:5000`.

### B. Frontend Setup & Run

1. Open another terminal and navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:3000`.

---

## 5. MongoDB Setup (Task 5)

1. Make sure MongoDB is running locally (e.g. via MongoDB Community Server or MongoDB Atlas):
   - Local URI: `mongodb://127.0.0.1:27017/library_db`
2. When the backend starts, it automatically connects to MongoDB and initializes the collections if empty.
3. If MongoDB is not running, the backend seamlessly operates with fallback in-memory data for standalone testing.

---

## 6. REST API Endpoints

| Method | Endpoint | Description | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/books` | Get list of all books | `200 OK` |
| `POST` | `/api/v1/books` | Create a new book | `201 Created` |
| `GET` | `/api/v1/borrowings` | Get all borrowing records | `200 OK` |
| `POST` | `/api/v1/borrowings` | Create a new borrowing record | `201 Created` |
| `GET` | `/api/v1/members` | Get all library members | `200 OK` |
| `POST` | `/api/v1/members` | Register a new member | `201 Created` |
| `POST` | `/api/v1/test-validation` | Demonstrates schema validation failure | `400 Bad Request` |

### Sample Request: Create Borrowing Record (`POST /api/v1/borrowings`)
```json
{
  "memberName": "John Doe",
  "bookTitle": "Clean Code",
  "borrowDate": "2026-08-20",
  "returnDate": "2026-09-03",
  "status": "borrowed"
}
```

### Sample Response: Validation Failure (`POST /api/v1/test-validation`)
```json
{
  "success": false,
  "status": 400,
  "message": "Validation Error",
  "errors": [
    "Book title is required",
    "Author name is required",
    "Category is required"
  ]
}
```

---

## 7. Submission Details & Report Preparation

- **Roll Number:** `24DCE132`
- **Batch:** `B`
- **Report PDF File Name:** `24DCE132_SetB_Report.pdf`
- **Required Screenshots:**
  1. **Screenshot 1 — React Application:** Library Book Management System running in browser at `http://localhost:3000`.
  2. **Screenshot 2 — REST API:** Postman/Thunder Client displaying a successful request to `/api/v1/books` or `/api/v1/borrowings`.
  3. **Screenshot 3 — MongoDB:** MongoDB Compass / Atlas displaying the created documents.
