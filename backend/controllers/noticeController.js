const Notice = require('../models/Notice');

exports.getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .populate('author')
      .populate('specificApartments')
      .sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notices', error: error.message });
  }
};

exports.getNoticeById = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id)
      .populate('author')
      .populate('specificApartments');
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notice', error: error.message });
  }
};

exports.createNotice = async (req, res) => {
  try {
    const notice = new Notice({
      ...req.body,
      author: req.user.id
    });
    await notice.save();
    await notice.populate('author specificApartments');
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create notice', error: error.message });
  }
};

exports.updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    ).populate('author specificApartments');
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update notice', error: error.message });
  }
};

exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete notice', error: error.message });
  }
};
