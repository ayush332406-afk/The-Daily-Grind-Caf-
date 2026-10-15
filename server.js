import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createApp } from './backend/src/app.js';
import { connectDB } from './backend/src/config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const PORT = parseInt(process.env.PORT || '3000', 10);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  // Connect to MongoDB if MONGODB_URI is provided
  await connectDB();

  // Create Express application with API routes
  const app = createApp();

  if (!isProduction) {
    // Development mode: mount Vite dev middleware
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);
    console.log('⚡ [Vite Dev Middleware] Mounted with Express full-stack integration');
  } else {
    // Production mode: serve static build from dist/
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));

    app.get('*', (req, res, next) => {
      // Don't intercept API routes
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log(`📦 [Production Static] Serving frontend from ${distPath}`);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n☕ [The Daily Grind Café] Full-Stack App running at http://localhost:${PORT}`);
    console.log(`   - Frontend:    http://localhost:${PORT}`);
    console.log(`   - Menu API:    http://localhost:${PORT}/api/menu`);
    console.log(`   - Contact API: http://localhost:${PORT}/api/contact`);
    console.log(`   - Health:      http://localhost:${PORT}/api/health\n`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
