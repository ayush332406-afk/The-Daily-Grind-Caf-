import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  priceINR: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  options: { type: String, default: '' },
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    orderType: {
      type: String,
      enum: ['pickup', 'delivery'],
      default: 'pickup',
    },
    pickupTime: {
      type: String,
      default: 'In 20 minutes',
    },
    deliveryAddress: {
      type: String,
      default: '',
    },
    items: [orderItemSchema],
    subtotalINR: {
      type: Number,
      required: true,
    },
    specialInstructions: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['received', 'preparing', 'ready', 'completed'],
      default: 'received',
    },
  },
  {
    timestamps: true,
  }
);

export const Order = mongoose.model('Order', orderSchema);
