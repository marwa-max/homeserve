const express = require('express');
const {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
} = require('../controllers/service.controller');
const { authMiddleware, providerMiddleware } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getServiceById);

router.post('/', authMiddleware, providerMiddleware, createService);
router.put('/:id', authMiddleware, providerMiddleware, updateService);
router.delete('/:id', authMiddleware, providerMiddleware, deleteService);

module.exports = router;