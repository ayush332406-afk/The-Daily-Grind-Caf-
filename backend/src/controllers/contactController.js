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

    // Check DB status - do not return fake success if DB write cannot occur
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
        message:
          'Our database is currently offline. Your message could not be saved to MongoDB. Please reach out via WhatsApp (+91 98765 43210) or configure MONGODB_URI.',
      });
    }

    const newContact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      subject: subject ? subject.trim() : 'General Café Enquiry',
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received and saved. We will get back to you shortly.',
      data: {
        id: newContact._id,
        name: newContact.name,
        email: newContact.email,
        createdAt: newContact.createdAt,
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
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
        message: 'MongoDB is currently not connected.',
        data: [],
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
