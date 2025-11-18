import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-emerald-900 dark:bg-gray-900 text-gray-300">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            
            {/* Kolom 1: Tentang Perusahaan */}
            <div>
              <h3 className="text-lg font-semibold text-white">Paseh Barokah Residence</h3>
              <p className="mt-4 text-sm text-gray-400">
                Membantu Anda menemukan properti impian dengan proses yang mudah,
                aman, dan terpercaya di lokasi terbaik.
              </p>
            </div>

            {/* Kolom 2: Link Cepat */}
            <div>
              <h3 className="text-lg font-semibold text-white">Link Cepat</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li><Link to="/properti" className="hover:text-white">Properti</Link></li>
                <li><Link to="/admin/login" className="hover:text-white">Admin Login</Link></li>
              </ul>
            </div>

            {/* Kolom 3: Hubungi Kami / Media Sosial */}
            <div>
              <h3 id='contact' className="text-lg font-semibold text-white">Hubungi Kami</h3>
              <div className="mt-4 flex space-x-6">
                <a 
                  href="mailto:email@creedaventus212@gmail.com" 
                  className="text-gray-400 hover:text-white"
                >
                  <span className="sr-only">Email</span>
                  <FaEnvelope className="h-6 w-6" />
                </a>
                <a 
                  href="https://www.instagram.com/pasehbarokahresidence.official/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <span className="sr-only">Instagram</span>
                  <FaInstagram className="h-6 w-6" />
                </a>
                <a 
                  href="https://wa.me/6283817332570"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <span className="sr-only">WhatsApp</span>
                  <FaWhatsapp className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Garis Bawah & Copyright */}
          <div className="mt-12 border-t border-secondary pt-8 text-center">
            <p className="text-sm text-secondary">
              &copy; {new Date().getFullYear()} Paseh Barokah Residence. Semua hak cipta dilindungi.
            </p>
          </div>
        </div>
    </footer>
  )
}

export default Footer