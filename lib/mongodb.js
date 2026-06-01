import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("⛔ MONGODB_URI not found in .env.local");
}

let cached = global.mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) {
    console.log("🔁 MongoDB already connected.");
    return cached.conn;
  }

  try {
    cached.promise =
      cached.promise ||
      mongoose.connect(MONGODB_URI, {
        dbName: "mksdb",
      }).then((mongoose) => {
        console.log("✅ MongoDB Connected Successfully 🚀");
        return mongoose;
      });

    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    console.log("❌ MongoDB Connection Failed:", error.message);
    throw error;
  }
}

global.mongoose = cached;
