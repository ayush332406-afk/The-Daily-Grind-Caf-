import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async (uri) => {
  const mongoUri = uri || process.env.MONGODB_URI;

  if (!mongoUri) {
    console.warn('\n⚠️ [Database Warning] MONGODB_URI is not set in environment.');
    console.warn('   The server will run in offline mode for endpoints requiring MongoDB.');
    console.warn('   To enable MongoDB persistence, set MONGODB_URI in your .env file or backend/.env\n');
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`\n✅ [MongoDB Connected] Host: ${conn.connection.host} | DB: ${conn.connection.name}\n`);
    return true;
  } catch (error) {
    isConnected = false;
    console.error(`\n❌ [MongoDB Connection Error] ${error.message}`);
    console.warn('   The server will continue running. Check your connection string or network access.\n');
    return false;
  }
};

export const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  console.warn('⚠️ [MongoDB Disconnected]');
});

mongoose.connection.on('reconnected', () => {
  isConnected = true;
  console.log('🔄 [MongoDB Reconnected]');
});
