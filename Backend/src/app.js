import cors from 'cors';
import express from 'express';
import authRoutes from './routes/auth.routes.js';

const app = express();
const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = new Set(configuredOrigins);

if (process.env.NODE_ENV !== 'production') {
  allowedOrigins.add('http://localhost:5173');
  allowedOrigins.add('http://127.0.0.1:5173');
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error('Origin is not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '10kb' }));

app.get('/', (_request, response) => {
  response.json({
    service: 'Google Auth API',
    health: '/health',
    auth: '/api/auth',
  });
});

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);

app.use((error, _request, response, _next) => {
  console.error(error);
  let status = 500;
  let message = 'Internal server error';

  if (error.code === 11000) {
    status = 409;
    message = 'An account with this email already exists';
  } else if (error.status === 413) {
    status = 413;
    message = 'Request body is too large';
  } else if (error.status === 400) {
    status = 400;
    message = 'Invalid JSON request body';
  } else if (error.message === 'Origin is not allowed by CORS') {
    status = 403;
    message = 'Origin is not allowed';
  }

  response.status(status).json({ message });
});

export default app;
