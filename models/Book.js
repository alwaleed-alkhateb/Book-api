const mongoose = require('mongoose');
const joi = require('joi');

const BooksSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 255
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
        required: true
    },
    price: {
        type: Number,
        required: true,
        trim: true,
    }
}, { timestamps: true })

// Validation function
function validateBook(book) {
    const schema = joi.object({
        title: joi.string().min(3).max(255).required(),
        author: joi.string().min(3).max(255).required(),
        price: joi.number().integer().min(1).max(9999).required()
    });
    return schema.validate(book);
}

const Book = mongoose.model('Book', BooksSchema)
module.exports = {
    Book,
    validateBook
}

