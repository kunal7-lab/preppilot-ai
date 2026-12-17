import mongoose from 'mongoose';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const mongoUrl = process.env.MONGODB_URL?.trim();

    if (!mongoUrl) {
      throw new Error('MONGODB_URL is not defined in .env');
    }

    if (mongoUrl.includes('<db_password>')) {
      throw new Error('Replace <db_password> in backend/.env with your actual MongoDB Atlas password');
    }

    await mongoose.connect(mongoUrl);
    console.log('Database connected');
  } catch (error) {
    console.error(`DataBase error: ${error.message}`);
  }
};

export default connectDB;
