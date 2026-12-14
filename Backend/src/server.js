import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const requiredEnvironment = ['MONGO_URI', 'GOOGLE_CLIENT_ID', 'JWT_SECRET'];
const missingEnvironment = requiredEnvironment.filter(
  (key) => !process.env[key]
);

if (missingEnvironment.length > 0) {
  throw new Error(`Missing required environment variables: ${missingEnvironment.join(', ')}`);
}

const port = Number.parseInt(process.env.PORT, 10) || 3000;

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Auth backend listening on port ${port}`);
  });
} catch (error) {
  console.error('Failed to start the auth backend:', error);
  process.exitCode = 1;
}
