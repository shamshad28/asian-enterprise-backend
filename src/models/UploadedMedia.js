import mongoose from 'mongoose';

const uploadedMediaSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      trim: true,
    },
    size: {
      type: Number,
      required: true,
    },
    data: {
      type: Buffer,
      required: true,
    },
  },
  { timestamps: true }
);

const UploadedMedia = mongoose.model('UploadedMedia', uploadedMediaSchema);
export default UploadedMedia;
