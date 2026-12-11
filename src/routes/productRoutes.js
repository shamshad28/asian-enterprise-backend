import express from 'express';
import Product from '../models/Product.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// GET /api/products
router.get('/', async (req, res, next) => {
  try {
    const { category, brand, featured, inStock, search } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (brand && brand !== 'All') {
      filter.brand = new RegExp(`^${escapeRegex(String(brand).trim())}$`, 'i');
    }
    if (featured === 'true') {
      filter.featured = true;
    }
    if (inStock === 'true') {
      filter.inStock = true;
    }
    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ name: rx }, { brand: rx }, { grade: rx }, { description: rx }, { category: rx }];
    }

    const products = await Product.find(filter).sort({ featured: -1, sortOrder: 1, category: 1, name: 1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug.toLowerCase() });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(product);
  } catch (err) {
    return next(err);
  }
});

// POST /api/products (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const payload = {
      name: req.body.name,
      slug: req.body.slug ? slugify(req.body.slug) : slugify(req.body.name),
      category: req.body.category,
      brand: req.body.brand || 'Asian Enterprises',
      grade: req.body.grade || 'Standard',
      unit: req.body.unit || 'bag',
      description: req.body.description,
      image: req.body.image || '',
      inStock: req.body.inStock !== undefined ? Boolean(req.body.inStock) : true,
      featured: req.body.featured !== undefined ? Boolean(req.body.featured) : false,
      ...(Number.isFinite(Number(req.body.sortOrder))
        ? { sortOrder: Number(req.body.sortOrder) }
        : {}),
    };

    const created = await Product.create(payload);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PUT & PATCH /api/products/:id (Admin)
const updateProduct = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (updates.slug) {
      updates.slug = slugify(updates.slug);
    } else if (updates.name && !updates.slug) {
      // Keep existing slug unless explicitly changed
      delete updates.slug;
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
};

router.put('/:id', requireAdmin, updateProduct);
router.patch('/:id', requireAdmin, updateProduct);

// DELETE /api/products/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json({ message: 'Product deleted', id: deleted._id });
  } catch (err) {
    return next(err);
  }
});

export default router;
