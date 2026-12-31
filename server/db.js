import mongoose from 'mongoose';

// Cache the Mongoose connection across serverless invocations
const cached = globalThis._mongooseCache || (globalThis._mongooseCache = { conn: null, promise: null });

/**
 * Connects to MongoDB Atlas using a cached connection if available.
 * Safe for both local long-running server and Vercel serverless functions.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 8000,
        bufferCommands: false,
      })
      .then((mongooseInstance) => {
        console.log('✅ Connected to MongoDB Atlas successfully!');
        return mongooseInstance;
      })
      .catch((err) => {
        cached.promise = null;
        console.error('❌ Failed to connect to MongoDB Atlas:', err.message);
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch {
    return null;
  }

  return cached.conn;
}
