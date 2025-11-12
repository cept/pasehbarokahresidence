import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { MdOutlineLock, MdOutlineArrowBack } from 'react-icons/md';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);
    setMessage('Mencoba masuk...');

    try {
        const response = await axios.post('http://localhost:8000/api/auth/login', {
            email,
            password,
        });

        localStorage.setItem('adminToken', response.data.token);
        setIsLoading(false);
        setIsError(false);
        setMessage('Login berhasil! Mengalihkan...');

        setTimeout(() => {
          navigate('/admin/dashboard');
        }, 1000);

    } catch (error) {
        console.error('Login gagal:', error);
        setIsLoading(false);
        setIsError(true);
        setMessage(error.response?.data?.message || 'Email atau password salah.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
      
      {/* Kartu Login */}
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl dark:bg-gray-800">
        
        {/* Header Kartu: Ikon dan Judul */}
        <div className="text-center">
          <MdOutlineLock className="mx-auto h-12 w-12 text-blue-600 dark:text-blue-400" />
          <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            Admin Panel Login
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Masuk untuk mengelola properti Anda
          </p>
        </div>

        {/* Form Login */}
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          
          {/* Input Email */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Input Password */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-500"
              placeholder="••••••••"
            />
          </div>
          
          {/* Pesan Error atau Sukses */}
          {message && (
            <div 
              className={`rounded-md p-3 text-sm font-medium ${
                isError 
                ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200' 
                : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
              }`}
            >
              {message}
            </div>
          )}

          {/* Tombol Submit */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-400 dark:focus:ring-offset-gray-800"
            >
              {/* Menampilkan teks berbeda saat loading */}
              {isLoading ? 'Memverifikasi...' : 'Login'}
            </button>
          </div>
        </form>
        
        {/* Link Kembali ke Situs Publik */}
        <div className="mt-6 text-center">
          <Link 
            to="/" 
            className="flex items-center justify-center text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <MdOutlineArrowBack className="mr-1 h-4 w-4" />
            Kembali ke situs
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage
