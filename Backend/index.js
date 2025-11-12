require('dotenv').config();
const express = require('express');
const cors = require('cors');

BigInt.prototype.toJSON = function() { return this.toString() };

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

const propertyRoutes = require('./routes/propertyRoutes');
app.use('/api', propertyRoutes);

const inquiryRoutes = require('./routes/inquiryRoutes');
app.use('/api', inquiryRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api', authRoutes);

const agentRoutes = require('./routes/agentRoutes');
app.use('/api', agentRoutes);

const categoryRoutes = require('./routes/categoryRoutes');
app.use('/api', categoryRoutes);

const profileRoutes = require('./routes/profileRoutes');
app.use('/api', profileRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/api', dashboardRoutes);

app.get('/api', (req, res) => {
    res.status(200).json({
        message: "Selamat Datang di API Paseh Barokah Residence"
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
