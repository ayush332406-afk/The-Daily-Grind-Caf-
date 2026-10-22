import { Contact } from '../models/Contact.js';
import { isDbConnected } from '../config/db.js';

// POST /api/contact
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate inputs
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Name is required.',
      });
    }

    if (!email || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Please provide a valid email address.',
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Message cannot be empty.',
      });
    }

    let savedContact = null;
    if (isDbConnected()) {
      try {
        savedContact = await Contact.create({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone ? phone.trim() : '',
          subject: subject ? subject.trim() : 'General Café Enquiry',
          message: message.trim(),
        });
      } catch (err) {
        console.warn('⚠️ Could not persist contact to MongoDB:', err.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received and confirmed. We will get back to you shortly.',
      data: {
        id: savedContact?._id || `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        createdAt: new Date().toISOString(),
        isStoredInDb: Boolean(savedContact),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/contact (Admin listing)
export const getContacts = async (req, res, next) => {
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

    const contacts = await Contact.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};
