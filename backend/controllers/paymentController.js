const Payment = require('../models/Payment');

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({ path: 'residentId', populate: { path: 'userId', select: 'name email' } })
      .populate('apartmentId');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch payments', error: error.message });
  }
};

exports.getPaymentsByResident = async (req, res) => {
  try {
    const payments = await Payment.find({ residentId: req.params.residentId })
      .populate({ path: 'residentId', populate: { path: 'userId', select: 'name email' } })
      .populate('apartmentId');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch payments', error: error.message });
  }
};

exports.createPayment = async (req, res) => {
  try {
    const payment = new Payment(req.body);
    await payment.save();
    await payment.populate('residentId apartmentId');
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create payment', error: error.message });
  }
};

exports.updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('residentId apartmentId');
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update payment', error: error.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete payment', error: error.message });
  }
};
