import { MenuItem } from '../models/MenuItem.js';
import { isDbConnected } from '../config/db.js';

// GET /api/menu
export const getMenuItems = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
        message: 'MongoDB is currently not connected. Please set MONGODB_URI in your environment and run npm run seed.',
        data: [],
      });
    }

    const { category, featured } = req.query;
    const filter = { isAvailable: true };

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    const items = await MenuItem.find(filter).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/menu/:id
export const getMenuItemById = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
        message: 'MongoDB is currently not connected.',
      });
    }

    const { id } = req.params;
    // Check both MongoDB _id and custom itemId (e.g. item-cortado-velvet)
    const item = await MenuItem.findOne({
      $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { itemId: id }],
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: `Menu item with id "${id}" was not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/menu (Admin/Manager CRUD)
export const createMenuItem = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
        message: 'Cannot create menu item because MongoDB is not connected.',
      });
    }

    const {
      itemId,
      name,
      description,
      priceINR,
      category,
      categoryLabel,
      image,
      badge,
      isFeatured,
      notes,
    } = req.body;

    if (!name || !description || priceINR === undefined || !category || !image) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'name, description, priceINR, category, and image are required fields.',
      });
    }

    const generatedId =
      itemId || `item-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;

    const newItem = await MenuItem.create({
      itemId: generatedId,
      name,
      description,
      priceINR: Number(priceINR),
      category,
      categoryLabel,
      image,
      badge: badge || '',
      isFeatured: Boolean(isFeatured),
      notes: notes || '',
    });

    return res.status(201).json({
      success: true,
      message: 'Menu item created successfully.',
      data: newItem,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: 'Duplicate item',
        message: 'A menu item with this ID already exists.',
      });
    }
    next(error);
  }
};

// PUT /api/menu/:id
export const updateMenuItem = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
      });
    }

    const { id } = req.params;
    const updated = await MenuItem.findOneAndUpdate(
      { $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { itemId: id }] },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Menu item not found for update.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Menu item updated successfully.',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/menu/:id
export const deleteMenuItem = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        error: 'Database unavailable',
      });
    }

    const { id } = req.params;
    const deleted = await MenuItem.findOneAndDelete({
      $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { itemId: id }],
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Not found',
        message: 'Menu item not found for deletion.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Menu item deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
