import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { HiMenuAlt1 } from 'react-icons/hi';
import { MdPerson, MdLogout } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

const AdminHeader = ({ sidebarOpen, setSidebarOpen }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const { user } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownRef]);
  
  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Tombol Hamburger (hanya mobile) */}
          <div className="lg:hidden">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <span className="sr-only">Open sidebar</span>
              <HiMenuAlt1 className="h-6 w-6" />
            </button>
          </div>

          {/* Spacer (mendorong item ke kanan) */}
          <div className="flex-1"></div>

          {/* Menu Profil */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center rounded-full bg-gray-100 dark:bg-gray-700 p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <MdPerson className="h-5 w-5" />
              <span className="ml-2 hidden text-sm font-medium md:block">
                {user ? user.nama : 'Admin'}
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="py-1">
                  <Link
                    to="/admin/profile" // Arahkan ke halaman profil jika ada
                    className="flex w-full items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={() => setDropdownOpen(false)} // Tutup dropdown
                  >
                    <MdPerson className="mr-3 h-5 w-5" />
                    Profile
                  </Link>
                  
                  {/* Tombol Logout */}
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <MdLogout className="mr-3 h-5 w-5" />
                    Logout
                  </button>
                </div>
              </div>
            )}

          </div>
          
        </div>
      </div>
    </header>
  )
}

export default AdminHeader