import express from 'express';
import Testimonial from '../models/Testimonial.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/testimonials (Public returns approved only; admin can pass ?all=true)
router.get('/', async (req, res, next) => {
  try {
    const filter = req.query.all === 'true' ? {} : { approved: true };
    const items = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// POST /api/testimonials (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const created = await Testimonial.create({
      customerName: req.body.customerName,
      roleOrSite: req.body.roleOrSite || 'Customer',
      quote: req.body.quote,
      rating: Number(req.body.rating) || 5,
      approved: req.body.approved !== undefined ? Boolean(req.body.approved) : true,
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/testimonials/:id (Admin)
router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/testimonials/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    return res.json({ message: 'Testimonial deleted', id: deleted._id });
  } catch (err) {
    return next(err);
  }
});

export default router;
