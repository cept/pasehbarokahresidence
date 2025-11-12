const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getAllAgents, createAgent, updateAgent, deleteAgent, getAgentById } = require('../controllers/agentController');

router.get('/agents', getAllAgents);
router.get('/agents/:id', getAgentById);
router.post('/admin/agents', authMiddleware, createAgent);
router.put('/admin/agents/:id', authMiddleware, updateAgent);
router.delete('/admin/agents/:id', authMiddleware, deleteAgent);

module.exports = router;
