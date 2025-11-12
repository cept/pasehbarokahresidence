import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Toaster, toast } from 'react-hot-toast'
import { MdSave, MdLock, MdPerson } from 'react-icons/md'

const Spinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const inputClass = "block p-2 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:border-blue-500";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const AdminProfilePage = () => {
  const [profileData, setProfileData] = useState({
    nama: '',
    email: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [pageLoading, setPageLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    setPageLoading(true);
    api.get('/admin/profile') 
        .then(res => {
            setProfileData({
                nama: res.data.nama,
                email: res.data.email,
            });
        })
        .catch(err => {
            console.error(err);
            toast.error('Gagal memuat data profil.');
        })
        .finally(() => setPageLoading(false));
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };
  
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    const toastId = toast.loading('Menyimpan profil...');

    try {
        // Endpoint untuk update nama/email
        await api.put('/admin/profile', {
            nama: profileData.nama,
            email: profileData.email,
        });
        toast.success('Profil berhasil diperbarui!', { id: toastId });
    } catch (error) {
        toast.error(error.response?.data?.message || 'Gagal memperbarui profil.', { id: toastId });
    } finally {
        setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    // Validasi frontend sederhana
    if (passwordData.newPassword !== passwordData.confirmPassword) {
        toast.error('Password baru dan konfirmasi tidak cocok.');
        return;
    }
    if (!passwordData.currentPassword || !passwordData.newPassword) {
        toast.error('Harap isi semua kolom password.');
        return;
    }

    setPasswordLoading(true);
    const toastId = toast.loading('Mengubah password...');

    try {
        // Endpoint untuk update password
        // Backend harus memverifikasi currentPassword sebelum mengubah
        await api.put('/admin/password', {
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword,
        });
        toast.success('Password berhasil diubah!', { id: toastId });
        // Kosongkan field password setelah sukses
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
        toast.error(error.response?.data?.message || 'Gagal mengubah password. (Password lama salah?)', { id: toastId });
    } finally {
        setPasswordLoading(false);
    }
  };

  if (pageLoading) {
    return <Spinner />;
  }

  return (
    <>
        <Toaster position="top-center" reverseOrder={false} />
        
        {/* Header Halaman */}
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
                Profil Saya
            </h1>
        </div>

        {/* Layout Grid untuk dua kartu */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* --- KARTU 1: EDIT PROFIL --- */}
            <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <MdPerson className="mr-2 h-6 w-6" />
                    Edit Profil
                </h2>
                <form onSubmit={handleProfileSubmit} className="space-y-4">
                    {/* Nama */}
                    <div>
                        <label htmlFor="nama" className={labelClass}>Nama</label>
                        <input 
                            type="text" 
                            name="nama" 
                            id="nama" 
                            value={profileData.nama} 
                            onChange={handleProfileChange} 
                            className={inputClass} 
                            required 
                        />
                    </div>
                    {/* Email */}
                    <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            id="email" 
                            value={profileData.email} 
                            onChange={handleProfileChange} 
                            className={inputClass} 
                            required 
                        />
                    </div>
                    {/* Tombol Simpan Profil */}
                    <div className="flex justify-end pt-2">
                        <button 
                            type="submit" 
                            disabled={profileLoading} 
                            className="flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
                        >
                            <MdSave className="mr-2 h-5 w-5" />
                            {profileLoading ? 'Menyimpan...' : 'Simpan Profil'}
                        </button>
                    </div>
                </form>
            </div>

            {/* --- KARTU 2: UBAH PASSWORD --- */}
            <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <MdLock className="mr-2 h-6 w-6" />
                    Ubah Password
                </h2>
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    {/* Password Saat Ini */}
                    <div>
                        <label htmlFor="currentPassword" className={labelClass}>Password Saat Ini</label>
                        <input 
                            type="password" 
                            name="currentPassword" 
                            id="currentPassword" 
                            value={passwordData.currentPassword}
                            onChange={handlePasswordChange}
                            className={inputClass} 
                            required 
                        />
                    </div>
                    {/* Password Baru */}
                    <div>
                        <label htmlFor="newPassword" className={labelClass}>Password Baru</label>
                        <input 
                            type="password" 
                            name="newPassword" 
                            id="newPassword" 
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            className={inputClass} 
                            required 
                        />
                    </div>
                    {/* Konfirmasi Password Baru */}
                    <div>
                        <label htmlFor="confirmPassword" className={labelClass}>Konfirmasi Password Baru</label>
                        <input 
                            type="password" 
                            name="confirmPassword" 
                            id="confirmPassword" 
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            className={inputClass} 
                            required 
                        />
                    </div>
                    {/* Tombol Simpan Password */}
                    <div className="flex justify-end pt-2">
                        <button 
                            type="submit" 
                            disabled={passwordLoading} 
                            className="flex items-center justify-center rounded-md bg-gray-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            <MdSave className="mr-2 h-5 w-5" />
                            {passwordLoading ? 'Menyimpan...' : 'Ubah Password'}
                        </button>
                    </div>
                </form>
            </div>

        </div>
    </>
  )
}


export default AdminProfilePage