import React, { useEffect, useState } from 'react'
import { MdCalculate } from 'react-icons/md'

const inputClass = "block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

const MortgageCalculator = ({ hargaProperti }) => {
    const [harga, setHarga] = useState(hargaProperti || 0);
    const [dp, setDp] = useState(20);
    const [bunga, setBunga] = useState(6.5);
    const [tenor, setTenor] = useState(15);
    const [cicilan, setCicilan] = useState(0);

    const formatHarga = (harga) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(harga);
    };

    useEffect(() => {
        const hitungCicilan = () => {
            const nilaiDP = (harga * dp) / 100;
            const pokokPinjaman = harga - nilaiDP;
            const bungaBulanan = (bunga / 100) / 12;
            const jumlahBulan = tenor * 12;

            if (pokokPinjaman <= 0 || bungaBulanan <= 0 || jumlahBulan <= 0) {
                setCicilan(0);
                return;
            }

            const M = pokokPinjaman * ((bungaBulanan * Math.pow(1 + bungaBulanan, jumlahBulan)) / (Math.pow(1 + bungaBulanan, jumlahBulan) - 1));
            setCicilan(M);
        }

        hitungCicilan();
    }, [harga, dp, bunga, tenor]);

    useEffect(() => {
        setHarga(hargaProperti || 0);
    }, [hargaProperti]);

  return (
    <div className="rounded-lg bg-white dark:bg-gray-800 shadow-lg p-6">
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <MdCalculate className="mr-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            Simulasi Cicilan KPR
        </h3>

        {/* Layout Grid untuk input, responsif */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Harga Properti */}
            <div>
                <label htmlFor="hargaProperti" className={labelClass}>Harga Properti (Rp)</label>
                <input 
                    type="number" 
                    id="hargaProperti"
                    value={harga} 
                    onChange={(e) => setHarga(Number(e.target.value))} 
                    className={inputClass}
                />
            </div>

            {/* Input Uang Muka */}
            <div>
                <label htmlFor="dp" className={labelClass}>Uang Muka (%)</label>
                <input 
                    type="number"
                    id="dp"
                    value={dp} 
                    onChange={(e) => setDp(Number(e.target.value))} 
                    className={inputClass} 
                />
            </div>

            {/* Input Suku Bunga */}
            <div>
                <label htmlFor="bunga" className={labelClass}>Suku Bunga (% / tahun)</label>
                <input 
                    type="number" 
                    id="bunga"
                    step="0.1" 
                    value={bunga} 
                    onChange={(e) => setBunga(Number(e.target.value))} 
                    className={inputClass} 
                />
            </div>

            {/* Input Tenor */}
            <div>
                <label htmlFor="tenor" className={labelClass}>Tenor (Tahun)</label>
                <input 
                    type="number"
                    id="tenor"
                    value={tenor} 
                    onChange={(e) => setTenor(Number(e.target.value))} 
                    className={inputClass} 
                />
            </div>
        </div>

        {/* Tampilan Hasil Kalkulasi */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Estimasi Cicilan per Bulan
            </p>
            <p className="text-4xl font-bold text-secondary dark:text-secondary mt-2">
                {formatHarga(cicilan)}
            </p>
            <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                *Perhitungan ini adalah estimasi dan dapat berbeda sesuai kebijakan bank.
            </p>
        </div>
    </div>
  )
}

export default MortgageCalculator
