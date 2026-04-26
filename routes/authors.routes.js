const express = require('express')
const router = express.Router()
const { Author, validateAuthors } = require('../models/Author')
const asyncHandler = require('express-async-handler')

/**
 * @description Get all author
 * @route  /api/author
 * @method GET
 * @access Public
 */
router.get('/', async (req, res) => {
    const authors = await Author.find();
    res.status(200).json({ message: 'successfully', data: authors })
})

/**
 * @description Get a single author
 * @route  /api/author/:id
 * @method GET
 * @access Public
 */
router.get('/:id', asyncHandler(
    async (req, res) => {
        const author = await Author.findById(req.params.id)
        res.status(200).json({ message: 'successfully', data: author })
    })
);

/**
 * @description Create a new author
 * @route  /api/author
 * @method POST
 * @access Public
 */
router.post('/', async (req, res) => {
    const { firstName, lastName, year } = req.body;
    const newAuthor = new Author({
        firstName,
        lastName,
        year
    });
    const savedAuthor = await newAuthor.save();
    const { error } = validateAuthors(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    res.status(201).json({ message: 'author created successfully', data: savedAuthor })
})

/**
 * @description update a author
 * @route  /api/author/:id
 * @method PUT
 * @access Public
 */
router.put('/:id', async (req, res) => {
    const setAuthor = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        year: req.body.year
    }
    const author = await Author.findByIdAndUpdate(req.params.id, { $set: setAuthor });
    const { error } = validateAuthors(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    return res.status(200).json({ message: 'author has been update ', data: author })

})

/**
 * @description delate a author
 * @route  /api/author/:id
 * @method delate
 * @access Public
 */
router.delete('/:id', async (req, res) => {
    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) {
        return res.status(400).json('not found author')
    } else {
        return res.status(200).json({ message: 'author has been deleted' })
    }
})









module.exports = router