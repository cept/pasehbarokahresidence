import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api'; // Layanan API Anda

// 1. Buat Context
const AuthContext = createContext();

// 2. Buat Provider (komponen yang akan "membungkus" app Anda)
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fungsi untuk mengambil data profil saat app dimuat
    const fetchUserProfile = async () => {
      // Cek apakah token ada
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setIsLoading(false);
        return; // Tidak ada token, tidak perlu fetch
      }

      try {
        // Gunakan endpoint profil yang sudah Anda buat
        const response = await api.get('/admin/profile');
        setUser(response.data); // Simpan data pengguna di state
      } catch (error) {
        console.error('Gagal mengambil profil:', error);
        // Jika token tidak valid, hapus
        localStorage.removeItem('adminToken');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProfile();
  }, []); // [] = Hanya jalankan sekali saat mount

  // 3. Sediakan 'user', 'setUser', dan 'isLoading' ke semua komponen anak
  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {/* Tampilkan anak (app Anda) hanya setelah selesai loading */}
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

// 4. Buat hook kustom untuk mempermudah penggunaan context
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(AuthContext);
};
