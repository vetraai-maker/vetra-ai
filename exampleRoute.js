// Path: routes/exampleRoute.js
import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Example route working!');
});

export default router;
