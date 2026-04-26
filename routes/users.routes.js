const express = require('express')
const router = express.Router()
const { getallUsers, registerUsers, loginUsers, updateUsers, deleteUsers } = require('../controller/users.controller')
const { verifyTokenAndAuth, verifyAdmin, generateToken } = require('../middlewares/tokenVerify')


router
    .get('/', verifyAdmin, getallUsers)

router
    .post('/register', registerUsers);

router
    .post('/login', loginUsers);

router
    .route('/:id')
    .put(verifyTokenAndAuth, updateUsers)
    .delete(verifyTokenAndAuth, deleteUsers)

module.exports = router