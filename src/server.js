import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { runSeed } from './seedData.js';
import { createApp } from './app.js';
import Product from './models/Product.js';
import Admin from './models/Admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    const { usingMemoryDB } = await connectDB();
    if (usingMemoryDB) {
      await runSeed({ silent: true });
      console.log('In-memory MongoDB seeded with default products, team, and admin.');
    } else {
      // Auto-seed once on a completely empty fresh database (e.g. first deploy on Render)
      const [adminCount, productCount] = await Promise.all([
        Admin.countDocuments(),
        Product.countDocuments(),
      ]);
      if (adminCount === 0 && productCount === 0) {
        await runSeed({ silent: true });
        console.log('Empty database detected — seeded default products, team, and admin.');
      }
    }

    const app = createApp();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Asian Enterprises API listening on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
