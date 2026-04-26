const express = require('express')
const router = express.Router()
const { Book, validateBook } = require('../models/Book')
const asyncHandler = require('express-async-handler')



/**
 * @description Get all books
 * @route  /api/books
 * @method GET
 * @access Public
 */
router.get('/', async (req, res) => {
    let books;
    const { minPrice, maxPrice } = req.query
    console.log(req.query);
    if (minPrice && maxPrice) {
        books = await Book.find({ price: { $gte: minPrice, $lte: maxPrice } });
    } else {
        books = await Book.find();
    }
    res.status(200).json({ message: 'successfully', data: books })
});

/**
 * @description Get a single book
 * @route  /api/books/:id
 * @method GET
 * @access Public
 */
router.get('/:id', asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
}));

/**
 * @description Create a new book
 * @route  /api/books
 * @method POST
 * @access Public
 */
router.post('/', asyncHandler(async (req, res) => {
    const { title, price } = req.body;
    const newBook = new Book({
        title,
        price
    });
    const saveBook = await newBook.save()
    const { error } = validateBook(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    res.status(201).json({ message: 'Book created successfully', data: saveBook })
}));

/**
 * @description update a book
 * @route  /api/books/:id
 * @method PUT
 * @access Public
 */
router.put('/:id', asyncHandler(async (req, res) => {
    const setBook = {
        title: req.body.title,
        author: req.body.author,
        price: req.body.price
    }
    const book = await Book.findByIdAndUpdate(req.params.id, { $set: setBook });
    const { error } = validateBook(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message });

    }
    if (!book) {
        return res.status(401).json({ message: 'book is not found ' })
    } else {
        return res.status(200).json({ message: 'book has been update ' })
    }

}));

/**
 * @description delate a book
 * @route  /api/books/:id
 * @method delate
 * @access Public
 */
router.delete('/:id', asyncHandler(async (req, res) => {
    const book = await Book.findOneAndDelete(req.params.id);
    if (!book) {
        return res.status(401).json({ message: 'book is not found ' })
    } else {
        return res.status(200).json({ message: 'book has been delate ' })
    }

}));




module.exports = router;
