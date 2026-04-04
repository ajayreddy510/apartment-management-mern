const express = require('express');
const {
  getAllRequests,
  getRequestsByResident,
  createRequest,
  updateRequest,
  deleteRequest
} = require('../controllers/maintenanceController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllRequests);
router.get('/resident/:residentId', auth, getRequestsByResident);
router.post('/', auth, createRequest);
router.put('/:id', auth, updateRequest);
router.delete('/:id', auth, authorize(['Admin', 'Manager']), deleteRequest);

module.exports = router;
