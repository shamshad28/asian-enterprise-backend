import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 140,
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Cement', 'Sand', 'Aggregate', 'Steel', 'Bricks', 'Other'],
    },
    brand: {
      type: String,
      trim: true,
      default: 'Asian Enterprises',
      maxlength: 80,
    },
    grade: {
      type: String,
      trim: true,
      default: 'Standard',
      maxlength: 80,
    },
    unit: {
      type: String,
      required: true,
      enum: ['bag', 'brass', 'ton', 'piece'],
      default: 'bag',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 1200,
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    sortOrder: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Rates change daily - never expose fixed prices
productSchema.virtual('rateNote').get(function () {
  return "Call for today's rate";
});

productSchema.index({ category: 1, brand: 1 });
productSchema.index({ name: 'text', brand: 'text', description: 'text', grade: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;
