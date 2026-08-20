const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library_db';

// -------------------------------------------------------------
// Initial in-memory fallback data (for Task 3 & 4 standalone)
// -------------------------------------------------------------
let inMemoryBooks = [
  {
    _id: '66c4c92b8e3a2b001a111111',
    id: '1',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    category: 'Computer Science',
    isbn: '978-0132350884',
    available: true,
  },
  {
    _id: '66c4c92b8e3a2b001a222222',
    id: '2',
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    category: 'Software Engineering',
    isbn: '978-0201633610',
    available: false,
  },
  {
    _id: '66c4c92b8e3a2b001a333333',
    id: '3',
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    category: 'Web Development',
    isbn: '978-0596517748',
    available: true,
  },
  {
    _id: '66c4c92b8e3a2b001a444444',
    id: '4',
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Thomas H. Cormen, Charles E. Leiserson',
    category: 'Algorithms',
    isbn: '978-0262033848',
    available: true,
  },
  {
    _id: '66c4c92b8e3a2b001a555555',
    id: '5',
    title: 'Full Stack React Projects',
    author: 'Shama Hoque',
    category: 'Web Development',
    isbn: '978-1839215414',
    available: false,
  },
];

let inMemoryBorrowings = [
  {
    _id: '66c4c92b8e3a2b001a999001',
    id: '1',
    memberName: 'John Doe',
    bookTitle: 'Design Patterns',
    memberId: '66c4c92b8e3a2b001a777001',
    bookId: '66c4c92b8e3a2b001a222222',
    borrowDate: '2026-08-10T00:00:00.000Z',
    returnDate: '2026-08-25T00:00:00.000Z',
    status: 'borrowed',
  },
  {
    _id: '66c4c92b8e3a2b001a999002',
    id: '2',
    memberName: 'Alice Smith',
    bookTitle: 'Full Stack React Projects',
    memberId: '66c4c92b8e3a2b001a777002',
    bookId: '66c4c92b8e3a2b001a555555',
    borrowDate: '2026-07-01T00:00:00.000Z',
    returnDate: '2026-07-15T00:00:00.000Z',
    status: 'overdue',
  },
];

let inMemoryMembers = [
  {
    _id: '66c4c92b8e3a2b001a777001',
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '9876543210',
    department: 'Computer Engineering',
  },
  {
    _id: '66c4c92b8e3a2b001a777002',
    id: '2',
    name: 'Alice Smith',
    email: 'alice.smith@example.com',
    phone: '9876543211',
    department: 'Information Technology',
  },
];

// -------------------------------------------------------------
// MongoDB Connection (Task 5)
// -------------------------------------------------------------
let isMongoConnected = false;

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    isMongoConnected = true;
    console.log(`[DATABASE] MongoDB Connected successfully to: ${MONGO_URI}`);

    // Seed initial books and members if database is empty
    try {
      const bookCount = await Book.countDocuments();
      if (bookCount === 0) {
        await Book.insertMany(inMemoryBooks);
        console.log('[DATABASE] Seeded initial book collection.');
      }
      const memberCount = await Member.countDocuments();
      if (memberCount === 0) {
        await Member.insertMany(inMemoryMembers);
        console.log('[DATABASE] Seeded initial member collection.');
      }
    } catch (seedErr) {
      console.warn('[DATABASE] Seed warning:', seedErr.message);
    }
  })
  .catch((err) => {
    isMongoConnected = false;
    console.warn(`[DATABASE] MongoDB not connected: ${err.message}. Operating in hybrid in-memory mode.`);
  });

// -------------------------------------------------------------
// Global Middlewares
// -------------------------------------------------------------
app.use(cors());
app.use(express.json());
app.use(requestLogger); // Custom request logger required in Task 3

// -------------------------------------------------------------
// REST API Routes
// -------------------------------------------------------------

// Root health check & info
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Library Book Management System API is running',
    version: '1.0.0',
    student: {
      rollNo: '24DCE132',
      batch: 'B',
      subject: 'ITUE301',
    },
    databaseStatus: isMongoConnected ? 'Connected (MongoDB)' : 'In-Memory Mode',
    endpoints: [
      'GET  /api/v1/books',
      'POST /api/v1/books',
      'GET  /api/v1/borrowings',
      'POST /api/v1/borrowings',
      'GET  /api/v1/members',
      'POST /api/v1/members',
      'POST /api/v1/test-validation',
    ],
  });
});

/**
 * Task 3 & Task 4: GET /api/v1/books
 * Purpose: Return all books
 * Status: 200 OK
 */
app.get('/api/v1/books', async (req, res, next) => {
  try {
    if (isMongoConnected) {
      const books = await Book.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: books.length,
        data: books,
      });
    }

    return res.status(200).json({
      success: true,
      count: inMemoryBooks.length,
      data: inMemoryBooks,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Task 5: POST /api/v1/books
 * Purpose: Create a new book with Mongoose validation
 * Status: 201 Created
 */
app.post('/api/v1/books', async (req, res, next) => {
  try {
    const { title, author, category, isbn, available } = req.body;

    if (isMongoConnected) {
      const newBook = new Book({
        title,
        author,
        category,
        isbn,
        available: available !== undefined ? available : true,
      });
      const savedBook = await newBook.save();
      return res.status(201).json({
        success: true,
        message: 'Book created successfully in MongoDB',
        data: savedBook,
      });
    }

    // In-memory validation
    if (!title || !author || !category) {
      const error = new Error('title, author, and category are required fields');
      error.statusCode = 400;
      error.name = 'ValidationError';
      error.errors = {
        title: !title ? { message: 'Book title is required' } : null,
        author: !author ? { message: 'Author name is required' } : null,
        category: !category ? { message: 'Category is required' } : null,
      };
      return next(error);
    }

    const newBook = {
      _id: 'book_' + Date.now(),
      id: String(inMemoryBooks.length + 1),
      title,
      author,
      category,
      isbn: isbn || 'N/A',
      available: available !== undefined ? available : true,
    };
    inMemoryBooks.push(newBook);

    res.status(201).json({
      success: true,
      message: 'Book created successfully (in-memory)',
      data: newBook,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Task 3: GET /api/v1/borrowings
 * Purpose: Return all borrowing records
 * Status: 200 OK
 */
app.get('/api/v1/borrowings', async (req, res, next) => {
  try {
    if (isMongoConnected) {
      const borrowings = await Borrowing.find()
        .populate('memberId', 'name email department phone')
        .populate('bookId', 'title author category isbn available')
        .sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: borrowings.length,
        data: borrowings,
      });
    }

    return res.status(200).json({
      success: true,
      count: inMemoryBorrowings.length,
      data: inMemoryBorrowings,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Task 3 & Task 5: POST /api/v1/borrowings
 * Purpose: Create a new borrowing record
 * Status: 201 Created
 */
app.post('/api/v1/borrowings', async (req, res, next) => {
  try {
    let { memberId, bookId, memberName, bookTitle, borrowDate, returnDate, status } = req.body;

    if (!borrowDate) {
      const err = new Error('Borrow date is required');
      err.statusCode = 400;
      return next(err);
    }
    if (!returnDate) {
      const err = new Error('Return date is required');
      err.statusCode = 400;
      return next(err);
    }

    if (isMongoConnected) {
      // Resolve memberId if only memberName or email is given
      if (!memberId && memberName) {
        let member = await Member.findOne({ name: new RegExp('^' + memberName + '$', 'i') });
        if (!member) {
          member = await Member.create({
            name: memberName,
            email: `${memberName.toLowerCase().replace(/\s+/g, '.') || 'user'}_${Date.now()}@example.com`,
            department: 'Computer Science & Engineering',
          });
        }
        memberId = member._id;
      }

      // Resolve bookId if only bookTitle is given
      if (!bookId && bookTitle) {
        let book = await Book.findOne({ title: new RegExp(bookTitle, 'i') });
        if (!book) {
          book = await Book.create({
            title: bookTitle,
            author: 'Library Collection',
            category: 'General',
            available: false,
          });
        }
        bookId = book._id;
      }

      // Validate with Mongoose Borrowing model
      const newBorrowing = new Borrowing({
        memberId,
        bookId,
        borrowDate,
        returnDate,
        status: status || 'borrowed',
      });

      const savedBorrowing = await newBorrowing.save();
      const populated = await Borrowing.findById(savedBorrowing._id)
        .populate('memberId', 'name email department phone')
        .populate('bookId', 'title author category isbn available');

      return res.status(201).json({
        success: true,
        message: 'Borrowing record created successfully in MongoDB',
        data: populated,
      });
    }

    // In-memory validation
    if (!memberName && !memberId) {
      const err = new Error('Member information is required');
      err.statusCode = 400;
      return next(err);
    }
    if (!bookTitle && !bookId) {
      const err = new Error('Book information is required');
      err.statusCode = 400;
      return next(err);
    }

    const validStatuses = ['borrowed', 'returned', 'overdue'];
    const chosenStatus = status || 'borrowed';
    if (!validStatuses.includes(chosenStatus)) {
      const err = new Error(`${chosenStatus} is not a valid borrowing status. Allowed values: borrowed, returned, overdue`);
      err.statusCode = 400;
      return next(err);
    }

    const newRecord = {
      _id: 'borrow_' + Date.now(),
      id: String(inMemoryBorrowings.length + 1),
      memberName: memberName || 'Sample Member',
      bookTitle: bookTitle || 'Sample Book',
      memberId: memberId || 'mem_sample',
      bookId: bookId || 'book_sample',
      borrowDate,
      returnDate,
      status: chosenStatus,
    };
    inMemoryBorrowings.push(newRecord);

    res.status(201).json({
      success: true,
      message: 'Borrowing record created successfully',
      data: newRecord,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Task 5: Member endpoints (GET & POST)
 */
app.get('/api/v1/members', async (req, res, next) => {
  try {
    if (isMongoConnected) {
      const members = await Member.find();
      return res.status(200).json({ success: true, count: members.length, data: members });
    }
    res.status(200).json({ success: true, count: inMemoryMembers.length, data: inMemoryMembers });
  } catch (err) {
    next(err);
  }
});

app.post('/api/v1/members', async (req, res, next) => {
  try {
    const { name, email, phone, department } = req.body;

    if (isMongoConnected) {
      const newMember = new Member({ name, email, phone, department });
      const savedMember = await newMember.save();
      return res.status(201).json({
        success: true,
        message: 'Member created successfully in MongoDB',
        data: savedMember,
      });
    }

    if (!name || !email || !department) {
      const error = new Error('name, email, and department are required fields');
      error.statusCode = 400;
      return next(error);
    }

    const newMember = {
      _id: 'mem_' + Date.now(),
      id: String(inMemoryMembers.length + 1),
      name,
      email,
      phone: phone || '',
      department,
    };
    inMemoryMembers.push(newMember);

    res.status(201).json({
      success: true,
      message: 'Member created successfully (in-memory)',
      data: newMember,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Task 5: Validation Failure Demonstration Endpoint
 * Purpose: Demonstrates schema validation failure with structured JSON error response
 */
app.post('/api/v1/test-validation', async (req, res, next) => {
  try {
    const testDoc = new Book(req.body);
    await testDoc.validate();
    res.status(200).json({
      success: true,
      message: 'Validation passed successfully!',
      data: testDoc,
    });
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------
// Global Error Handling Middleware (Last middleware)
// -------------------------------------------------------------
app.use(errorHandler);

// -------------------------------------------------------------
// Start Server
// -------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`  Library Book Management Backend Server`);
  console.log(`  Candidate: 24DCE132 | Batch: B | Set: B`);
  console.log(`  Listening on: http://localhost:${PORT}`);
  console.log(`===================================================`);
});

module.exports = app;
