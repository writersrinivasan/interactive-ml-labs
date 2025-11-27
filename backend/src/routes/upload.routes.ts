import express from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
  res.json({
    success: true,
    data: {},
    message: 'Upload routes - Coming soon'
  });
});

export default router;
