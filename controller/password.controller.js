const asyncHandler = require('express-async-handler')
const { User } = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const { verifyTokenAndAuth } = require('../middlewares/tokenVerify')
const nodemailer = require("nodemailer");
const joi = require('joi')

function checkPassword(obj) {
    const schema = joi.object({
        password: joi.string().trim().min(8).max(265)
    })
    return schema.validate(obj)
}

const forgetPassword = asyncHandler((req, res) => {
    res.render('forget-password')
})

const sendEmail = asyncHandler(async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'Invalid Email' });

    const secret = process.env.JWT_SECRET + user.password;
    const token = jwt.sign({ id: user._id }, secret, { expiresIn: '10m' });
    const link = `http://localhost:3001/password/send-Email/${user._id}/${token}`;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.USER_EMAIL,
            pass: process.env.USER_PASS
        }
    });

    await transporter.sendMail({
        from: process.env.USER_EMAIL,
        to: user.email,
        subject: 'Password Reset WHM hack',
        text: `Link: ${link}`
    });

    res.status(200).json({ message: 'Email sent! Check your inbox' });
});

const resetPassword = asyncHandler(async (req, res) => {
    if (!req.body.password) { return res.status(400).json({ message: "place enter the password" }); }
    const { error } = checkPassword(req.body);
    if (error) { return res.status(400).json({ message: error.details[0].message }); }

    const user = await User.findById(req.params.id);
    if (!user) { return res.status(404).json({ message: "User not found" }); }

    const isSamePassword = await bcrypt.compare(req.body.password, user.password);
    if (isSamePassword) {
        return res.status(400).json({ message: "New password cannot be the same as the old password" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(req.body.password, salt);

    await user.save();
    res.status(200).json({ message: "Password reset successful" });
});

module.exports = {
    forgetPassword,
    sendEmail,
    resetPassword
}
