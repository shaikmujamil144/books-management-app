const books = require('../data/booksData');

// Get all books
const getAllBooks = (req, res) => {
    res.status(200).json({
        success: true,
        count: books.length,
        data: books
    });
};

// Get book by ID
const getBookById = (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    
    if (!book) {
        return res.status(404).json({
            success: false,
            message: 'Book not found'
        });
    }
    
    res.status(200).json({
        success: true,
        data: book
    });
};

// Create a new book
const createBook = (req, res) => {
    const { title, author, year } = req.body;
    
    if (!title || !author || !year) {
        return res.status(400).json({
            success: false,
            message: 'Please provide title, author, and year'
        });
    }
    
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        title,
        author,
        year: parseInt(year)
    };
    
    books.push(newBook);
    
    res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: newBook
    });
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook
};