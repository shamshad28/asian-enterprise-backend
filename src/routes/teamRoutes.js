import express from 'express';
import TeamMember from '../models/TeamMember.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/team (Public)
router.get('/', async (_req, res, next) => {
  try {
    const members = await TeamMember.find().sort({ order: 1, createdAt: 1 });
    res.json(members);
  } catch (err) {
    next(err);
  }
});

// POST /api/team (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const member = await TeamMember.create({
      name: req.body.name,
      role: req.body.role,
      phone: String(req.body.phone || '').replace(/\D/g, '').slice(-10),
      photo: req.body.photo || '',
      order: Number(req.body.order) || 0,
    });
    res.status(201).json(member);
  } catch (err) {
    next(err);
  }
});

// PUT / PATCH /api/team/:id (Admin)
const updateMember = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.phone) {
      updates.phone = String(updates.phone).replace(/\D/g, '').slice(-10);
    }
    const updated = await TeamMember.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

router.put('/:id', requireAdmin, updateMember);
router.patch('/:id', requireAdmin, updateMember);

// DELETE /api/team/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await TeamMember.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    return res.json({ message: 'Team member removed', id: deleted._id });
  } catch (err) {
    return next(err);
  }
});

export default router;
