const Apartment = require('../models/Apartment');

exports.getAllApartments = async (req, res) => {
  try {
    const apartments = await Apartment.find().populate('occupants');
    res.json(apartments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch apartments', error: error.message });
  }
};

exports.getApartmentById = async (req, res) => {
  try {
    const apartment = await Apartment.findById(req.params.id).populate('occupants');
    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found' });
    }
    res.json(apartment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch apartment', error: error.message });
  }
};

exports.createApartment = async (req, res) => {
  try {
    const apartment = new Apartment(req.body);
    await apartment.save();
    res.status(201).json(apartment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create apartment', error: error.message });
  }
};

exports.updateApartment = async (req, res) => {
  try {
    const apartment = await Apartment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found' });
    }
    res.json(apartment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update apartment', error: error.message });
  }
};

exports.deleteApartment = async (req, res) => {
  try {
    const apartment = await Apartment.findByIdAndDelete(req.params.id);
    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found' });
    }
    res.json({ message: 'Apartment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete apartment', error: error.message });
  }
};
