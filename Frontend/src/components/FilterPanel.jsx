import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { HiSearch, HiX } from 'react-icons/hi'

const inputClass = "block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const FilterPanel = ({ filters, setFilters, onSearch }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Gagal mengambil kategori:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prevFilters => ({
        ...prevFilters,
        [name]: value,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   onSearch();
  // }

  const handleReset = () => {
    setFilters({
      lokasi: '',
      harga_min: '',
      harga_max: '',
      categoryId: '',
    });
    // Kita panggil onSearch() setelah reset agar halaman langsung refresh
    // Panggil dalam timeout kecil agar state sempat ter-update
    setTimeout(onSearch, 0);
  };

  return (
    <div className="space-y-6">
      {/* Filter Lokasi */}
      <div>
        <label htmlFor="lokasi" className={labelClass}>
          Lokasi
        </label>
        <input
          type="text"
          name="lokasi"
          id="lokasi"
          value={filters.lokasi}
          onChange={handleChange}
          className={inputClass}
          placeholder="cth: Bandung, Jakarta"
        />
      </div>

      {/* Filter Kategori (Dinamis) */}
      <div>
        <label htmlFor="categoryId" className={labelClass}>
          Tipe Properti
        </label>
        <select
          name="categoryId"
          id="categoryId"
          value={filters.categoryId}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Semua Tipe</option>
          {/* Mapping data kategori dari API */}
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Filter Harga Minimum */}
      <div>
        <label htmlFor="harga_min" className={labelClass}>
          Harga Minimum (Rp)
        </label>
        <input
          type="number"
          name="harga_min"
          id="harga_min"
          value={filters.harga_min}
          onChange={handleChange}
          className={inputClass}
          placeholder="0"
          step="1000000"
        />
      </div>

      {/* Filter Harga Maksimum */}
      <div>
        <label htmlFor="harga_max" className={labelClass}>
          Harga Maksimum (Rp)
        </label>
        <input
          type="number"
          name="harga_max"
          id="harga_max"
          value={filters.harga_max}
          onChange={handleChange}
          className={inputClass}
          placeholder="Tanpa batas"
          step="1000000"
        />
      </div>

      {/* Tombol Aksi */}
      <div className="space-y-3 pt-4">
        <button
          onClick={onSearch}
          className="w-full flex justify-center items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          <HiSearch className="h-5 w-5 mr-2" />
          Cari Properti
        </button>
        <button
          onClick={handleReset}
          className="w-full flex justify-center items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
        >
          <HiX className="h-5 w-5 mr-2" />
          Reset Filter
        </button>
      </div>
    </div>
  )
}

export default FilterPanel
