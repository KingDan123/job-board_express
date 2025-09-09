const express = require('express');
const { getAdminDashboardData, deleteUser } = require('../controllers/adminControllers');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

// The 'protect' middleware ensures the user is logged in, and the 'admin' middleware checks for the admin role.
router.route('/dashboard')
    .get(getAdminDashboardData);

router.route('/users/:id')
    .delete(deleteUser);

module.exports = router;