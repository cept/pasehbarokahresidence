const prisma = require('../prismaClient');
const { BetaAnalyticsDataClient } = require('@google-analytics/data');
const path = require('path');

const analyticsClient = new BetaAnalyticsDataClient({
    keyFilename: path.join(__dirname, '../google-analytics-key.json'), 
});

const propertyId = '513326734';

const getDashboardStats = async (req, res) => {
    try {
        // new inquiries selama 7 hari
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const [
            totalProperties,
            totalInquiries,
            totalAgents,
            totalCategories,
            recentInquiries
        ] = await prisma.$transaction([
            prisma.property.count(),
            prisma.inquiry.count(),
            prisma.agent.count(),
            prisma.category.count(),
            prisma.inquiry.findMany({
                where: {
                    createdAt: {
                        gte: sevenDaysAgo,
                    },
                },
                take: 5,
                orderBy: {
                    createdAt: 'desc',
                },
                include: {
                    property: {
                        select: {
                            nama_properti: true,
                        },
                    },
                },
            }),
        ]);

        res.status(200).json({
            totalProperties,
            totalInquiries,
            totalAgents,
            totalCategories,
            recentInquiries,
        })

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

const getAnalyticsData = async (req, res) => {
    try {
        // Meminta data ke Google Analytics API
        const [response] = await analyticsClient.runReport({
            property: `properties/${propertyId}`,
            dateRanges: [
                {
                    startDate: '2025-01-01', // Ambil data 7 hari terakhir
                    endDate: 'today',
                },
            ],
            dimensions: [
                { name: 'city' }, // Kita butuh tanggal untuk sumbu X chart
            ],
            metrics: [
                { name: 'activeUsers' },       // Jumlah pengunjung (Line 1)
            ],
            orderBys: [
                {
                    desc: true,
                    metric: { metricName: 'activeUsers' }
                }
            ],
            limit: 10,
        });

        // Memformat data mentah dari Google agar mudah dibaca oleh Chart di Frontend
        const formattedData = response.rows.map(row => {
            return {
                name: row.dimensionValues[0].value, // Nama Kota (misal: Jakarta, Surabaya)
                visitors: parseInt(row.metricValues[0].value), // Jumlah Pengunjung
            };
        });

        res.status(200).json(formattedData);

    } catch (error) {
        console.error('Error fetching Google Analytics:', error);
        res.status(500).json({ 
            message: 'Gagal mengambil data analytics', 
            error: error.message 
        });
    }
};

module.exports = {
    getDashboardStats,
    getAnalyticsData,
};