const Resident = require('../models/Resident');

exports.getAllResidents = async (req, res) => {
  try {
    const residents = await Resident.find()
      .populate('userId', 'name email role')
      .populate('apartmentId', 'apartmentNumber floor status');

    res.json(residents);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch residents', error: error.message });
  }
};
