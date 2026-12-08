import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDB() {
  const connection = await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log(`MongoDB connected (db: ${connection.connection.name})`);
}
