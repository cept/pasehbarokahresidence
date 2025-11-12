const prisma = require('../prismaClient');
const fs = require('fs');
const path = require('path');

const deleteFile = (filename) => {
  if (filename && filename !== 'default.jpg') {
    const filePath = path.join(__dirname, '..', 'uploads', filename);
    fs.unlink(filePath, (err) => {
      if (err) console.error(`Gagal menghapus file ${filename}:`, err.message);
      else console.log(`Berhasil menghapus file ${filename}.`);
    });
  }
};

const getAllProperties = async (req, res) => {
    const { lokasi, harga_min, harga_max, categoryId } = req.query;
    const where = {};

    if (lokasi) {
        where.lokasi = {
            contains: lokasi,
            // mode: 'insensitive',
        };
    }

    if (harga_min) {
        where.harga = {
            ...where.harga,
            gte: BigInt(harga_min),
        };
    }

    if (harga_max) {
        where.harga = {
            ...where.harga,
            lte: BigInt(harga_max),
        };
    }

    if (categoryId) {
        where.categoryId = categoryId;
    }

    try {
        const properties = await prisma.property.findMany({
            where: where,
            include: {
                agent: true,
                category: true,
                images: true,
            },
        });
        res.status(200).json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getPropertyById = async (req, res) => {
    try {
        const { id } = req.params;
        const property = await prisma.property.findUnique({
            where: { id: id },
            include: {
                agent: true,
                category: true,
                images: true,
            },
        });

        if(!property) {
            return res.status(404).json({ message: 'Properti tidak ditemukan!' });
        }

        res.status(200).json(property);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProperty = async (req, res) => {
    const { id } = req.params;

    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    try {
        const propertyToDelete = await prisma.property.findUnique({
            where: { id: id },
            include: { images: true },
        });

        if (!propertyToDelete) {
            return res.status(404).json({ message: 'Properti tidak ditemukan' });
        }

        // Kumpulkan semua nama file yang akan dihapus
        const filesToDelete = [];
        // Tambahkan gambar utama
        filesToDelete.push(propertyToDelete.image_url); 
        // Tambahkan semua gambar galeri
        propertyToDelete.images.forEach(img => {
            filesToDelete.push(img.url);
        });
        // Buat daftarnya unik jika image_url ada di dalam images
        const uniqueFiles = [...new Set(filesToDelete)];

        await prisma.$transaction([
            prisma.inquiry.deleteMany({
                where: { propertyId: id },
            }),
            prisma.property.delete({
                where: { id: id },
            })
        ]);

        uniqueFiles.forEach(filename => {
            deleteFile(filename);
        });

        res.status(200).json({ message: 'Properti dan file terkait berhasil dihapus' });

    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Properti tidak ditemukan' });
        }
        res.status(500).json({ message: error.message });
    }
};

const createProperty = async (req, res) => {
    if (!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { 
        nama_properti, deskripsi, harga, lokasi, kamar_tidur, kamar_mandi, luas_bangunan, luas_tanah, categoryId, agentId, mainImageFilename
    } = req.body;

    if (!nama_properti || !harga || !lokasi || !categoryId || !agentId ) {
        return res.status(400).json({ message: 'Field wajib diisi' });
    }

    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: 'Minimal satu gambar properti wajib di-upload' });
    }

    // --- 2. Tentukan gambar utama secara dinamis ---
    let mainImageUrl;
    if (mainImageFilename) {
        // Cek apakah file yang dipilih ada di dalam file yang diupload
        const found = req.files.find(f => f.filename === mainImageFilename);
        if (found) {
            mainImageUrl = found.filename;
        } else {
            // Fallback: jika karena alasan aneh tidak ketemu, pakai yg pertama
            mainImageUrl = req.files[0].filename; 
        }
    } else {
        // Fallback: jika frontend tidak mengirim, pakai yg pertama
        mainImageUrl = req.files[0].filename; 
    }
    // Siapkan data untuk galeri (semua gambar)
    const galleryImagesData = req.files.map(file => {
        return { url: file.filename }; // Ini adalah data untuk model PropertyImage
    });

    try {
        const newProperty = await prisma.property.create({
            data: {
                nama_properti,
                deskripsi,
                harga: BigInt(harga),
                lokasi,
                kamar_tidur: parseInt(kamar_tidur) || 0,
                kamar_mandi: parseInt(kamar_mandi) || 0,
                luas_bangunan: parseInt(luas_bangunan) || 0,
                luas_tanah: parseInt(luas_tanah) || 0,
                categoryId,
                agentId,
                image_url: mainImageUrl,
                images: {
                    create: galleryImagesData, // Buat semua record galeri terkait
                },
            },
            include: {
                images: true // Kembalikan data properti baru DENGAN gambarnya
            }
        });
        res.status(201).json(newProperty);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const updateProperty = async (req, res) => {
    if(!req.user) {
        return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { id } = req.params;
    const {
        nama_properti, deskripsi, harga, lokasi, kamar_tidur, kamar_mandi, luas_bangunan, luas_tanah, categoryId, agentId, mainImageFilename
    } = req.body;

    // Siapkan data teks untuk di-update
    const dataToUpdate = {
        nama_properti,
        deskripsi,
        harga: BigInt(harga),
        lokasi,
        kamar_tidur: parseInt(kamar_tidur) || 0,
        kamar_mandi: parseInt(kamar_mandi) || 0,
        luas_bangunan: parseInt(luas_bangunan) || 0,
        luas_tanah: parseInt(luas_tanah) || 0,
        categoryId,
        agentId, 
    };

    try {
        if (req.files && req.files.length > 0) {
            
            // 1. Ambil data gambar LAMA untuk dihapus
            const oldProperty = await prisma.property.findUnique({
                where: { id: id },
                include: { images: true }
            });

            const filesToDelete = [];
            if (oldProperty) {
                // 1. Kumpulkan semua file lama
                filesToDelete.push(oldProperty.image_url);
                oldProperty.images.forEach(image => {
                    filesToDelete.push(image.url);
                });
            }

            // 2. Buat daftarnya unik
            const uniqueFilesToDelete = [...new Set(filesToDelete)];

            // 'mainImageFilename' akan berisi nama file BARU yang diupload
            let mainImageFile = req.files.find(f => f.filename === mainImageFilename);
            if (!mainImageFile) mainImageFile = req.files[0]; // Fallback
            dataToUpdate.image_url = mainImageFile.filename;

            // Siapkan data gambar BARU
            const newGalleryData = req.files.map(file => ({
                url: file.filename,
                propertyId: id, // Tautkan ke properti yang ada
            }));

            // 4. Lakukan transaksi: hapus lama, update properti, buat baru
            await prisma.$transaction([
                // Hapus semua record gambar galeri lama
                prisma.propertyImage.deleteMany({ where: { propertyId: id } }),
                // Update data teks & gambar utama
                prisma.property.update({
                    where: { id: id },
                    data: dataToUpdate
                }),
                // Buat semua record gambar galeri baru
                prisma.propertyImage.createMany({
                    data: newGalleryData
                })
            ]);

            // 5. Hapus file lama (sekarang sudah unik)
            uniqueFilesToDelete.forEach(filename => {
                deleteFile(filename);
            });

        } else {
            // Jika tidak ada file baru, update data teks saja
            // Cek jika user memilih gambar utama yang BERBEDA dari gambar LAMA
            if (mainImageFilename) {
                dataToUpdate.image_url = mainImageFilename; // Set gambar utama baru
            }
            
            await prisma.property.update({
                where: { id: id },
                data: dataToUpdate
            });
        }

        // Ambil data properti yang sudah ter-update (lengkap dengan relasi)
        const updatedProperty = await prisma.property.findUnique({
            where: { id: id },
            include: { agent: true, category: true, images: true }
        });

        res.status(200).json(updatedProperty);
        
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Properti tidak ditemukan' });
        }
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllProperties,
    getPropertyById,
    deleteProperty,
    createProperty,
    updateProperty
};
