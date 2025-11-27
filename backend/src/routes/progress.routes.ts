import express from 'express';

const router = express.Router();

router.get('/', async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Progress routes - Coming soon'
  });
});

export default router;
