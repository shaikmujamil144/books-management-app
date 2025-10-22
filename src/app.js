const express = require('express');
const booksRoutes = require('./routes/books');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use('/api/books', booksRoutes);

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Books Management API',
        endpoints: {
            'GET /api/books': 'Get all books',
            'GET /api/books/:id': 'Get book by ID',
            'POST /api/books': 'Create a new book'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});