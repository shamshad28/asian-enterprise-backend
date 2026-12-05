import mongoose from 'mongoose';

let memoryServer = null;

/**
 * Connects to MongoDB using MONGO_URI.
 * In local development only, if localhost MongoDB is unavailable, falls back to
 * an in-memory MongoDB instance so the app can still be previewed and verified.
 */
export async function connectDB({ allowMemoryFallback = true } = {}) {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/asian_enterprises';

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return { usingMemoryDB: false };
  } catch (err) {
    const isDev = (process.env.NODE_ENV || 'development') === 'development';
    if (!allowMemoryFallback || !isDev) {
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
