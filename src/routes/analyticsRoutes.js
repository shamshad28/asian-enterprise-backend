import express from 'express';
import ClickStat from '../models/ClickStat.js';
import { requireAdmin } from '../middleware/auth.js';
import { trackLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

// POST /api/analytics/track (Public, simple counter in DB)
router.post('/track', trackLimiter, async (req, res, next) => {
  try {
    const eventKey = String(req.body.eventKey || '')
      .trim()
      .slice(0, 80);
    if (!eventKey) {
      return res.status(400).json({ message: 'eventKey is required' });
    }

    const label = String(req.body.label || eventKey)
      .trim()
      .slice(0, 120);

    const updated = await ClickStat.findOneAndUpdate(
      { eventKey },
      {
        $inc: { count: 1 },
        $set: { label, lastClickedAt: new Date() },
      },
      { upsert: true, new: true }
    );

    return res.status(201).json({ eventKey: updated.eventKey, count: updated.count });
  } catch (err) {
    return next(err);
  }
});

// GET /api/analytics (Admin only)
router.get('/', requireAdmin, async (_req, res, next) => {
  try {
    const stats = await ClickStat.find().sort({ count: -1 });
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

export default router;
