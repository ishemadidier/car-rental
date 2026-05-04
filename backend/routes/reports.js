const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const Customer = require('../models/Customer');
const Rental = require('../models/Rental');
const Payment = require('../models/Payment');
const auth = require('../middleware/auth');

router.get('/dashboard', auth, async (req, res) => {
  try {
    const totalCars = await Car.countDocuments();
    const availableCars = await Car.countDocuments({ status: 'available' });
    const rentedCars = await Car.countDocuments({ status: 'rented' });
    const totalCustomers = await Customer.countDocuments();
    const activeRentals = await Rental.countDocuments({ status: 'active' });
    const completedRentals = await Rental.countDocuments({ status: 'completed' });

    const revenueResult = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    const recentRentals = await Rental.find().populate('carId').populate('customerId').sort({ createdAt: -1 }).limit(5);

    res.json({
      stats: { totalCars, availableCars, rentedCars, totalCustomers, activeRentals, completedRentals, totalRevenue },
      recentRentals
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/revenue', auth, async (req, res) => {
  try {
    const { period } = req.query;
    let groupBy;
    if (period === 'year') groupBy = { $dateToString: { format: '%Y', date: '$createdAt' } };
    else if (period === 'week') groupBy = { $dateToString: { format: '%Y-%U', date: '$createdAt' } };
    else groupBy = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };

    const revenueByPeriod = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: groupBy, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    const methodBreakdown = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: '$method', total: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);

    res.json({ revenueByPeriod, methodBreakdown });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/rental/:id/bill', auth, async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id).populate('carId').populate('customerId');
    if (!rental) return res.status(404).json({ message: 'Rental not found' });

    const payments = await Payment.find({ rentalId: req.params.id }).sort({ createdAt: 1 });

    const days = Math.ceil((new Date(rental.endDate) - new Date(rental.startDate)) / (1000 * 60 * 60 * 24));
    const bill = {
      rentalId: rental._id,
      customer: rental.customerId,
      car: rental.carId,
      startDate: rental.startDate,
      endDate: rental.endDate,
      days,
      pricePerDay: rental.carId.pricePerDay,
      totalAmount: rental.totalAmount,
      payments,
      generatedAt: new Date()
    };

    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
