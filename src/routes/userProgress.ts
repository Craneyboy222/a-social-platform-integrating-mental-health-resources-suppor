import express from 'express';
import { body, param, validationResult } from 'express-validator';

const router = express.Router();

// GET /api/user-progress/:userId
router.get('/:userId', [
  param('userId').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Retrieve user progress logic
  res.send(`Retrieved progress for user with ID ${req.params.userId}`);
});

// POST /api/user-progress
router.post('/', [
  body('user_id').isInt(),
  body('tool_id').isInt(),
  body('progress_data').isJSON()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Update user progress logic
  res.send('User progress updated');
});

export default router;