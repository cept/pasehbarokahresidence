import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Toaster, toast } from 'react-hot-toast'
import { FaWhatsapp } from 'react-icons/fa'

const Spinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const AdminInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchInquiries = async () => {
        setLoading(true);
        try {
            const response = await api.get('/admin/inquiries');
            setInquiries(response.data);

        } catch (error) {
            console.error('Gagal mengambil inquiries:', error.message);
            toast.error('Gagal mengambil data inquiries.');
        } finally {
            setLoading(false);
        }
    };

    fetchInquiries();
  }, []);

  const getWaLink = (nomor) => {
    let nomorFormatted = nomor.startsWith('0') ? '62' + nomor.substring(1) : nomor;
    return `https://wa.me/${nomorFormatted}`;
  }

  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header Halaman */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
          Daftar Leads (Inquiries)
        </h1>
        {/* Anda bisa menambahkan filter atau search bar di sini nanti */}
      </div>

      {/* Konten Utama: Kartu yang berisi Tabel */}
      <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md">
        {loading ? (
          <Spinner />
        ) : inquiries.length === 0 ? (
          // Status Kosong
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            <p className="text-lg">Belum ada leads yang masuk.</p>
            <p className="mt-2">Data inquiries baru akan muncul di sini.</p>
          </div>
        ) : (
          // Kontainer Tabel agar responsif (bisa scroll horizontal di HP)
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              {/* Header Tabel */}
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Tanggal Masuk
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Properti yang Diminati
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Pesan
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                    Tindakan
                  </th>
                </tr>
              </thead>
              
              {/* Body Tabel */}
              <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800 dark:divide-gray-700">
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
                    
                    {/* Kolom Tanggal */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {formatTanggal(inq.createdAt)}
                    </td>
                    
                    {/* Kolom Customer */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {inq.nama_customer}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {inq.nomor_wa}
                      </div>
                    </td>
                    
                    {/* Kolom Properti */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {inq.property.nama_properti}
                    </td>
                    
                    {/* Kolom Pesan */}
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600 dark:text-gray-300 max-w-xs truncate" title={inq.pesan || '-'}>
                        {inq.pesan || '-'}
                      </p>
                    </td>
                    
                    {/* Kolom Tindakan (CTA) */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <a
                        href={getWaLink(inq.nomor_wa)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                      >
                        <FaWhatsapp className="h-4 w-4" />
                        Hubungi
                      </a>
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

export default AdminInquiriesPage
