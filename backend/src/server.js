import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());
app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'fsd3-mt2-api' });
});

async function start() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error('MONGODB_URI is required. Copy backend/.env.example to backend/.env and configure it.');

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

start().catch((error) => {
  console.error('Could not start API:', error.message);
  process.exit(1);
});
