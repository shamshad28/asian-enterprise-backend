import mongoose from 'mongoose';

let memoryServer = null;

/**
 * Connects to MongoDB using MONGO_URI.
 * In local development only, if localhost MongoDB is unavailable, falls back to
 * an in-memory MongoDB instance so the app can still be previewed and verified.
 */
export async function connectDB({ allowMemoryFallback = true } = {}) {
  const isDev = (process.env.NODE_ENV || 'development') === 'development';
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/asian_enterprises';
  const isLocalUri = /127\.0\.0\.1|localhost/i.test(uri);

  if (!isDev && (!process.env.MONGO_URI || isLocalUri)) {
    throw new Error(
      'Invalid production MONGO_URI: local 127.0.0.1/localhost is unreachable on Render. Set MONGO_URI to your MongoDB Atlas (mongodb+srv://...) connection string in Render Environment Variables.'
    );
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: isLocalUri ? 3000 : 15000,
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return { usingMemoryDB: false };
  } catch (err) {
    if (!allowMemoryFallback || !isDev || !isLocalUri) {
      throw err;
    }

    console.warn(
      `Local MongoDB not reachable (${err.message}). Starting ephemeral in-memory MongoDB for development...`
    );
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    console.log('In-memory MongoDB connected (auto-seeding sample catalog).');
    return { usingMemoryDB: true };
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
