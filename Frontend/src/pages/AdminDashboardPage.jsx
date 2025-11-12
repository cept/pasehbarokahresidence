import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Toaster, toast } from 'react-hot-toast';
import { 
  MdOutlineBusinessCenter, 
  MdOutlineMail, 
  MdPeopleOutline, 
  MdOutlineCategory 
} from 'react-icons/md';

const StatCard = ({ title, value, icon, bgColor, iconColor }) => (
  <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow-md transition-shadow duration-300 hover:shadow-xl">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
      </div>
      <div className={`rounded-full p-3 ${bgColor}`}>
        {React.cloneElement(icon, { className: `h-6 w-6 ${iconColor}` })}
      </div>
    </div>
  </div>
);

const Spinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const AdminDashboardPage = () => {

  const { user } = useAuth();
  const [stats, setStats] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } catch (error) {
        console.error('Gagal fetch stats:', error);
        toast.error('Gagal memuat statistik dashboard.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatValue = (value) => {
    if (value === null || value === undefined) return '0';
    return new Intl.NumberFormat('id-ID').format(value);
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header Halaman */}
      <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
        Selamat Datang, {user ? user.nama : 'Admin'}!
      </h1>
      
      {loading ? (
        <Spinner />
      ) : (
        <>
          {/* Grid untuk Kartu Statistik (Responsif) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            
            <StatCard 
              title="Total Properties" 
              value={formatValue(stats?.totalProperties)}
              bgColor="bg-blue-100 dark:bg-blue-900"
              iconColor="text-blue-600 dark:text-blue-300"
              icon={<MdOutlineBusinessCenter />} 
            />
            
            <StatCard 
              title="Total Inquiries" 
              value={formatValue(stats?.totalInquiries)}
              bgColor="bg-green-100 dark:bg-green-900"
              iconColor="text-green-600 dark:text-green-300"
              icon={<MdOutlineMail />} 
            />
            
            <StatCard 
              title="Total Agents" 
              value={formatValue(stats?.totalAgents)}
              bgColor="bg-indigo-100 dark:bg-indigo-900"
              iconColor="text-indigo-600 dark:text-indigo-300"
              icon={<MdPeopleOutline />} 
            />

            <StatCard 
              title="Categories" 
              value={formatValue(stats?.totalCategories)}
              bgColor="bg-pink-100 dark:bg-pink-900"
              iconColor="text-pink-600 dark:text-pink-300"
              icon={<MdOutlineCategory />} 
            />
          </div>

          {/* Area untuk Konten Lain (Chart, Tabel, dll) */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            
            {/* Placeholder untuk Chart */}
            <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow-md lg:col-span-2">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Property View Analytics
              </h2>
              <div className="h-80 rounded bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                <p className="text-gray-500">[Chart Placeholder]</p>
              </div>
            </div>

            {/* Placeholder untuk Aktivitas Terbaru */}
            <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow-md">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Recent Inquiries (7 Hari Terakhir)
              </h2>
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {/* Anda bisa map data di sini */}
                {stats?.recentInquiries && stats.recentInquiries.length > 0 ? (
                  stats.recentInquiries.map((inq) => (
                    <li key={inq.id} className="py-3">
                      <p className="font-medium text-gray-800 dark:text-white">{inq.nama_customer}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                      Inquiry for '{inq.property.nama_properti}'
                      </p>
                    </li>

                  ))
                ) : (
                  <li className="py-3 text-sm text-gray-500 dark:text-gray-400">
                    Tidak ada inquiries baru dalam 7 hari terakhir.
                  </li>
                )}

              </ul>
            </div>

          </div>
        </>
      )}
    </>
  )
}

export default AdminDashboardPage
