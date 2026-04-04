const express = require('express');
const { getAllResidents } = require('../controllers/residentController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, authorize(['Admin', 'Manager']), getAllResidents);

module.exports = router;
