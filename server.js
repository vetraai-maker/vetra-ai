import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import exampleRoutes from './routes/exampleRoute.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/example', exampleRoutes);
app.use('/api/users', userRoutes);  // <-- IMPORTANT

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Vetra AI backend running on port ${PORT}`);
});
