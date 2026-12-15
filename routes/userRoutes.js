const express = require('express');
const { getUser } = require('../controllers/userController');

const router = express.Router();

// Route 2: User
router.get('/user', getUser);

module.exports = router;
