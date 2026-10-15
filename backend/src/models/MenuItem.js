import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema(
  {
    itemId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    priceINR: {
      type: Number,
      required: [true, 'Price in INR is required'],
      min: [0, 'Price must be greater than or equal to 0'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['coffee', 'cold_drinks', 'bakery'],
    },
    categoryLabel: {
      type: String,
      default: function () {
        if (this.category === 'coffee') return 'Espresso & Coffee';
        if (this.category === 'cold_drinks') return 'Cold Drinks';
        if (this.category === 'bakery') return 'Bakery & Desserts';
        return 'Specialty';
      },
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    badge: {
      type: String,
      trim: true,
      default: '',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
