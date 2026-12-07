const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  // ✅ Customer cha khara nav / phone - ata save honar
  customerName: { type: String, default: 'Customer' },
  customerPhone: { type: String, default: 'null' },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      // ✅ HECH NAVIN - Product cha nav ata save honar
      name: { type: String, default: 'Product' },
      productName: { type: String, default: '' },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      image: { type: String, default: '' }
    }
  ],
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Pending','Confirmed','Shipped','Delivered','Cancelled'], default: 'Pending' },
  address: { type: String, required: true },
  phone: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);