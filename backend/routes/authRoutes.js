const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// POST: Register a new user
router.post('/register', authController.registerUser);

// POST: Login a user
router.post('/login', authController.loginUser);

module.exports = router;