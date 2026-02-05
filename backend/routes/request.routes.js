const express = require('express');
const {
  createRequest,
  getMyRequests,
  getProviderRequests,
  updateRequestStatus,
} = require('../controllers/request.controller');
const { authMiddleware, providerMiddleware } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/my-requests', authMiddleware, getMyRequests);
router.get('/provider-requests', authMiddleware, providerMiddleware, getProviderRequests);

router.post('/', authMiddleware, createRequest);
router.put('/:id/status', authMiddleware, updateRequestStatus);

module.exports = router;