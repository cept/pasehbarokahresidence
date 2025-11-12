const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Mulai proses seeding...');

  // 1. Buat Dummy Admin
  const hashedPassword = await bcrypt.hash('password123', 10);
  const admin = await prisma.user.create({
    data: {
      nama: 'Admin Paseh',
      email: 'admin@paseh.com',
      password: hashedPassword,
    },
  });
  console.log(`Berhasil membuat admin: ${admin.email}`);

  // 2. Buat Dummy Kategori
  const kategoriRumah = await prisma.category.create({
    data: { name: 'Rumah' },
  });

  const kategoriRuko = await prisma.category.create({
    data: { name: 'Ruko' },
  });
  
  console.log('Berhasil membuat kategori.');

  // 3. Buat Dummy Agen
  const agenBudi = await prisma.agent.create({
    data: {
      nama: 'Budi Santoso',
      email: 'budi@paseh.com',
      nomor_wa: '6281234567890',
    },
  });
  const agenCitra = await prisma.agent.create({
    data: {
      nama: 'Citra Lestari',
      email: 'citra@paseh.com',
      nomor_wa: '6281234567891',
    },
  });
  console.log('Berhasil membuat agen.');

  // 4. Buat Dummy Properti
  await prisma.property.create({
    data: {
      nama_properti: 'Cluster Harmoni Tipe 45',
      deskripsi: 'Rumah modern minimalis di lokasi strategis.',
      harga: 650000000,
      lokasi: 'Bandung Timur',
      kamar_tidur: 2,
      kamar_mandi: 1,
      luas_bangunan: 45,
      luas_tanah: 72,
      image_url: 'image1.jpg',
      category: { connect: { id: kategoriRumah.id } }, // Relasi ke Kategori
      agent: { connect: { id: agenBudi.id } }, // Relasi ke Agen
    },
  });

  await prisma.property.create({
    data: {
      nama_properti: 'Ruko Komersil Tiga Lantai',
      deskripsi: 'Ruko di pinggir jalan raya, cocok untuk usaha.',
      harga: 1200000000,
      lokasi: 'Bandung Kota',
      kamar_tidur: 1, // Anggap sebagai kantor
      kamar_mandi: 3,
      luas_bangunan: 150,
      luas_tanah: 60,
      image_url: 'image2.jpg',
      category: { connect: { id: kategoriRuko.id } },
      agent: { connect: { id: agenCitra.id } },
    },
  });

  await prisma.property.create({
    data: {
      nama_properti: 'Rumah Asri Tipe 90',
      deskripsi: 'Rumah luas dengan taman belakang.',
      harga: 850000000,
      lokasi: 'Bandung Selatan',
      kamar_tidur: 3,
      kamar_mandi: 2,
      luas_bangunan: 90,
      luas_tanah: 120,
      image_url: 'image3.jpg',
      category: { connect: { id: kategoriRumah.id } },
      agent: { connect: { id: agenBudi.id } },
    },
  });

  console.log('Berhasil membuat 3 properti dummy.');
  console.log('Seeding selesai.');
}

// Jalankan fungsi main
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });