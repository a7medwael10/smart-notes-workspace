import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import noteRoutes from './routes/note.routes.js';
import { notFound } from './middleware/notFound.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/notes', noteRoutes);

// Test Route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Smart Notes Backend is running smoothly.' });
});

// Unhandled Routes (404)
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

export default app;
