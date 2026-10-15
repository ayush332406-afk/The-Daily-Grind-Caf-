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

    // Check DB status - honest response when MongoDB is not connected
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        offline: true,
        error: 'Database unavailable',
        message:
          'Online reservation database is currently not connected (MongoDB is not configured on this server). Online table storage is unavailable.',
        reservationData: {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          date,
          time,
          guests: guests || '2',
          seatingArea: seatingArea || 'Main Room (Sunlit)',
          notes: notes ? notes.trim() : '',
        },
      });
    }

    // Check for recent duplicate request in last 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const existing = await Reservation.findOne({
      name: name.trim(),
      date,
      time,
      createdAt: { $gte: fiveMinutesAgo },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        error: 'Duplicate request',
        message:
          'A reservation request with the same name, date, and time was just submitted. Please allow a few minutes for our team to review it.',
        data: {
          id: existing._id,
          status: existing.status,
        },
      });
    }

    const newReservation = await Reservation.create({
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

    return res.status(201).json({
      success: true,
      message:
        'Reservation request submitted successfully! Please note: your reservation is currently PENDING confirmation by the café staff.',
      data: {
        id: newReservation._id,
        name: newReservation.name,
        date: newReservation.date,
        time: newReservation.time,
        guests: newReservation.guests,
        status: newReservation.status,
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
      return res.status(503).json({
        success: false,
        offline: true,
        error: 'Database unavailable',
        message: 'MongoDB is currently not connected.',
        data: [],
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
