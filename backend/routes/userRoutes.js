const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/login', userController.login);
router.post('/register-initial-admin', userController.registerAdmin);
router.post('/reset-password', userController.resetPassword);

module.exports = router;
