import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { requireAdmin } from '../middleware/auth.js';
import { enquiryLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

const normalizeIndianPhone = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
};

// POST /api/enquiries (Public, validated + honeypot + rate limited)
router.post('/', enquiryLimiter, async (req, res, next) => {
  try {
    // Honeypot check: bots fill hidden 'website' field
    if (req.body.website && String(req.body.website).trim() !== '') {
      return res.status(201).json({
        message: 'Enquiry submitted successfully',
        filtered: true,
      });
    }

    const phone = normalizeIndianPhone(req.body.phone);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return res.status(400).json({
        message: 'Please enter a valid 10-digit Indian mobile number starting with 6-9',
      });
    }

    const name = String(req.body.name || '').trim();
    const material = String(req.body.material || '').trim();
    const siteLocation = String(req.body.siteLocation || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ message: 'Please enter your name (at least 2 characters)' });
    }
    if (!material) {
      return res.status(400).json({ message: 'Please select or enter a material' });
    }
    if (!siteLocation) {
      return res.status(400).json({ message: 'Please enter your delivery site location' });
    }

    const enquiry = await Enquiry.create({
      name,
      phone,
      email: String(req.body.email || '').trim(),
      material,
      quantity: String(req.body.quantity || '').trim(),
      siteLocation,
      message: String(req.body.message || '').trim(),
    });

    return res.status(201).json({
      message: 'We will call you shortly - or call Ayub Khan now: 9892182374',
      enquiry,
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/enquiries (Admin)
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && ['New', 'Contacted', 'Closed'].includes(req.query.status)) {
      filter.status = req.query.status;
    }
    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/enquiries/:id (Admin)
router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['New', 'Contacted', 'Closed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Use New, Contacted, or Closed' });
    }
    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

export default router;
