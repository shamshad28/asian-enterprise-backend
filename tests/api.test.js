import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../src/app.js';
import { runSeed } from '../src/seedData.js';

let mongoServer;
let app;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test_jwt_secret_key';
  process.env.ADMIN_EMAIL = 'admin@asianenterprises.test';
  process.env.ADMIN_PASSWORD = 'TestPassword@123';

  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await runSeed({ silent: true });
  app = createApp();
}, 60000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Products & Team API', () => {
  it('GET /api/products returns seeded materials with Call for today rate note', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(10);
    expect(res.body[0].rateNote).toBe("Call for today's rate");
  });

  it('GET /api/products filters by category and brand', async () => {
    const res = await request(app).get('/api/products?category=Cement&brand=Ambuja');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    for (const item of res.body) {
      expect(item.category).toBe('Cement');
      expect(item.brand).toBe('Ambuja');
    }
  });

  it('GET /api/products/:slug returns single product or 404', async () => {
    const okRes = await request(app).get('/api/products/natural-river-sand');
    expect(okRes.statusCode).toBe(200);
    expect(okRes.body.name).toBe('Natural River Sand');

    const missRes = await request(app).get('/api/products/non-existent-item');
    expect(missRes.statusCode).toBe(404);
  });

  it('GET /api/team returns Ayub Khan and Imran Khan in order', async () => {
    const res = await request(app).get('/api/team');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0].name).toBe('Ayub Khan');
    expect(res.body[0].phone).toBe('9892182374');
  });
});

describe('Enquiries & Admin Auth API', () => {
  it('POST /api/enquiries validates Indian 10-digit mobile numbers', async () => {
    const badRes = await request(app).post('/api/enquiries').send({
      name: 'Ramesh',
      phone: '12345',
      material: 'Ambuja Cement OPC 43',
      siteLocation: 'Nallasopara East',
    });
    expect(badRes.statusCode).toBe(400);
  });

  it('POST /api/enquiries creates enquiry and protects GET /api/enquiries via JWT', async () => {
    const createRes = await request(app).post('/api/enquiries').send({
      name: 'Suresh Verma',
      phone: '9820123456',
      material: 'Natural River Sand',
      quantity: '3 brass',
      siteLocation: 'Santosh Bhuvan Naka, Nallasopara E',
      message: 'Need morning delivery',
    });
    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.enquiry.status).toBe('New');

    // Unauthenticated GET must fail
    const unauthRes = await request(app).get('/api/enquiries');
    expect(unauthRes.statusCode).toBe(401);

    // Login as admin
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'admin@asianenterprises.test',
      password: 'TestPassword@123',
    });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body.token).toBeTruthy();

    // Authenticated GET succeeds
    const authRes = await request(app)
      .get('/api/enquiries')
      .set('Authorization', `Bearer ${loginRes.body.token}`);
    expect(authRes.statusCode).toBe(200);
    expect(authRes.body.some((e) => e.name === 'Suresh Verma')).toBe(true);
  });

  it('POST /api/upload and POST /api/gallery upload, serve, and save gallery photos', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'admin@asianenterprises.test',
      password: 'TestPassword@123',
    });
    const token = loginRes.body.token;

    // 1x1 PNG buffer
    const pngBuffer = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      'base64'
    );

    const uploadRes = await request(app)
      .post('/api/upload')
      .set('Authorization', `Bearer ${token}`)
      .attach('image', pngBuffer, { filename: 'site-photo.png', contentType: 'image/png' });

    expect(uploadRes.statusCode).toBe(201);
    expect(uploadRes.body.url).toMatch(/^\/uploads\/.+-site-photo\.png$/);

    // Served persistently from MongoDB media collection
    const fileRes = await request(app).get(uploadRes.body.url);
    expect(fileRes.statusCode).toBe(200);
    expect(fileRes.headers['content-type']).toMatch(/image\/png/);

    // Save gallery item using returned upload URL
    const galleryRes = await request(app)
      .post('/api/gallery')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Nallasopara Site Delivery',
        category: 'Delivered Sites',
        location: 'Nallasopara (E)',
        image: uploadRes.body.url,
      });

    expect(galleryRes.statusCode).toBe(201);
    expect(galleryRes.body.image).toBe(uploadRes.body.url);
  });
});
