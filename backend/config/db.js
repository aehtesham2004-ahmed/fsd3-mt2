import mongoose from 'mongoose';
export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required. Set it in backend/.env');
  await mongoose.connect(process.env.MONGODB_URI, { dbName: 'CampusComplaintDB' });
  console.log('Connected to CampusComplaintDB');
}
