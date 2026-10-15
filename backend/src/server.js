import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Attempt to connect to MongoDB
  await connectDB();

  const app = createApp();

  // Mount 404 & error handling after API routes
  app.use(notFound);
  app.use(errorHandler);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`☕ [The Daily Grind Café Backend] Running on http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
    console.log(`   Menu API:     http://localhost:${PORT}/api/menu`);
    console.log(`   Contact API:  http://localhost:${PORT}/api/contact`);
  });
}

startServer();
