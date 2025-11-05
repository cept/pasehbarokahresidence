const prisma = require('../prismaClient');
const createInquiry = async (req, res) => {
    const { nama_customer, email, nomor_wa, pesan, propertyId } = req.body;

    if (!nama_customer || !nomor_wa || !propertyId) {
        return res.status(400).json({
            message: 'Nama, Nomor WA, dan ID Property wajib diisi',
        });
    }

    try {
        const newInquiry = await prisma.inquiry.create({
            data: {
                nama_customer: nama_customer,
                email: email,
                nomor_wa: nomor_wa,
                pesan: pesan,
                propertyId: propertyId,
            },
        });
        res.status(201).json({
            message: 'Inquiry berhasil dikirim',
            data: newInquiry,
        });

    } catch (error) {
        if (error.code === "P2003") {
            return res.status(404).json({ message: 'Properti tidak ditemukan' });
        }
        res.status(500).json({ message: error.message });
    }
};

const getAllInquiries = async (req, res) => {
    console.log('Admin yang mengakses:', req.user.email);
    try {
        const inquiries = await prisma.inquiry.findMany({
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                property: {
                    select: { nama_properti: true }
                }
            }
        });
        res.status(200).json(inquiries);

    } catch (error) {
        res.status(500).json({ mmessage: error.message });
    }
};

module.exports = {
    createInquiry,
    getAllInquiries,
};
