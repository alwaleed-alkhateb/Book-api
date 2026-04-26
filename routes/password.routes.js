const express = require('express');
const router = express.Router()
const { forgetPassword, sendEmail, getResetPassword, resetPassword } = require('../controller/password.controller');
const { verifyTokenAndAuth } = require('../middlewares/tokenVerify')

router.route('/forget-password')
    .get(forgetPassword)

router.route('/send-Email/:id')
    .post(verifyTokenAndAuth, sendEmail)

router.route('/reset-password/:id')
    .post(verifyTokenAndAuth, resetPassword)






module.exports = router;