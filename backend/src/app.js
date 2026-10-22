import express from 'express';
import cors from 'cors';
import menuRoutes from './routes/menuRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { isDbConnected } from './config/db.js';

export const createApp = () => {
  const app = express();

  // Configure CORS
  const clientOrigin = process.env.CLIENT_ORIGIN || '*';
  app.use(
    cors({
      origin: clientOrigin === '*' ? true : clientOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Body parser
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // API Health & Status check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'The Daily Grind Café API',
      database: isDbConnected() ? 'connected' : 'offline',
      time: new Date().toISOString(),
      sampleConcept: true,
    });
  });

  // REST API Routes
  app.use('/api/menu', menuRoutes);
  app.use('/api/contact', contactRoutes);
  app.use('/api/reservations', reservationRoutes);
  app.use('/api/orders', orderRoutes);

  return app;
};
