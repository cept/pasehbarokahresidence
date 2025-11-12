const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const prisma = require('../prismaClient');


const getProfile = async (req, res) => {
  res.status(200).json(req.user);
};

const updateProfile = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { nama, email } = req.body;
  // --- PENYESUAIAN ---
  // Dapatkan ID dari req.user (yang disediakan oleh middleware Anda)
  const userId = req.user.id; 

  try {
    // Cek jika email baru sudah digunakan
    if (email) {
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser && existingUser.id !== userId) {
        return res.status(400).json({ message: 'Email sudah digunakan' });
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        nama,
        email,
      },
      select: { // Selalu gunakan select untuk mengembalikan data aman
        id: true,
        nama: true,
        email: true,
      },
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

const updatePassword = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { currentPassword, newPassword } = req.body;
  // --- PENYESUAIAN ---
  // Dapatkan ID dari req.user
  const userId = req.user.id; 

  try {
    // Dapatkan data user (termasuk hash password)
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    // Bandingkan 'currentPassword'
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Password lama salah' });
    }

    // Hash password baru
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password di database
    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
      },
    });

    res.status(200).json({ message: 'Password berhasil diubah' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
    getProfile,
    updateProfile,
    updatePassword
}
