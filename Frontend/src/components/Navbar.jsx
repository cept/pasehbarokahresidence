import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import logo from '../assets/pbrlogo.webp';

const NavItem = ({ to, children, onClick }) => {
  const activeStyle = "text-primary font-semibold border-b-2 border-primary";
  const inactiveStyle = "text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white";
  
  // Untuk link di mobile dropdown
  if (onClick) {
    return (
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) => 
          `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-emerald-50 text-primary' : 'text-gray-700 hover:bg-gray-50'}`
        }
      >
        {children}
      </NavLink>
    );
  }

  // Untuk link di desktop header
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `py-2 text-sm font-medium transition-colors ${isActive ? activeStyle : inactiveStyle}`
      }
    >
      {children}
    </NavLink>
  );
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl font-medium bg-white/50 shadow-sm dark:bg-gray-800">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo */}
            <div className="shrink-0">
              <Link to="/" className="flex items-center">
                <img
                  className="h-10 w-auto" // Atur tinggi logo (misal: 32px), lebar akan otomatis
                  src={logo} // Gunakan logo yang sudah diimpor
                  alt="Paseh Barokah Logo" // Teks alternatif untuk aksesibilitas
                />
                {/* Beri jarak antara logo dan teks */}
                <span className="ml-3 text-2xl font-bold text-primary dark:text-primary">
                  Paseh Barokah
                </span>
              </Link>
            </div>

            {/* Navigasi Desktop */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/properti">Properti</NavItem>
              
            </div>

            {/* Tombol Hamburger (Mobile) */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={toggleMobileMenu}
                type="button"
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 dark:hover:bg-gray-700"
                aria-controls="mobile-menu"
                aria-expanded={isMobileMenuOpen}
              >
                <span className="sr-only">Buka menu</span>
                {isMobileMenuOpen ? (
                  <HiX className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <HiMenu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Menu Dropdown (Mobile) */}
        <div 
          className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} border-t border-gray-200 dark:border-gray-700`} 
          id="mobile-menu"
        >
          <div className="space-y-1 px-2 py-3 sm:px-3">
            <NavItem to="/" onClick={closeMobileMenu}>Home</NavItem>
            <NavItem to="/properti" onClick={closeMobileMenu}>Properti</NavItem>
          </div>
        </div>
    </header>
  )
}

export default Navbar