import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom';
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md';
import { Toaster, toast } from 'react-hot-toast';

const Spinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const formatCurrency = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

const AdminPropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    setLoading(true);
    try {
        const response = await api.get('/properties');
        setProperties(response.data);
    } catch (error) {
        console.error('Gagal mengambil properti:', error);
        toast.error('Gagal mengambil data properti.');
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Anda yakin ingin menghapus properti ini? Ini tidak bisa dibatalkan')) {
        try {
            await api.delete(`/admin/properties/${id}`);
            setProperties(properties.filter(prop => prop.id !== id));
            toast.success('Properti berhasil dihapus!');
        } catch (error) {
            console.error('Gagal menghapus properti:', error);
            toast.error('Gagal menghapus properti.');
        }
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
          Kelola Properti
        </h1>
        <Link
          to="/admin/properties/new"
          className="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <MdAdd className="mr-2 h-5 w-5" />
          Tambah Properti Baru
        </Link>
      </div>

      <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md">
        {loading ? (
          <Spinner />
        ) : properties.length === 0 ? (
          // Status Kosong
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            <p className="text-lg">Belum ada properti.</p>
            <p className="mt-2">Klik "Tambah Properti Baru" untuk memulai.</p>
          </div>
        ) : (
          // Kontainer Tabel agar responsif (bisa scroll horizontal di HP)
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              {/* Header Tabel */}
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Gambar
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Nama Properti
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Lokasi
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Harga
                  </th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Tindakan</span>
                  </th>
                </tr>
              </thead>
              
              {/* Body Tabel */}
              <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800 dark:divide-gray-700">
                {properties.map(prop => (
                  <tr key={prop.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
                    
                    {/* Kolom Gambar */}
                    <td className="px-6 py-4">
                      <img
                        className="h-10 w-16 rounded-md object-cover"
                        src={
                          prop.image_url
                            ? `http://localhost:8000/uploads/${prop.image_url}`
                            : 'https://via.placeholder.com/150/EEEEEE/888888?text=No+Image'
                        }
                        alt={prop.nama_properti}
                      />
                    </td>
                    
                    {/* Kolom Nama */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {prop.nama_properti}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {prop.category?.name || 'Uncategorized'}
                      </div>
                    </td>
                    
                    {/* Kolom Lokasi */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {prop.lokasi}
                    </td>
                    
                    {/* Kolom Harga */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {formatCurrency(prop.harga)}
                    </td>
                    
                    {/* Kolom Tindakan (Edit & Hapus) */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-3">
                        <Link
                          to={`/admin/properties/edit/${prop.id}`}
                          className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300"
                          title="Edit"
                        >
                          <MdEdit className="h-5 w-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(prop.id)}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                          title="Hapus"
                        >
                          <MdDelete className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
    
  )
}

export default AdminPropertiesPage
