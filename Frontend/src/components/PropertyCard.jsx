import React from 'react'
import { Link } from 'react-router-dom'
import { MdBed, MdBathtub, MdSquareFoot, MdLocationOn } from 'react-icons/md'

const PropertyCard = ({ property }) => {
    const formatHarga = (harga) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(harga);
    };

  return (
    <Link 
        to={`/properti/${property.id}`} 
        className="block w-full"
    >
        {/* Ganti div dengan 'article' untuk semantik yang lebih baik */}
        <article className="flex flex-col h-full overflow-hidden rounded-xl bg-white shadow-md border border-gray-200 dark:bg-gray-800 dark:border-gray-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            
            {/* Gambar Properti */}
            <div className="relative">
                <img 
                    src={`http://localhost:8000/uploads/${property.image_url}`} 
                    alt={property.nama_properti}
                    // Gunakan aspect-ratio (16:9) agar seragam, bukan tinggi tetap
                    className="w-full h-auto object-cover aspect-video" 
                />
            </div>

            {/* Konten Teks */}
            <div className="flex flex-col grow p-6">
                
                {/* Badge Kategori */}
                <div className="mb-2">
                    <span className="inline-block rounded-full bg-emerald-100 text-primary px-3 py-1 text-xs font-semibold dark:bg-emerald-900 dark:text-emerald-200">
                        {property.category.name}
                    </span>
                </div>

                {/* Nama Properti */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 truncate">
                    {property.nama_properti}
                </h3>

                {/* Harga */}
                <p className="text-2xl font-bold text-secondary dark:text-secondary mb-3">
                    {formatHarga(property.harga)}
                </p>

                {/* Lokasi */}
                <p className="flex items-center text-sm text-gray-500 dark:text-gray-400 truncate">
                    <MdLocationOn className="mr-1 h-4 w-4 shrink-0" />
                    {property.lokasi}
                </p>

                {/* Spacer (mendorong spesifikasi ke bawah) */}
                <div className="grow"></div>

                {/* Spesifikasi (Kamar, dll) */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center" title="Kamar Tidur">
                            <MdBed className="mr-2 h-5 w-5 text-gray-500" />
                            {property.kamar_tidur}
                        </span>
                        <span className="flex items-center" title="Kamar Mandi">
                            <MdBathtub className="mr-2 h-5 w-5 text-gray-500" />
                            {property.kamar_mandi}
                        </span>
                        <span className="flex items-center" title="Luas Bangunan">
                            <MdSquareFoot className="mr-2 h-5 w-5 text-gray-500" />
                            {property.luas_bangunan} m²
                        </span>
                    </div>
                </div>
            </div>
        </article>
    </Link>
  )
}

export default PropertyCard
