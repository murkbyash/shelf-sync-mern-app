const Book = require('../models/Book');
const fs = require('fs');
const path = require('path');

// GET: Fetch all books with pagination, filtering, sorting, and searching
exports.getBooks = async (req, res) => {
  try {
    const { search, status, sortBy, page = 1, limit = 8 } = req.query;
    
    // 1. Build the base query
    let query = { user: req.userId };

    // 2. Add search query
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }

    // 3. Add status filter
    if (status && status !== 'All') {
      query.status = status;
    }

    // 4. Build the sort object
    let sortOptions = {};
    if (sortBy === 'title_asc') sortOptions = { title: 1 };
    else if (sortBy === 'title_desc') sortOptions = { title: -1 };
    else if (sortBy === 'rating_asc') sortOptions = { rating: 1 };
    else if (sortBy === 'rating_desc') sortOptions = { rating: -1 };
    else sortOptions = { title: 1 }; // Default

    // 5. Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // 6. Execute query for books AND count total documents
    const books = await Book.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);
    
    // Get total number of books that match the filter
    const totalBooks = await Book.countDocuments(query);
    const totalPages = Math.ceil(totalBooks / limitNum);

    // 7. Send response
    res.json({
      books,
      totalPages,
      currentPage: pageNum,
      totalBooks,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- createBook (No changes) ---
exports.createBook = async (req, res) => {
  const { title, author, year, description, status, rating } = req.body;
  let coverPath;
  if (req.file) {
    coverPath = req.file.path.replace(/\\/g, "/");
  } else {
    coverPath = 'https://placehold.co/180x290/EEE/333?text=No+Cover';
  }
  const book = new Book({
    title, author, year, description, status, rating,
    cover: coverPath,
    user: req.userId 
  });
  try {
    const newBook = await book.save();
    console.log(`[+] BOOK ADDED: ${newBook.title} by user ${req.userId}`);
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// --- updateBook (No changes) ---
exports.updateBook = async (req, res) => {
  try {
    const { title, author, year, description, status, rating } = req.body;
    let updateData = { title, author, year, description, status, rating };
    if (req.file) {
      updateData.cover = req.file.path.replace(/\\/g, "/");
    }
    const updatedBook = await Book.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, 
      updateData, 
      { new: true }
    );
    if (!updatedBook) {
      return res.status(440).json({ message: 'Book not found or user not authorized.' });
    }
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// --- deleteBook (No changes) ---
exports.deleteBook = async (req, res) => {
  try {
    // 1. Find the book to get its cover path
    const book = await Book.findOne({ _id: req.params.id, user: req.userId });
    if (!book) {
      return res.status(404).json({ message: 'Book not found or user not authorized.' });
    }

    // 2. Check if the cover is a local file (not the placeholder)
    if (book.cover && !book.cover.startsWith('http')) {
      // Construct the full path to the file
      // path.join goes from current dir, up one ('..'), then to book.cover
      const filePath = path.join(__dirname, '..', book.cover);

      // 3. Delete the file from the server
      fs.unlink(filePath, (err) => {
        if (err) {
          // Log the error, but don't stop the process
          // The book will still be deleted from the DB
          console.error(`Failed to delete image file: ${filePath}`, err);
        } else {
          console.log(`[!] FILE DELETED: ${filePath}`);
        }
      });
    }

    // 4. Delete the book from the database
    await Book.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};