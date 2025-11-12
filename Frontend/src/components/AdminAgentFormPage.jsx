import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Toaster, toast } from 'react-hot-toast'
import { MdArrowBack, MdSave } from 'react-icons/md'

const Spinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const inputClass = "block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:border-blue-500";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const AdminAgentFormPage = () => {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        nomor_wa: '',
    });

    const [submitLoading, setSubmitLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    useEffect(() => {
        if (isEditMode) {
            setPageLoading(true);
            api.get(`/agents/${id}`)
            .then(res => {
                setFormData({
                    nama: res.data.nama || '',
                    email: res.data.email || '',
                    nomor_wa: res.data.nomor_wa || '',
                });
            })
            .catch(err => {
              console.error(err);
              toast.error('Gagal memuat data agen.');
            })
            .finally(() => setPageLoading(false));
        }
    }, [isEditMode, id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitLoading(true);

        const dataToSend = {
          nama: formData.nama,
          email: formData.email,
          nomor_wa: formData.nomor_wa,
        };

        const toastId = toast.loading('Menyimpan...');

        try {
            if (isEditMode) {
                await api.put(`/admin/agents/${id}`, dataToSend);
                toast.success('Agen berhasil diperbarui!', { id: toastId });
            } else {
                await api.post('/admin/agents', dataToSend);
                toast.success('Agen berhasil ditambahkan!', { id: toastId });
            }

            setTimeout(() => navigate('/admin/agents'), 1500);

        } catch (error) {
            toast.error(error.response?.data?.message || 'Terjadi kesalahan', { id: toastId });
            setSubmitLoading(false);
        }
    };

    if (pageLoading) {
        return <Spinner />;
    }

  return (
    <>
        <Toaster position="top-center" reverseOrder={false} />
        
        {/* Header Halaman */}
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
                {isEditMode ? 'Edit Agen' : 'Tambah Agen Baru'}
            </h1>
            <Link
                to="/admin/agents"
                className="flex items-center rounded-md bg-gray-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700"
            >
                <MdArrowBack className="mr-2 h-5 w-5" />
                Batal
            </Link>
        </div>

        {/* Form dalam Kartu */}
        <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
            {/* Bungkus form dengan max-w-lg agar tidak terlalu lebar */}
            <form onSubmit={handleSubmit} className="max-w-lg">
                {/* Layout grid untuk form */}
                <div className="grid grid-cols-1 gap-6">
                    
                    {/* Nama Agen */}
                    <div>
                        <label htmlFor="nama" className={labelClass}>Nama Agen</label>
                        <input 
                            type="text" 
                            name="nama" 
                            id="nama" 
                            value={formData.nama} 
                            onChange={handleChange} 
                            className={inputClass} 
                            required 
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            id="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            className={inputClass} 
                            required 
                        />
                    </div>

                    {/* Nomor Whatsapp */}
                    <div>
                        <label htmlFor="nomor_wa" className={labelClass}>Nomor Whatsapp</label>
                        <input 
                            type="tel" 
                            name="nomor_wa" 
                            id="nomor_wa" 
                            value={formData.nomor_wa} 
                            onChange={handleChange} 
                            className={inputClass} 
                            required 
                            placeholder="628123456789"
                        />
                    </div>
                </div>

                {/* Tombol Submit */}
                <div className="flex justify-start mt-6">
                    <button 
                        type="submit" 
                        disabled={submitLoading} 
                        className="flex items-center justify-center rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
                    >
                        <MdSave className="mr-2 h-5 w-5" />
                        {submitLoading ? 'Menyimpan...' : (isEditMode ? 'Perbarui Agen' : 'Tambah Agen')}
                    </button>
                </div>
            </form>
        </div>
    </>

  )
}

export default AdminAgentFormPage