import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MdDashboard, MdOutlineBusinessCenter, MdOutlineMail, MdPersonOutline, MdOutlineCategory, MdPeopleOutline } from 'react-icons/md'
import { HiX } from 'react-icons/hi'

const AdminSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const { pathname } = location;

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: MdDashboard },
    { name: 'Properties', href: '/admin/properties', icon: MdOutlineBusinessCenter },
    { name: 'Inquiries', href: '/admin/inquiries', icon: MdOutlineMail },
    { name: 'Categories', href: '/admin/categories', icon: MdOutlineCategory },
    { name: 'Agents', href: '/admin/agents', icon: MdPeopleOutline },
  ];

  return (
    <>
        <div
            className={`fixed inset-0 z-40 bg-gray-900 bg-opacity-75 transition-opacity duration-300 ease-linear lg:hidden ${
            sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setSidebarOpen(false)}
        > 

        </div>

        <aside
            className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto bg-slate-800 text-gray-200 transition-transform duration-300 ease-in-out transform lg:translate-x-0 lg:static lg:inset-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
            {/* Header Sidebar */}
            <div className="flex items-center justify-between p-6">
                <Link to="/" className="text-2xl font-bold text-white">
                Admin Panel
                </Link>
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden text-gray-400 hover:text-white"
                >
                    <HiX className="h-6 w-6" />
                </button>
            </div>

            {/* Menu Navigasi */}
            <nav className="mt-5 flex-1 px-4">
                {navigation.map((item) => (
                <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center rounded-md px-3 py-3 text-sm font-medium transition-colors duration-150 ${
                    pathname === item.href
                        ? 'bg-slate-900 text-white'
                        : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                    }`}
                >
                    <item.icon
                        className={`mr-3 h-6 w-6 shrink-0 ${
                        pathname === item.href ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}
                        aria-hidden="true"
                    />
                    {item.name}
                </Link>
                ))}
            </nav>
        </aside>
    </>
  )
}

export default AdminSidebar