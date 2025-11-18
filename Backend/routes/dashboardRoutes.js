const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getDashboardStats, getAnalyticsData } = require('../controllers/dashboardController');

router.use(authMiddleware);

router.get('/admin/stats', getDashboardStats)
router.get('/admin/analytics/visitors', getAnalyticsData);

module.exports = router;
