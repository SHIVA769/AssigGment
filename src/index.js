import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './utils/database.js';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import broadcastRoutes from './routes/broadcastRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/broadcast', broadcastRoutes);

// Database Sync and Start
const PORT = process.env.PORT || 5000;

sequelize.sync({ force: false }).then(() => {
  console.log('Database connected and synced');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Unable to connect to database:', err);
});
