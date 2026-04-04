const express = require('express');
const { register, login, getProfile, updateProfile, getLoginHistory, getAllLoginHistory, logout } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', auth, logout);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/login-history', auth, getLoginHistory);
router.get('/all-login-history', auth, getAllLoginHistory);

module.exports = router;
