// routes/userRoutes.js
import express from 'express';
import { exampleFunction } from '../controllers/exampleController.js';

const router = express.Router();

// GET /api/users/test
router.get('/test', exampleFunction);

export default router;
