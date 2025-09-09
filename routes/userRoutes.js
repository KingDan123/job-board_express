const express = require('express');
const router = express.Router();
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const {registerUser,loginUser, viewUser, deleteUser}=require('../controllers/authController');
// User Registration
router.post('/register', registerUser);
//View all user
router.get('/view',viewUser);
// DELETE (cancel) of user
router.delete('/:id',deleteUser );
// User Login
router.post('/login',loginUser);

module.exports = router;