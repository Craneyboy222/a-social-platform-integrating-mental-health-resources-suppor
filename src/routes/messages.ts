import express from 'express';
import { body, param, validationResult } from 'express-validator';

const router = express.Router();

// GET /api/messages
router.get('/', (req, res) => {
  // Fetch all messages in a group
  res.send('Retrieved all messages');
});

// POST /api/messages
router.post('/', [
  body('sender_id').isInt(),
  body('group_id').isInt(),
  body('content').isString()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Send new message logic
  res.send('Message sent');
});

// GET /api/messages/:id
router.get('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Retrieve message by ID logic
  res.send(`Retrieved message with ID ${req.params.id}`);
});

// DELETE /api/messages/:id
router.delete('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Delete message logic
  res.send(`Deleted message with ID ${req.params.id}`);
});

export default router;