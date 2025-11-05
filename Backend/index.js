require('dotenv').config();
const express = require('express');
const cors = require('cors');

BigInt.prototype.toJSON = function() { return this.toString() };

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const propertyRoutes = require('./routes/propertyRoutes');
app.use('/api', propertyRoutes);

const inquiryRoutes = require('./routes/inquiryRoutes');
app.use('/api', inquiryRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api', authRoutes);

app.get('/api', (req, res) => {
    res.status(200).json({
        message: "Selamat Datang di API Paseh Barokah Residence"
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
