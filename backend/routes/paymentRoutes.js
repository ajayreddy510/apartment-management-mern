const express = require('express');
const {
  getAllPayments,
  getPaymentsByResident,
  createPayment,
  updatePayment,
  deletePayment
} = require('../controllers/paymentController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllPayments);
router.get('/resident/:residentId', auth, getPaymentsByResident);
router.post('/', auth, authorize(['Admin', 'Manager']), createPayment);
router.put('/:id', auth, authorize(['Admin', 'Manager']), updatePayment);
router.delete('/:id', auth, authorize(['Admin']), deletePayment);

module.exports = router;
