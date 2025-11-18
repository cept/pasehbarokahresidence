/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BsHouseDoor } from 'react-icons/bs'
import { MdOutlineStorefront, MdTrendingUp } from 'react-icons/md'
import videopbr from '../assets/videopbr.mp4'
import pbr1 from '../assets/pbr1.jpeg'
import pbr2 from '../assets/pbr2.jpeg'
import pbr3 from '../assets/pbr3.jpeg'
import pbr4 from '../assets/pbr4.jpeg'
import { motion } from "motion/react"

const heroSlides = [
  {
    type: 'video',
    url: videopbr,
    // poster: thumbVideopbr
  },
  {
    type: 'image',
    url: pbr1,
    alt: 'Rumah Paseh Barokah Residence 1'
  },
  {
    type: 'image',
    url: pbr2,
    alt: 'Rumah Paseh Barokah Residence 2'
  },
  {
    type: 'image',
    url: pbr3,
    alt: 'Rumah Paseh Barokah Residence 3'
  },
  {
    type: 'image',
    url: pbr4,
    alt: 'Rumah Paseh Barokah Residence 4'
  },
];

const Homepage = () => {

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 22000);
    return () => clearInterval(slideInterval);
  }, []);

  const features = [
  {
    title: "Dekat dengan Pintu Tol",
    description: "Hanya 5 menit untuk mengakses jalan tol Cisumdawu, akan mempermudah dan menghemat waktu tempuh perjalanan anda.",
  },
  {
    title: "Fasilitas Umum Lengkap",
    description: "Sekolahan (SD, SMP, SMK, Pesantren), Puskesmas, Rumah Sakit, Kantor Kecamatan, Pasar, dan POM Bensin tidak jauh dari lokasi.",
  },
  {
    title: "Akses Bandara Mudah",
    description: "Hanya butuh waktu 30 menit untuk mengakses Bandara Internasional Kertajati.",
  },
];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* ====== Hero Section ====== */}
      <div className="relative bg-linear-to-r from-emerald-900 to-emerald-600">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
          {/* Bagian Kiri */}
          <div className="px-6 pb-24 pt-8 sm:pb-32 lg:col-span-7 lg:px-0 lg:pb-56 lg:pt-28 xl:col-span-6">
            <motion.div 
              initial={{opacity: 0, y:0}}
              whileInView={{opacity: 1, y:0}}
              transition={{duration:0.5, delay:0.5}}
              viewport={{once:true}}
              className="mx-auto max-w-2xl lg:mx-0">
              <h1 className="mt-24 text-4xl font-bold tracking-tight text-white sm:mt-10 sm:text-6xl">
                Perumahan Komersil <br/>
                <span className="text-[#BA9B44]">Paseh Sumedang</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Wujudkan impian memiliki hunian nyaman dan strategis. 
                Kami adalah perusahaan yang bergerak di bidang konstruksi gedung dan real estat terpercaya.
              </p>
              <motion.div
                initial={{opacity: 0, y:0}}
                whileInView={{opacity: 1, y:0}}
                transition={{duration:0.7, delay:1}}
                viewport={{once:true}}
                className="mt-10 flex items-center gap-x-6">
                <Link
                  to="/properti"
                  className="rounded-md bg-[#BA9B44] px-3.5 py-3.5 text-sm font-semibold text-white shadow-sm hover:scale-105 hover:bg-[#BA9B44]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  Lihat Semua Properti
                </Link>
                <button 
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-sm font-semibold leading-6 text-white hover:text-gray-300 cursor-pointer"
                >
                  Hubungi Kami <span aria-hidden="true">→</span>
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Bagian Kanan */}
          <div className="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0">
            <div className="aspect-4/3 sm:aspect-video lg:aspect-auto w-full h-full bg-secondary lg:absolute lg:inset-0">
              
              {/* Render Slideshow */}
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {slide.type === 'image' ? (
                    <img
                      className="h-full w-full object-cover"
                      src={slide.url}
                      alt={slide.alt}
                    />
                  ) : (
                    <video
                      className="h-full w-full lg:object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      // poster={slide.poster}
                    >
                      <source src={slide.url} type="video/mp4" />
                    </video>
                  )}
                  
                  {/* Overlay Gradient (Opsional, agar transisi ke teks di kiri lebih halus di desktop) */}
                  <div className="hidden lg:block absolute inset-0 bg-linear-to-r from-emerald-900/90 via-emerald-900/20 to-transparent"></div>
                </div>
              ))}

              {/* Indikator Slide (Titik-titik) */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2 z-10">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 w-2 rounded-full transition-all ${
                      idx === currentSlide ? 'bg-white w-4' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>

            </div>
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
          <motion.div 
            initial={{opacity: 0, y:0}}
            whileInView={{opacity: 1, y:0}}
            transition={{duration:0.7, delay:0.7}}
            viewport={{once:true}}
            className="mx-auto mt-12 grid text-center max-w-2xl grid-cols-1 gap-x-20 gap-y-10 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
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
          </motion.div>
        </div>
      </div>
      
      {/* ====== Mengapa PBR Section ====== */}
      <div className="bg-white py-20 lg:py-18 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          {/* Judul Section */}
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-emerald-900 sm:text-4xl">
              Mengapa <span className="text-[#BA9B44]">Paseh Barokah Residence?</span>
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Keunggulan lokasi dan fasilitas yang kami tawarkan untuk kenyamanan hidup Anda.
            </p>
          </div>

          {/* Konten Timeline */}
          <motion.div 
            initial={{opacity: 0, y:0}}
            whileInView={{opacity: 1, y:0}}
            transition={{duration:0.7, delay:0.7}}
            viewport={{once:true}}
            className="mx-auto max-w-2xl">
            {features.map((feature, index) => (
              <div key={index} className="relative flex gap-x-8 pb-12 last:pb-0">
                
                <div className="absolute left-4 top-8 -bottom-4 flex w-0.5 justify-center">
                   {/* Tampilkan garis KECUALI di item terakhir */}
                   {index !== features.length - 1 && (
                    <div className="w-full bg-primary"></div>
                   )}
                </div>
                
                {/* === BULLET POINT (BOLA) === */}
                <div className="relative flex h-8 w-8 flex-none items-center justify-center z-10 bg-white"> 
                  <div className="h-8 w-8 rounded-full border-2 border-[#BA9B44] bg-white flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-[#BA9B44]"></div>
                  </div>
                </div>

                {/* === TEKS === */}
                <div className="flex-auto"> 
                  <h3 className="text-xl font-bold leading-7 text-emerald-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
      

    </div>
  )
}

export default Homepage
