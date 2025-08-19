import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Received GET request' });
});

export default router;