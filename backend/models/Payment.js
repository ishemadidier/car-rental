const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  rentalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Rental', required: true },
  amount: { type: Number, required: true },
  paymentDate: { type: Date, required: true },
  method: { type: String, enum: ['cash', 'credit_card', 'debit_card', 'online'], default: 'cash' },
  status: { type: String, enum: ['pending', 'completed', 'refunded'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
