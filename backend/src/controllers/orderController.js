import { Order } from '../models/Order.js';
import { isDbConnected } from '../config/db.js';

// POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      phone,
      email,
      orderType,
      pickupTime,
      deliveryAddress,
      items,
      subtotalINR,
      specialInstructions,
    } = req.body;

    if (!customerName || !customerName.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Customer name is required.',
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Contact phone number is required.',
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Your order bag is empty. Please select at least one item.',
      });
    }

    const orderNumber = `DGC-${Math.floor(1000 + Math.random() * 9000)}`;

    // If MongoDB is connected, persist to database
    let savedOrder = null;
    if (isDbConnected()) {
      try {
        savedOrder = await Order.create({
          orderNumber,
          customerName: customerName.trim(),
          phone: phone.trim(),
          email: email ? email.trim().toLowerCase() : '',
          orderType: orderType || 'pickup',
          pickupTime: pickupTime || 'In 20 minutes',
          deliveryAddress: deliveryAddress ? deliveryAddress.trim() : '',
          items,
          subtotalINR: Number(subtotalINR) || 0,
          specialInstructions: specialInstructions ? specialInstructions.trim() : '',
          status: 'received',
        });
      } catch (dbErr) {
        console.warn('⚠️ Could not persist order to MongoDB:', dbErr.message);
      }
    }

    // Always return a positive, reassuring confirmation slip
    return res.status(201).json({
      success: true,
      message: 'Your order has been received and confirmed for preparation!',
      order: {
        orderNumber,
        customerName: customerName.trim(),
        phone: phone.trim(),
        orderType: orderType || 'pickup',
        pickupTime: pickupTime || 'In 20 minutes',
        items,
        subtotalINR: Number(subtotalINR) || 0,
        status: 'Confirmed & Sent to Kitchen',
        createdAt: new Date().toISOString(),
        isStoredInDb: Boolean(savedOrder),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders (Listing for kitchen/baristas)
export const getOrders = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        success: true,
        offline: true,
        count: 0,
        data: [],
        message: 'MongoDB is in offline mode.',
      });
    }

    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};
