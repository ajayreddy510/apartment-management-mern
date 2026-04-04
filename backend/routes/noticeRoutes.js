const express = require('express');
const {
  getAllNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice
} = require('../controllers/noticeController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllNotices);
router.get('/:id', auth, getNoticeById);
router.post('/', auth, authorize(['Admin', 'Manager']), createNotice);
router.put('/:id', auth, authorize(['Admin', 'Manager']), updateNotice);
router.delete('/:id', auth, authorize(['Admin']), deleteNotice);

module.exports = router;
