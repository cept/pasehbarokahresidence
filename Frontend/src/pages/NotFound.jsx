import React from 'react'
import { Link } from 'react-router-dom';
import { MdErrorOutline } from 'react-icons/md';

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-center">
      <MdErrorOutline className="h-24 w-24 text-blue-500 mb-4" />
      <h1 className="text-6xl font-bold text-gray-800 dark:text-white mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md px-4">
        Maaf, halaman yang Anda cari tidak ada atau mungkin telah dipindahkan.
      </p>
      <Link
        to="/"
        className="rounded-md bg-blue-600 px-6 py-3 text-lg font-medium text-white shadow-md transition-colors hover:bg-blue-700"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}

export default NotFound