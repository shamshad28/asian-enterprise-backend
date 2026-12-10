import path from 'path';
import express from 'express';
import { requireAdmin } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';
import UploadedMedia from '../models/UploadedMedia.js';

const router = express.Router();

// POST /api/upload (Admin) - stores image in MongoDB for persistent hosting
router.post('/', requireAdmin, uploadImage.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const ext = path.extname(req.file.originalname || '').toLowerCase() || '.jpg';
    const safeBase =
      path
        .basename(req.file.originalname || 'photo', ext)
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .slice(0, 40) || 'photo';

    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeBase}${ext}`;

    await UploadedMedia.create({
      filename,
      mimeType: req.file.mimetype || 'image/jpeg',
      size: req.file.size || req.file.buffer.length,
      data: req.file.buffer,
    });

    return res.status(201).json({
      url: `/uploads/${filename}`,
      filename,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
