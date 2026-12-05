import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      enum: ['Delivered Sites', 'Shop & Stock', 'Materials'],
      default: 'Delivered Sites',
    },
    location: {
      type: String,
      trim: true,
      default: 'Nallasopara (E)',
      maxlength: 120,
    },
    caption: {
      type: String,
      trim: true,
      default: '',
      maxlength: 300,
    },
    image: {
      type: String,
      required: [true, 'Image path or URL is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

const GalleryItem = mongoose.model('GalleryItem', galleryItemSchema);
export default GalleryItem;
