import React, { useState } from 'react'
import api from '../services/api'
import { toast } from 'react-hot-toast'
import { MdSend } from 'react-icons/md'

const inputClass = "block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const ContactForm = ({ propertyId }) => {
    const [formData, setFormData] = useState({
        nama_customer: '',
        email: '',
        nomor_wa: '',
        pesan: '',
    });

    const [loading, setLoading] = useState(false);
    
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const toastId = toast.loading('Mengirim pesan...');

        try {
            await api.post('/inquiries', {
              ...formData,
              propertyId: propertyId,
            });

            toast.success('Pesan terkirim! Admin akan segera menghubungi Anda.', { id: toastId });
            setFormData({ nama_customer: '', email: '', nomor_wa: '', pesan: '' });
        } catch (error) {
            console.error('Error kirim inquiry:', error);
            toast.error(error.response?.data?.message || 'Gagal mengirim pesan. Coba lagi.', { id: toastId });
        } finally {
            setLoading(false);
        }
    };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">        
        <div>
          <label htmlFor="nama_customer" className={labelClass}>Nama Lengkap</label>
          <input
            type="text"
            id="nama_customer"
            name="nama_customer"
            value={formData.nama_customer}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
        
        <div>
          <label htmlFor="nomor_wa" className={labelClass}>Nomor WhatsApp</label>
          <input
            type="tel"
            id="nomor_wa"
            name="nomor_wa"
            value={formData.nomor_wa}
            onChange={handleChange}
            className={inputClass}
            placeholder="08123456789"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email (Opsional)</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        
        <div>
          <label htmlFor="pesan" className={labelClass}>Pesan (Opsional)</label>
          <textarea
            id="pesan"
            name="pesan"
            rows="3"
            value={formData.pesan}
            onChange={handleChange}
            className={inputClass}
            placeholder="Saya tertarik dengan properti ini..."
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center rounded-md bg-emerald-600 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:bg-emerald-400 disabled:cursor-not-allowed"
        >
          <MdSend className="mr-2 h-5 w-5" />
          {loading ? 'Mengirim...' : 'Kirim Pesan'}
        </button>
        
        {/* Hapus <p>{message}</p>, digantikan oleh Toaster */}
      </form>
    </>
  )
}

export default ContactForm
