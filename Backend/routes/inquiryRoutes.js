const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { createInquiry, getAllInquiries } = require('../controllers/inquiryController');

router.post('/inquiries', createInquiry);
router.get('/admin/inquiries', authMiddleware, getAllInquiries);

module.exports = router;
