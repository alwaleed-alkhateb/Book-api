const mongoose = require('mongoose');

const schemaAuthor = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 255
    },
    lastName: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 255
    },
    year: {
        type: Number,
        required: true,
        min: 1900,
        max: 2023
    }
}, { timestamps: true })

function validateAuthors(author) {
    const schema = joi.object({
        firstName: joi.string().min(2).max(15).required(),
        lastName: joi.string().min(2).max(15).required(),
        year: joi.number().min(1900).max(2023).required()
    })
    return schema.validate(author)
}


const Author = mongoose.model('Author', schemaAuthor);
module.exports = { Author, validateAuthors };