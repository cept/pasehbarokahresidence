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

import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell 
} from 'recharts';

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

  const [analyticsData, setAnalyticsData] = useState([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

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

    const fetchAnalytics = async () => {
        setAnalyticsLoading(true);
        try {
            const res = await api.get('/admin/analytics/visitors');
            setAnalyticsData(res.data);
        } catch (error) {
            console.error('Gagal fetch analytics:', error);
            toast.error('Gagal memuat data pengunjung.');
        } finally {
            setAnalyticsLoading(false);
        }
    };

    fetchStats();
    fetchAnalytics();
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
                {analyticsLoading ? (
                  <div className="h-80 flex items-center justify-center">
                      <Spinner />
                  </div>
                ) : (
                  <div className="w-full min-w-0 bg-white dark:bg-gray-800 rounded-lg p-4">
                      <ResponsiveContainer width="100%" aspect={2.5}>
                        <BarChart
                            layout="vertical" // Bar Horizontal
                            data={analyticsData}
                            margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.2} />
                            
                            {/* YAxis menampilkan Nama Kota */}
                            <XAxis type="number" fontSize={12} />
                            <YAxis 
                              dataKey="name" 
                              type="category" 
                              width={100} // Beri ruang untuk nama kota yang panjang
                              fontSize={12} 
                              tick={{fill: '#6b7280'}} // Warna teks abu-abu
                            />
                            
                            <Tooltip 
                                cursor={{fill: 'transparent'}}
                                contentStyle={{ 
                                    backgroundColor: '#fff', 
                                    borderRadius: '8px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }} 
                            />
                            <Legend />
                            
                            {/* Bar Chart */}
                            <Bar 
                              dataKey="visitors" 
                              name="Jumlah Pengunjung" 
                              fill="#3b82f6" // Warna Biru
                              radius={[0, 4, 4, 0]} // Sudut membulat di ujung kanan
                              barSize={20} // Ketebalan batang
                            >
                              {/* Opsional: Membuat warna warni per kota */}
                              {analyticsData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'][index % 4]} />
                              ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              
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
