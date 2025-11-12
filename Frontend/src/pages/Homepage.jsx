import React, { useEffect, useState } from 'react'
import api from '../services/api'
import PropertyCard from '../components/PropertyCard'
import { Link } from 'react-router-dom'
import { BsHouseDoor } from 'react-icons/bs'
import { MdOutlineStorefront, MdTrendingUp } from 'react-icons/md'

const Homepage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const response = await api.get('/properties');
        setProperties(response.data.slice(0, 3))

      } catch (error) {
        console.error('Error mengambil data properti:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return (
    <div className="bg-white">
      {/* ====== Hero Section ====== */}
      <div className="relative isolate overflow-hidden bg-linear-to-r from-emerald-800 to-emerald-600">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center sm:py-32 lg:px-8">
          {/* Judul Utama */}
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Perumahan Komersil <span className='bg-linear-to-r from-[#BA9B44] to-[#f6e1a0] bg-clip-text text-transparent'>Paseh Sumedang</span> 
          </h1>
          {/* Subjudul */}
          <p className="mt-6 text-lg leading-8 text-emerald-100">
            Kami adalah Perusahaan yang bergerak di bidang Kontruksi Gedung dan Real Estat.
          </p>
          {/* Tombol Call to Action (CTA) */}
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              to="/properti"
              className="rounded-md bg-secondary px-3.5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-secondary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Lihat Semua Properti
            </Link>
          </div>
        </div>
      </div>

      {/* ====== Produk Section ====== */}
      <div className="bg-white py-20 lg:py-18 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Judul Section */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
              Produk Kami
            </h2>
            <p className="mt-3 text-lg leading-8 text-gray-600">
              Pilihan properti dan investasi yang kami tawarkan untuk Anda.
            </p>
          </div>

          {/* Grid Container untuk Kartu Properti */}
          <div className="mx-auto mt-12 grid text-center max-w-2xl grid-cols-1 gap-x-20 gap-y-10 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                <BsHouseDoor className="h-8 w-8 text-blue-600 dark:text-blue-300" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                RUMAH
              </h3>
              <p className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">
                Type 36/72. dengan 2 kamar tidur, dapur, ruang tamu. dan dapat custom tata ruang.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <MdOutlineStorefront className="h-8 w-8 text-green-600 dark:text-green-300" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                RUKO
              </h3>
              <p className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">
                Type 36/60 langsung menghadap jalan raya Nasional Sumedang-Palimanan.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                <MdTrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-300" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                KAVLING
              </h3>
              <p className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">
                Juga sedia kavling dengan luas 72 meter tanah
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* ====== Properti Unggulan Section ====== */}
      <div className="bg-white py-20 lg:py-18 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Judul Section */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
              Properti Unggulan
            </h2>
            <p className="mt-3 text-lg leading-8 text-gray-600">
              Listing terbaru dan paling populer yang kami miliki saat ini.
            </p>
          </div>

          {/* Grid Container untuk Kartu Properti */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {loading ? (
              // Tampilan Loading
              <p className="text-center text-gray-500 col-span-3">
                Sedang memuat data...
              </p>
            ) : (
              // Render Kartu Properti
              properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))
            )}
          </div>
          <div className="mt-6 text-center">
            <a
              href="/properti"
              className="rounded-md text-secondary border-b hover:text-[#e1bd50] px-4 py-2.5 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 inline-block hover:scale-105"
            >
              Lihat Semua Properti..
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Homepage
