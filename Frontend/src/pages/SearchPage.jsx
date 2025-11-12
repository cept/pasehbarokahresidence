import React, { useEffect, useState } from 'react'
import api from '../services/api'
import PropertyCard from '../components/PropertyCard'
import FilterPanel from '../components/FilterPanel'
import { toast } from 'react-hot-toast'

const Spinner = () => (
  <div className="flex justify-center items-center py-20">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const SearchPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    lokasi: '',
    harga_min: '',
    harga_max: '',
    categoryId: '',
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const cleanFilters = {};
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          cleanFilters[key] = filters[key];
        }
      });

      const response = await api.get('/properties', {
        params: cleanFilters
      });

      setProperties(response.data);

    } catch (error) {
      console.error('Error mengambil semua properti:', error);
      toast.error('Gagal mengambil data properti.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    fetchProperties();
  };

  return (
    <>
      {/* Container utama halaman */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Judul Halaman */}
        <h1 className="text-4xl font-bold tracking-tight text-secondary dark:text-white mb-12">
          Temukan Properti Pilihan Anda
        </h1>

        {/* Layout Utama: Sidebar (Filter) + Konten (Properti) */}
        <div className="flex flex-col lg:flex-row lg:gap-8">

          {/* Sidebar (Filter Panel) */}
          <aside className="w-full lg:w-1/4 mb-8 lg:mb-0">
            {/* lg:sticky -> Membuat filter menempel di layar desktop
              lg:top-24 -> Jarak dari atas (sesuaikan dengan tinggi header Anda)
              self-start -> Diperlukan agar sticky berfungsi
            */}
            <div className="lg:sticky lg:top-24 self-start rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800">
              <h2 className="text-2xl font-semibold text-primary dark:text-white mb-6">
                Filter Properti
              </h2>
              <FilterPanel 
                filters={filters}
                setFilters={setFilters}
                onSearch={handleSearch}
              />
            </div>
          </aside>
          
          {/* Konten Utama (Daftar Properti) */}
          <main className="w-full lg:w-3/4">
            {loading ? (
              <Spinner />
            ) : properties.length > 0 ? (
              // Grid Properti yang Responsif
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {properties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              // Tampilan jika properti tidak ditemukan
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 py-24 text-center">
                <p className="text-xl font-medium text-gray-900 dark:text-white">
                  Tidak Ada Properti Ditemukan
                </p>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                  Coba ubah kriteria filter Anda atau periksa kembali nanti.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  )
}

export default SearchPage
