const MaintenanceRequest = require('../models/MaintenanceRequest');
const Resident = require('../models/Resident');

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find()
      .populate({ path: 'residentId', populate: { path: 'userId', select: 'name email' } })
      .populate('apartmentId')
      .populate('assignedTo');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch requests', error: error.message });
  }
};

exports.getRequestsByResident = async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find({ residentId: req.params.residentId })
      .populate({ path: 'residentId', populate: { path: 'userId', select: 'name email' } })
      .populate('apartmentId')
      .populate('assignedTo');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch requests', error: error.message });
  }
};

exports.createRequest = async (req, res) => {
  try {
    // Get resident info for the authenticated user
    const resident = await Resident.findOne({ userId: req.user.id });
    
    if (!resident) {
      return res.status(404).json({ message: 'Resident profile not found' });
    }

    // Auto-populate residentId and apartmentId from resident record
    const requestData = {
      ...req.body,
      residentId: resident._id,
      apartmentId: resident.apartmentId
    };

    const request = new MaintenanceRequest(requestData);
    await request.save();
    await request.populate('residentId apartmentId assignedTo');
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create request', error: error.message });
  }
};

exports.updateRequest = async (req, res) => {
  try {
    const request = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('residentId apartmentId assignedTo');
    
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update request', error: error.message });
  }
};

exports.deleteRequest = async (req, res) => {
  try {
    const request = await MaintenanceRequest.findByIdAndDelete(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete request', error: error.message });
  }
};
