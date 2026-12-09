// travel-blog-backend/src/config/db.js

const mongoose = require('mongoose');

// Reuse the Mongoose connection across warm Vercel serverless invocations
let cached = global.__mongooseCache;
if (!cached) {
  cached = global.__mongooseCache = { conn: null, promise: null, lastFailureAt: 0 };
}

const FAILURE_COOLDOWN_MS = 30000;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  // Avoid repeatedly stalling requests if MongoDB just failed to connect
  if (cached.lastFailureAt && Date.now() - cached.lastFailureAt < FAILURE_COOLDOWN_MS) {
    return null;
  }

  const isVercel = Boolean(process.env.VERCEL);
  const mongoUri = process.env.MONGO_URI || (!isVercel ? 'mongodb://localhost:27017/travelblog' : '');

  if (!mongoUri) {
    return null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      })
      .then((mongooseInstance) => {
        cached.lastFailureAt = 0;
        console.log('MongoDB connected successfully...');
        return mongooseInstance.connection;
      })
      .catch((err) => {
        cached.promise = null;
        cached.lastFailureAt = Date.now();
        console.log('MongoDB unavailable - operating with smart in-memory store fallback:', err.message);
        return null;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = connectDB;
