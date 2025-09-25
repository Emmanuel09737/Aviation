const express = require('express');
const userController = require('../controller/userController');
const router = express.Router();


router.post('/create-user', userController.signUp);
router.post('/login-user', userController.login);
module.exports = router;