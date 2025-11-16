const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// All book routes are protected by the authMiddleware
router.use(authMiddleware);

// GET: Fetch all books for the logged-in user
router.get('/', bookController.getBooks);

// POST: Create a new book (with image upload)
router.post('/', upload.single('cover'), bookController.createBook);

// PUT: Update a book (with optional image upload)
router.put('/:id', upload.single('cover'), bookController.updateBook);

// DELETE: Delete a book
router.delete('/:id', bookController.deleteBook);

module.exports = router;