import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import { uploadsDir } from './middleware/upload.js';
import UploadedMedia from './models/UploadedMedia.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const isProduction = process.env.NODE_ENV === 'production';
  const localhostOriginRegex = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

  app.use(
    cors({
      origin: (origin, callback) => {
        const cleanOrigin = origin ? origin.replace(/\/+$/, '') : '';
        if (
          !origin ||
          allowedOrigins.includes(cleanOrigin) ||
          allowedOrigins.includes('*') ||
          (!isProduction && localhostOriginRegex.test(cleanOrigin))
        ) {
          return callback(null, true);
        }
        return callback(new Error('CORS policy blocked this origin'));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Serve uploaded images (local disk fallback first, then MongoDB persistent media)
  app.use('/uploads', express.static(uploadsDir));
  app.get('/uploads/:filename', async (req, res, next) => {
    try {
      const media = await UploadedMedia.findOne({ filename: req.params.filename });
      if (!media) {
        return res.status(404).json({ message: 'Image not found' });
      }
      res.set('Content-Type', media.mimeType || 'image/jpeg');
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(media.data);
    } catch (err) {
      return next(err);
    }
  });

  // Root & health check
  app.get('/', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Asian Enterprises API',
      health: '/api/health',
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Asian Enterprises API',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/team', teamRoutes);
  app.use('/api/upload', uploadRoutes);
  app.use('/api/gallery', galleryRoutes);
  app.use('/api/testimonials', testimonialRoutes);
  app.use('/api/analytics', analyticsRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
