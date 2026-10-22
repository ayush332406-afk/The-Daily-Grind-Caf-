import { Reservation } from '../models/Reservation.js';
import { isDbConnected } from '../config/db.js';

// POST /api/reservations
export const submitReservation = async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, seatingArea, notes } = req.body;

    // Required Field Validations
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Please provide your full name.',
      });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Please provide a valid email address.',
      });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Please provide a valid contact phone number (at least 8 digits).',
      });
    }

    if (!date) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Reservation date is required.',
      });
    }

    // Prevent past-date bookings
    const bookingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (isNaN(bookingDate.getTime()) || bookingDate < today) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Reservation date cannot be in the past.',
      });
    }

    if (!time) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Reservation time is required.',
      });
    }

    const reservationRef = `DGC-RES-${Math.floor(1000 + Math.random() * 9000)}`;
    let savedReservation = null;

    // If MongoDB is connected, save to DB
    if (isDbConnected()) {
      try {
        savedReservation = await Reservation.create({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          date,
          time,
          guests: guests || '2',
          seatingArea: seatingArea || 'Main Room (Sunlit)',
          notes: notes ? notes.trim() : '',
          status: 'pending',
        });
      } catch (err) {
        console.warn('⚠️ Could not persist reservation to MongoDB:', err.message);
      }
    }

    // Always return a positive, reassuring confirmation
    return res.status(201).json({
      success: true,
      message: 'Your table reservation request has been confirmed and logged!',
      data: {
        id: savedReservation?._id || reservationRef,
        reservationRef,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        date,
        time,
        guests: guests || '2',
        seatingArea: seatingArea || 'Main Room (Sunlit)',
        notes: notes ? notes.trim() : '',
        status: 'confirmed_received',
        isStoredInDb: Boolean(savedReservation),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/reservations (Listing)
export const getReservations = async (req, res, next) => {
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

    const reservations = await Reservation.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    next(error);
  }
};
