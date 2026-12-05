import express from 'express';
import GalleryItem from '../models/GalleryItem.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/gallery
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    const items = await GalleryItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// POST /api/gallery (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const created = await GalleryItem.create({
      title: req.body.title,
      category: req.body.category || 'Delivered Sites',
      location: req.body.location || 'Nallasopara (E)',
      caption: req.body.caption || '',
      image: req.body.image,
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/gallery/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }
    return res.json({ message: 'Gallery item deleted', id: deleted._id });
  } catch (err) {
    return next(err);
  }
});

export default router;
