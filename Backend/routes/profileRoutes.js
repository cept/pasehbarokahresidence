const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const { getProfile, updateProfile, updatePassword } = require('../controllers/profileController');

router.use(authMiddleware);

router.get('/admin/profile', getProfile);
router.put(
  '/admin/profile',
  [
    // Validasi input
    body('nama', 'Nama tidak boleh kosong').notEmpty(),
    body('email', 'Harap masukkan email yang valid').isEmail(),
  ],
  updateProfile
);

router.put(
  '/admin/password',
  [
    // Validasi input
    body('currentPassword', 'Password lama tidak boleh kosong').notEmpty(),
    body('newPassword', 'Password baru minimal 6 karakter').isLength({ min: 6 }),
  ],
  updatePassword
);

module.exports = router;
