import express from 'express';
import { body, param, validationResult } from 'express-validator';

const router = express.Router();

// GET /api/support-groups
router.get('/', (req, res) => {
  // Fetch all support groups
  res.send('Retrieved all support groups');
});

// POST /api/support-groups
router.post('/', [
  body('name').isString(),
  body('description').optional().isString()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Create new support group logic
  res.send('Support group created');
});

// GET /api/support-groups/:id
router.get('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Retrieve support group by ID logic
  res.send(`Retrieved support group with ID ${req.params.id}`);
});

// PUT /api/support-groups/:id
router.put('/:id', [
  param('id').isInt(),
  body('name').optional().isString()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Update support group logic
  res.send(`Updated support group with ID ${req.params.id}`);
});

// DELETE /api/support-groups/:id
router.delete('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Delete support group logic
  res.send(`Deleted support group with ID ${req.params.id}`);
});

export default router;