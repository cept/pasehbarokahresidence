import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import ContactForm from '../components/ContactForm'
import MortgageCalculator from '../components/MortgageCalculator'
import { FaWhatsapp } from 'react-icons/fa';
import { MdBed, MdBathtub, MdSquareFoot, MdLocationOn, MdHomeWork, MdPerson } from 'react-icons/md'

const Spinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
  </div>
);

const SpecItem = ({ icon, label, value }) => (
  <div className="flex flex-col items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-700 p-4 text-center">
    <div className="text-3xl text-emerald-600 dark:text-emerald-400">{icon}</div>
    <div className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">{value}</div>
    <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
  </div>
);

const DetailPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mainImage, setMainImage] = useState('');

  const formatHarga = (harga) => {
    if (!harga) return 'Harga tidak tersedia';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(harga);
  };

  useEffect(() => {
    const fetchPropertyById = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/properties/${id}`);
        setProperty(response.data);

        if (response.data && response.data.image_url) {
          setMainImage(response.data.image_url);
        }

      } catch (error) {
        console.error('Error mengambil data properti:', error);

      } finally {
        setLoading(false);
      }
    };

    fetchPropertyById();
  }, [id]);

  const handleWhatsAppClick = () => {
    let waNumber = property.agent.nomor_wa;
    // pastikan nomor WA berformat 62
    if (waNumber.startsWith('0')) {
      waNumber = '62' + waNumber.substring(1);
    }

    const propertyName = property.nama_properti;
    const message = `Halo, saya tertarik dengan properti "${propertyName}". Mohon info lebih lanjut, terima kasih.`;
    const encodedMessage = encodeURIComponent(message);
    const waLink = `https://wa.me/${waNumber}?text=${encodedMessage}`;

    window.open(waLink, '_blank');
  };

  if (loading) {
    return <Spinner />
  }

  if (!property) {
    return (
      <div className="py-24 text-center text-gray-600">
        Properti tidak ditemukan.
      </div>
    );
  }

  const hasMultipleImages = property.images && property.images.length > 1;

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Layout Utama: 2 kolom di desktop, 1 kolom di mobile */}
        <div className="flex flex-col lg:flex-row lg:gap-8">
          
          {/* ====== KOLOM UTAMA (Info Properti) ====== */}
          <main className="w-full lg:w-2/3">
            {/* Gambar Utama */}
            <div className="mb-6 rounded-xl shadow-2xl bg-gray-100 dark:bg-gray-800 p-2">
              {/* Gambar Utama yang Sedang Ditampilkan */}
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  // Gunakan state 'mainImage', fallback ke 'image_url'
                  src={`http://localhost:8000/uploads/${mainImage || property.image_url}`}
                  alt={property.nama_properti}
                  className="w-full h-auto object-cover aspect-video max-h-[500px] transition-all duration-300"
                />
              </div>

              {/* Thumbnail Gambar (Grid) */}
              {hasMultipleImages && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                  {/* Map dari array 'property.images' */}
                  {property.images.map((img) => (
                    <div 
                      key={img.id} 
                      className={`relative overflow-hidden rounded-lg cursor-pointer aspect-video border-2 transition-all duration-200
                        ${mainImage === img.url 
                          ? 'border-emerald-500 ring-2 ring-emerald-500' // Style aktif
                          : 'border-gray-300 hover:border-emerald-400 dark:border-gray-600 dark:hover:border-emerald-300' // Style non-aktif
                        }`
                      }
                      // Klik thumbnail akan mengubah gambar utama
                      onClick={() => setMainImage(img.url)}
                    >
                      <img
                        src={`http://localhost:8000/uploads/${img.url}`}
                        alt={`${property.nama_properti} thumbnail`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Judul, Harga, Lokasi */}
            <div className="rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                {property.nama_properti}
              </h1>
              <h2 className="mt-2 text-3xl font-semibold text-secondary dark:text-secondary">
                {formatHarga(property.harga)}
              </h2>
              <p className="mt-4 flex items-center text-lg text-gray-500 dark:text-gray-400">
                <MdLocationOn className="mr-2 h-5 w-5 shrink-0" />
                {property.lokasi}
              </p>
            </div>

            {/* Spesifikasi Grid */}
            <div className="my-8 rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Spesifikasi
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                <SpecItem icon={<MdBed />} label="Kamar Tidur" value={property.kamar_tidur} />
                <SpecItem icon={<MdBathtub />} label="Kamar Mandi" value={property.kamar_mandi} />
                <SpecItem icon={<MdSquareFoot />} label="Luas Bangunan" value={`${property.luas_bangunan} m²`} />
                <SpecItem icon={<MdSquareFoot />} label="Luas Tanah" value={`${property.luas_tanah} m²`} />
                <SpecItem icon={<MdHomeWork />} label="Tipe" value={property.category.name} />
              </div>
            </div>

            {/* Deskripsi */}
            <div className="my-8 rounded-lg bg-white dark:bg-gray-800 shadow-md p-6">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Deskripsi Properti
              </h3>
              {/* 'prose' adalah kelas Tailwind yang fantastis untuk styling teks */}
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300">
                <p>{property.deskripsi}</p>
              </div>
            </div>

            {/* Kalkulator KPR */}
            <div className="my-8">
              <MortgageCalculator hargaProperti={property.harga} />
            </div>
          </main>

          {/* ====== SIDEBAR (Agen & Kontak) ====== */}
          <aside className="w-full lg:w-1/3">
            {/* Wrapper 'sticky' untuk sidebar */}
            <div className="lg:sticky lg:top-24 space-y-6">
              
              {/* Kartu Agen */}
              <div className="rounded-lg bg-white dark:bg-gray-800 shadow-lg p-6">
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Agen yang Menangani
                </h4>
                <div className="flex items-center space-x-4 mb-5">
                  <div className="shrink-0 rounded-full bg-gray-200 p-3">
                    <MdPerson className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{property.agent.nama}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{property.agent.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full flex items-center justify-center rounded-md bg-green-500 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <FaWhatsapp className="mr-2 h-5 w-5" />
                  Chat Agen via WhatsApp
                </button>
              </div>

              {/* Kartu Form Kontak */}
              <div className="rounded-lg bg-white dark:bg-gray-800 shadow-lg p-6">
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Minta Info Lebih Lanjut
                </h4>
                <ContactForm propertyId={property.id} />
              </div>

            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default DetailPage
