const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { register, login, getUser, updateProfile, getPublicProfile } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.get('/', auth, getUser);
router.put('/profile', auth, updateProfile);
router.get('/profile/:id', getPublicProfile);

module.exports = router;
