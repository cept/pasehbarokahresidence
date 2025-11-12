const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getDashboardStats } = require('../controllers/dashboardController');

router.use(authMiddleware);

router.get('/admin/stats', getDashboardStats)

module.exports = router;
