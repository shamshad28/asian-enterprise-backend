import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: 100,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'],
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    default: '',
    match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'],
  },
  material: {
    type: String,
    required: [true, 'Material is required'],
    trim: true,
    maxlength: 140,
  },
  quantity: {
    type: String,
    trim: true,
    default: '',
    maxlength: 80,
  },
  siteLocation: {
    type: String,
    required: [true, 'Site location is required'],
    trim: true,
    maxlength: 200,
  },
  message: {
    type: String,
    trim: true,
    default: '',
    maxlength: 1000,
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Closed'],
    default: 'New',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

enquirySchema.index({ status: 1, createdAt: -1 });

const Enquiry = mongoose.model('Enquiry', enquirySchema);
export default Enquiry;
