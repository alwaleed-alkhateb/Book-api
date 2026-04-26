const express = require('express')
const router = express.Router()
const { User } = require('../models/User')
const { verifyTokenAndAuth, verifyAdmin, generateToken } = require('../middlewares/tokenVerify')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcryptjs')
const { UserLoggerValidate, UserValidate, UserUpdaterValidate } = require('../models/User')

const getallUsers = asyncHandler(async (req, res) => {
    let query = req.query;
    // const { page, limit } = (page.query, limit.query)
    let page = parseInt(query.page) || 1;
    let limit = parseInt(query.limit) || 1;
    let skip = (page - 1) * limit;
    const users = await User.find().select('-password').skip(skip).limit(limit);
    res.status(200).json({ message: 'successfully', data: users })
});

const registerUsers = asyncHandler(async (req, res) => {
    const { error } = UserValidate(req.body);
    if (error) { return res.status(400).json({ message: error.details[0].message }); }

    const check = await User.findOne({ email: req.body.email, username: req.body.username });
    if (check) { return res.status(400).json({ message: "this email or username already used " }) }

    const hashedPassword = await bcrypt.hash(req.body.password, await bcrypt.genSalt(10));

    const newUser = await User.create({ ...req.body, password: hashedPassword });
    res.status(201).json({ message: 'User created successfully', data: newUser.toObject() })
});

const loginUsers = asyncHandler(async (req, res) => {
    const { error } = UserLoggerValidate(req.body);
    const user = await User.findOne({ email: req.body.email });
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    if (!user) {
        return res.status(400).json({ message: " this email not found " })
    }

    const isPassword = await bcrypt.compare(req.body.password, user.password)
    if (!isPassword) {
        return res.status(400).json({ message: " password is invalid " })
    }
    const token = generateToken(user)
    res.status(200).json({ message: 'User login successfully', data: user, token })
})

const updateUsers = asyncHandler(async (req, res) => {
    const { error } = UserUpdaterValidate(req.body)
    if (error) { return res.status(400).json({ message: error.details[0].message }); }

    if (req.body.password) {
        req.body.password = await bcrypt.hash(req.body.password, 10);
    }

    const UpdateUser = await User.findByIdAndUpdate(req.params.id, { $set: { ...req.body } }, { new: true })
    return res.status(200).json({ message: 'User has been update ', data: UpdateUser })
});

const deleteUsers = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) { return res.status(400).json({ message: "user not found" }) }

    const deleteUser = await User.findByIdAndDelete(req.params.id)
    return res.status(200).json({ message: 'User has been deleted ', data: deleteUser })
});




module.exports = {
    getallUsers,
    registerUsers,
    loginUsers,
    updateUsers,
    deleteUsers
}