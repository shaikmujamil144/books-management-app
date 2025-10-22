const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook } = require('../controllers/booksController');

// GET all books
router.get('/', getAllBooks);

// GET book by ID
router.get('/:id', getBookById);

// POST create new book
router.post('/', createBook);

module.exports = router;