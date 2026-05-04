const express = require('express');
const router = express.Router();
const Rental = require('../models/Rental');
const Car = require('../models/Car');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;
    const rentals = await Rental.find(query).populate('carId').populate('customerId').sort({ createdAt: -1 });
    res.json(rentals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id).populate('carId').populate('customerId');
    if (!rental) return res.status(404).json({ message: 'Rental not found' });
    res.json(rental);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { carId, customerId, startDate, endDate } = req.body;
    const car = await Car.findById(carId);
    if (!car || car.status !== 'available') return res.status(400).json({ message: 'Car is not available' });

    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    const totalAmount = days * car.pricePerDay;

    const rental = new Rental({ carId, customerId, startDate, endDate, totalAmount });
    await rental.save();

    car.status = 'rented';
    await car.save();

    const populatedRental = await Rental.findById(rental._id).populate('carId').populate('customerId');
    res.status(201).json(populatedRental);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const rental = await Rental.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('carId').populate('customerId');
    if (!rental) return res.status(404).json({ message: 'Rental not found' });
    res.json(rental);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id/return', auth, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id);
    if (!rental) return res.status(404).json({ message: 'Rental not found' });

    rental.status = 'completed';
    await rental.save();

    await Car.findByIdAndUpdate(rental.carId, { status: 'available' });

    const populatedRental = await Rental.findById(rental._id).populate('carId').populate('customerId');
    res.json(populatedRental);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const rental = await Rental.findByIdAndDelete(req.params.id);
    if (!rental) return res.status(404).json({ message: 'Rental not found' });
    await Car.findByIdAndUpdate(rental.carId, { status: 'available' });
    res.json({ message: 'Rental deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
