import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast'; // Impor toast
import { MdArrowBack, MdSave, MdStar } from 'react-icons/md'; // Impor ikon

// Komponen Spinner untuk loading
const Spinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

// Kelas input standar untuk Tailwind
const inputClass = "block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:border-blue-500";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const AdminPropertyFormPage = () => {
    const [formData, setFormData] = useState({
        nama_properti: '',
        deskripsi: '',
        harga: '',
        lokasi: '',
        kamar_tidur: 0,
        kamar_mandi: 0,
        luas_bangunan: 0,
        luas_tanah: 0,
        categoryId: '',
        agentId: '',
    });

    const [categories, setCategories] = useState([]);
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(false); // Untuk submit form
    const [pageLoading, setPageLoading] = useState(false); // Untuk load data awal

    const [imageFiles, setImageFiles] = useState([]); // <-- Dari null menjadi []
    const [imagePreviews, setImagePreviews] = useState([]); // <-- State untuk multiple preview

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [selectedMainImageName, setSelectedMainImageName] = useState(null);

    // Fetch Kategori dan Agen
    useEffect(() => {
        const fetchDataForForm = async () => {
            try {
                const [catRes, agentRes] = await Promise.all([
                    api.get('/categories'),
                    api.get('/agents'),
                ]);
                setCategories(catRes.data);
                setAgents(agentRes.data);
            } catch (error) {
                console.error('Gagal mengambil data form', error);
                toast.error('Gagal memuat data kategori/agen.');
            }
        };
        fetchDataForForm();
    }, []);

    // Fetch data properti jika dalam mode edit
    useEffect(() => {
        if (isEditMode) {
            setPageLoading(true);
            api.get(`/properties/${id}`)
            .then(res => {
                setFormData({
                    ...res.data,
                    // Pastikan harga (BigInt) diubah jadi string untuk input
                    harga: res.data.harga.toString(), 
                });
                setSelectedMainImageName(res.data.image_url);
            })
            .catch(err => {
                console.error(err);
                toast.error('Gagal memuat data properti.');
            })
            .finally(() => setPageLoading(false));
        }
    }, [isEditMode, id]);

    // Handle perubahan file dan buat preview
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files); // Ubah FileList menjadi Array
        if (files.length > 10) {
            toast.error('Anda hanya bisa mengupload maksimal 10 gambar.');
            return;
        }
        
        setImageFiles(files); // Simpan array File object

        // Hapus preview lama (jika ada)
        imagePreviews.forEach(url => URL.revokeObjectURL(url));

        // Buat URL preview baru untuk setiap file
        const previewUrls = files.map(file => URL.createObjectURL(file));
        setImagePreviews(previewUrls);

        // --- PERUBAHAN 3: Set gambar utama default (gambar pertama) saat file baru dipilih ---
        if (files.length > 0) {
            setSelectedMainImageName(files[0].name); 
        } else {
            // Jika batal pilih file, set main image kembali ke data dari form (jika ada)
            setSelectedMainImageName(isEditMode ? formData.image_url : null);
        }
    };

    // Handle perubahan input teks/select
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Handle submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        
        // Append semua data teks
        Object.keys(formData).forEach(key => {
            // Jangan kirim 'images' (array) sebagai teks
            if (key !== 'images' && key !== 'image_url') { 
                data.append(key, formData[key]);
            }
        });

        // Loop dan append SEMUA file gambar baru
        if (imageFiles.length > 0) {
            for (let i = 0; i < imageFiles.length; i++) {
                // Nama key HARUS 'images' (plural) sesuai backend
                data.append('images', imageFiles[i]); 
            }
        }

        // (Backend akan menangani jika ini file lama atau file baru)
        if (selectedMainImageName) {
            data.append('mainImageFilename', selectedMainImageName);
        }

        const toastId = toast.loading('Menyimpan properti...');

        try {
            if (isEditMode) {
                await api.put(`/admin/properties/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Properti berhasil diperbarui!', { id: toastId });
            } else {
                await api.post('/admin/properties', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Properti berhasil ditambahkan!', { id: toastId });
            }

            setTimeout(() => navigate('/admin/properties'), 1500); // Beri waktu user membaca toast

        } catch (error) {
            toast.error(error.response?.data?.message || 'Terjadi kesalahan', { id: toastId });
            setLoading(false);
        }
    };

    // Tampilkan spinner jika data sedang dimuat (mode edit)
    if (pageLoading) {
        return <Spinner />;
    }

    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />
            
            {/* Header Halaman */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
                    {isEditMode ? 'Edit Properti' : 'Tambah Properti Baru'}
                </h1>
                <Link
                    to="/admin/properties"
                    className="flex items-center rounded-md bg-gray-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700"
                >
                    <MdArrowBack className="mr-2 h-5 w-5" />
                    Batal
                </Link>
            </div>

            {/* Form dalam Kartu */}
            <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
                <form onSubmit={handleSubmit}>
                    {/* Layout Grid Responsif */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Nama Properti */}
                        <div className="md:col-span-1">
                            <label htmlFor="nama_properti" className={labelClass}>Nama Properti</label>
                            <input type="text" name="nama_properti" id="nama_properti" value={formData.nama_properti} onChange={handleChange} className={inputClass} required />
                        </div>

                        {/* Harga */}
                        <div className="md:col-span-1">
                            <label htmlFor="harga" className={labelClass}>Harga (Rp)</label>
                            <input type="number" name="harga" id="harga" value={formData.harga} onChange={handleChange} className={inputClass} required placeholder="Contoh: 500000000" />
                        </div>

                        {/* Deskripsi */}
                        <div className="md:col-span-2">
                            <label htmlFor="deskripsi" className={labelClass}>Deskripsi</label>
                            <textarea name="deskripsi" id="deskripsi" value={formData.deskripsi} onChange={handleChange} rows="4" className={inputClass}></textarea>
                        </div>

                        {/* Lokasi */}
                        <div className="md:col-span-2">
                            <label htmlFor="lokasi" className={labelClass}>Lokasi</label>
                            <input type="text" name="lokasi" id="lokasi" value={formData.lokasi} onChange={handleChange} className={inputClass} required />
                        </div>

                        {/* Kamar Tidur */}
                        <div>
                            <label htmlFor="kamar_tidur" className={labelClass}>Kamar Tidur</label>
                            <input type="number" name="kamar_tidur" id="kamar_tidur" value={formData.kamar_tidur} onChange={handleChange} className={inputClass} />
                        </div>
                        
                        {/* Kamar Mandi */}
                        <div>
                            <label htmlFor="kamar_mandi" className={labelClass}>Kamar Mandi</label>
                            <input type="number" name="kamar_mandi" id="kamar_mandi" value={formData.kamar_mandi} onChange={handleChange} className={inputClass} />
                        </div>

                        {/* Luas Bangunan */}
                        <div>
                            <label htmlFor="luas_bangunan" className={labelClass}>Luas Bangunan (m²)</label>
                            <input type="number" name="luas_bangunan" id="luas_bangunan" value={formData.luas_bangunan} onChange={handleChange} className={inputClass} />
                        </div>
                        
                        {/* Luas Tanah */}
                        <div>
                            <label htmlFor="luas_tanah" className={labelClass}>Luas Tanah (m²)</label>
                            <input type="number" name="luas_tanah" id="luas_tanah" value={formData.luas_tanah} onChange={handleChange} className={inputClass} />
                        </div>

                        {/* Kategori */}
                        <div className="md:col-span-1">
                            <label htmlFor="categoryId" className={labelClass}>Kategori</label>
                            <select name="categoryId" id="categoryId" value={formData.categoryId} onChange={handleChange} className={inputClass} required>
                                <option value="">-- Pilih Kategori --</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        
                        {/* Agen */}
                        <div className="md:col-span-1">
                            <label htmlFor="agentId" className={labelClass}>Agen</label>
                            <select name="agentId" id="agentId" value={formData.agentId} onChange={handleChange} className={inputClass} required>
                                <option value="">-- Pilih Agen --</option>
                                {agents.map(agent => (
                                    <option key={agent.id} value={agent.id}>{agent.nama}</option>
                                ))}
                            </select>
                        </div>

                        {/* Upload Gambar */}
                        <div className="md:col-span-2">
                            <label className={labelClass}>Upload Gambar Galeri</label>
                            <input 
                                type="file" 
                                name="image" 
                                multiple
                                onChange={handleFileChange}
                                className="block p-2 w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                                accept="image/jpeg, image/png, image/jpg, image/webp"
                            />
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                {isEditMode ? 'Pilih gambar baru untuk MENGGANTI galeri lama.' : 'Anda bisa pilih lebih dari 1 gambar (maks 10).'}
                                <br/>
                                <strong className='text-blue-600'>Klik pada preview di bawah untuk memilih Gambar Utama (Thumbnail).</strong>
                            </p>
                        </div>

                        {/* Preview Gambar */}
                        <div className="md:col-span-2">
                            <label className={labelClass}>Preview Galeri Gambar</label>
                            <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                                
                                {/* 1. Tampilkan PREVIEW gambar BARU */}
                                {imagePreviews.length > 0 && (
                                    imagePreviews.map((previewUrl, index) => {
                                        const filename = imageFiles[index].name;
                                        // --- PERUBAHAN 5: Cek apakah gambar ini yang dipilih ---
                                        const isSelected = selectedMainImageName === filename;
                                        
                                        return (
                                            <div 
                                                key={index} 
                                                // --- PERUBAHAN 6: Tambah onClick ---
                                                onClick={() => setSelectedMainImageName(filename)}
                                                className={`relative aspect-video rounded-lg overflow-hidden border-2 cursor-pointer
                                                    ${isSelected ? 'border-blue-500 ring-2 ring-blue-500' : 'border-gray-200 hover:border-blue-400'}
                                                `}
                                            >
                                                <img src={previewUrl} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                                                {/* --- PERUBAHAN 7: Tampilkan ikon jika dipilih --- */}
                                                {isSelected && (
                                                    <span className="absolute top-1 left-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded flex items-center">
                                                        <MdStar className="mr-1 h-3 w-3" /> Utama
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })
                                )}

                                {/* 2. Tampilkan gambar LAMA (jika mode edit & tidak ada file baru dipilih) */}
                                {isEditMode && imagePreviews.length === 0 && formData.images && (
                                    formData.images.map((img) => {
                                      const isSelected = selectedMainImageName === img.url;
                                      return (
                                        <div 
                                          key={img.id} 
                                          onClick={() => setSelectedMainImageName(img.url)}
                                          className={`relative aspect-video rounded-lg overflow-hidden border-2 cursor-pointer
                                                    ${isSelected ? 'border-blue-500 ring-2 ring-blue-500' : 'border-gray-200 hover:border-blue-400'}
                                                `}
                                        >
                                            <img 
                                                src={`http://localhost:8000/uploads/${img.url}`} 
                                                alt={formData.nama_properti}
                                                className="w-full h-full object-cover"
                                            />
                                            {/* --- PERUBAHAN 7 (Lagi): Tampilkan ikon jika dipilih --- */}
                                            {isSelected && (
                                                <span className="absolute top-1 left-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded flex items-center">
                                                    <MdStar className="mr-1 h-3 w-3" /> Utama
                                                </span>
                                            )}
                                        </div>
                                      );
                                    })
                                )}

                                {/* 3. Placeholder jika tidak ada gambar sama sekali */}
                                {imagePreviews.length === 0 && (!formData.images || formData.images.length === 0) && (
                                    <div className="w-full aspect-video flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-400 text-sm">
                                        Pilih gambar...
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Tombol Submit */}
                        <div className="md:col-span-2 flex justify-end">
                            <button 
                                type="submit" 
                                disabled={loading} 
                                className="flex items-center justify-center rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
                            >
                                <MdSave className="mr-2 h-5 w-5" />
                                {loading ? 'Menyimpan...' : (isEditMode ? 'Perbarui Properti' : 'Tambah Properti')}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AdminPropertyFormPage;