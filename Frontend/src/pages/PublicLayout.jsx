import React, {  } from 'react'
import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PublicLayout = () => {  

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">

      <Toaster 
        position="top-center" 
        reverseOrder={false}
        containerStyle={{
          zIndex: 9999,
        }}
      />
      
      {/* ====== HEADER / NAVIGASI ====== */}
      <Navbar />

      {/* ====== KONTEN UTAMA (Homepage, SearchPage, dll) ====== */}
      {/* flex-grow memastikan <main> mengisi ruang & mendorong footer ke bawah */}
      <main className="grow">
        {/* Outlet akan merender komponen halaman Anda (Homepage, dll.) */}
        <Outlet />
      </main>

      {/* ====== FOOTER ====== */}
      <Footer />
    </div>
  )
}

export default PublicLayout