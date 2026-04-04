const express = require('express');
const {
  getAllApartments,
  getApartmentById,
  createApartment,
  updateApartment,
  deleteApartment
} = require('../controllers/apartmentController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllApartments);
router.get('/:id', auth, getApartmentById);
router.post('/', auth, authorize(['Admin', 'Manager']), createApartment);
router.put('/:id', auth, authorize(['Admin', 'Manager']), updateApartment);
router.delete('/:id', auth, authorize(['Admin']), deleteApartment);

module.exports = router;
