import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { Toaster, toast } from 'react-hot-toast'
import { MdAdd, MdEdit, MdDelete, MdPerson } from 'react-icons/md'

const Spinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const Avatar = () => (
  <div className="shrink-0 h-10 w-10">
    <span className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700">
      <MdPerson className="h-6 w-6 text-gray-400" />
    </span>
  </div>
);

const AdminAgentPage = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAgents = async () => {
    setLoading(true);
    try {
        const response = await api.get('/agents');
        setAgents(response.data);
    } catch (error) {
        console.error('Gagal mengambil agent:', error);
        toast.error('Gagal mengambil data agen.');
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Anda yakin ingin menghapus agent ini?')) {
        try {
            await api.delete(`/admin/agents/${id}`);
            setAgents(agents.filter(agent => agent.id !== id));
            toast.success('Agent berhasil dihapus!');
        } catch (error) {
            console.error('Gagal menghapus agent:', error);
            toast.error('Gagal menghapus agent.');
        }
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header Halaman: Judul dan Tombol "Tambah" */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
          Kelola Agen
        </h1>
        <Link
          to="/admin/agents/new"
          className="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <MdAdd className="mr-2 h-5 w-5" />
          Tambah Agen Baru
        </Link>
      </div>

      {/* Konten Utama: Kartu yang berisi Tabel */}
      <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md">
        {loading ? (
          <Spinner />
        ) : agents.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            <p className="text-lg">Belum ada agen terdaftar.</p>
            <p className="mt-2">Klik "Tambah Agen Baru" untuk memulai.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Nama Agen
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    No. Whatsapp
                  </th>
                  <th scope="col" className="relative px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Tindakan
                  </th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800 dark:divide-gray-700">
                {agents.map(agent => (
                  <tr key={agent.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
                    
                    {/* Kolom Nama (dengan Avatar Placeholder) */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        
                        {/* === PERUBAHAN DI SINI === */}
                        {/* Memanggil Avatar tanpa props 'src' atau 'alt' */}
                        <Avatar /> 

                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {agent.nama}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {agent.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    {/* Kolom No. Whatsapp */}
                    <td className="px-6 py-4 whitespace-notrap text-sm text-gray-500 dark:text-gray-400">
                      {agent.nomor_wa}
                    </td>

                    {/* Kolom Tindakan (Edit & Hapus) */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-3">
                        <Link
                          to={`/admin/agents/edit/${agent.id}`}
                          className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300"
                          title="Edit"
                        >
                          <MdEdit className="h-5 w-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(agent.id)}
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

export default AdminAgentPage