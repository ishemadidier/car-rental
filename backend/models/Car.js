const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  model: { type: String, required: true },
  year: { type: Number, required: true },
  plateNumber: { type: String, required: true, unique: true },
  pricePerDay: { type: Number, required: true },
  status: { type: String, enum: ['available', 'rented', 'maintenance'], default: 'available' },
  imageURL: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
