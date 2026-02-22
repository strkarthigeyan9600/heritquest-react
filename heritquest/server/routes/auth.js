const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { register, login, profile } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', [body('email').isEmail(), body('password').isLength({ min: 6 })], validate, register);
router.post('/login', [body('email').isEmail(), body('password').exists()], validate, login);
router.get('/profile', auth, profile);

module.exports = router;
