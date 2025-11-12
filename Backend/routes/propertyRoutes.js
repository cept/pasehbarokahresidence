const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { 
    getAllProperties, 
    getPropertyById,
    deleteProperty,
    createProperty,
    updateProperty
} = require('../controllers/propertyController');

router.get('/properties', getAllProperties);
router.get('/properties/:id', getPropertyById);
router.delete('/admin/properties/:id', authMiddleware, deleteProperty);
router.post('/admin/properties', authMiddleware, upload.array('images', 10), createProperty);
router.put('/admin/properties/:id', authMiddleware, upload.array('images', 10), updateProperty)

module.exports = router;
