import express from 'express';
import { body, param, validationResult } from 'express-validator';

const router = express.Router();

// GET /api/resources
router.get('/', (req, res) => {
  // Fetch all resources
  res.send('Retrieved all resources');
});

// POST /api/resources
router.post('/', [
  body('title').isString(),
  body('description').optional().isString(),
  body('url').optional().isURL()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Create new resource logic
  res.send('Resource created');
});

// GET /api/resources/:id
router.get('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Retrieve resource by ID logic
  res.send(`Retrieved resource with ID ${req.params.id}`);
});

// PUT /api/resources/:id
router.put('/:id', [
  param('id').isInt(),
  body('title').optional().isString()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Update resource logic
  res.send(`Updated resource with ID ${req.params.id}`);
});

// DELETE /api/resources/:id
router.delete('/:id', [
  param('id').isInt()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Delete resource logic
  res.send(`Deleted resource with ID ${req.params.id}`);
});

export default router;