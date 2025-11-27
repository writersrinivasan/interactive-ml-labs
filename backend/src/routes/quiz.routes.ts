import express from 'express';

const router = express.Router();

router.get('/', async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Quiz routes - Coming soon'
  });
});

export default router;
