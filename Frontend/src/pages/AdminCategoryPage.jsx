import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { Toaster, toast } from 'react-hot-toast'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'

const Spinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const AdminCategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    setLoading(true);
    try {
        const response = await api.get('/categories');
        setCategories(response.data);
    } catch (error) {
        console.error('Gagal mengambil kategori:', error)
        toast.error('Gagal mengambil data kategori.');
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Anda yakin ingin menghapus kategori ini?')) {
        try {
            await api.delete(`/admin/categories/${id}`);
            setCategories(categories.filter(cat => cat.id !== id));
            toast.success('Kategori berhasil dihapus!');
        } catch (error) {
            console.error('Gagal menghapus kategori:', error);
            toast.error('Gagal menghapus kategori.');
        }
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header Halaman: Judul dan Tombol "Tambah" */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
          Kelola Kategori
        </h1>
        <Link
          to="/admin/categories/new"
          className="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <MdAdd className="mr-2 h-5 w-5" />
          Tambah Kategori Baru
        </Link>
      </div>

      {/* Konten Utama: Kartu yang berisi Tabel */}
      <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md">
        {loading ? (
          <Spinner />
        ) : categories.length === 0 ? (
          // Status Kosong
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            <p className="text-lg">Belum ada kategori.</p>
            <p className="mt-2">Klik "Tambah Kategori Baru" untuk memulai.</p>
          </div>
        ) : (
          // Kontainer Tabel
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              {/* Header Tabel */}
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Nama Kategori
                  </th>
                  <th scope="col" className="relative px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Tindakan
                  </th>
                </tr>
              </thead>
              
              {/* Body Tabel */}
              <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800 dark:divide-gray-700">
                {categories.map(cat => (
                  <tr key={cat.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
                    
                    {/* Kolom Nama Kategori */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {cat.name}
                      </div>
                    </td>
                    
                    {/* Kolom Tindakan (Edit & Hapus) */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-3">
                        <Link
                          to={`/admin/categories/edit/${cat.id}`}
                          className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300"
                          title="Edit"
                        >
                          <MdEdit className="h-5 w-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(cat.id)}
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

export default AdminCategoryPage