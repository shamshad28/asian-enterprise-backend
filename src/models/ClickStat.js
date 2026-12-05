import mongoose from 'mongoose';

const clickStatSchema = new mongoose.Schema(
  {
    eventKey: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 80,
    },
    label: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
    count: {
      type: Number,
      default: 0,
    },
    lastClickedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const ClickStat = mongoose.model('ClickStat', clickStatSchema);
export default ClickStat;
