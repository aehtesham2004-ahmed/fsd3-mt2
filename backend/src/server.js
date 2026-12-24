import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from './config/db.js';
import complaintRoutes from './routes/complaint.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));
app.use('/api/complaints', complaintRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ message: 'Request body must be valid JSON' });
  console.error(error);
  return res.status(500).json({ message: 'Internal server error' });
});
const port = Number(process.env.PORT) || 3001;
connectDB().then(() => app.listen(port, () => console.log(`CampusCare API listening on port ${port}`)))
  .catch((error) => { console.error('Database connection failed:', error.message); process.exit(1); });
