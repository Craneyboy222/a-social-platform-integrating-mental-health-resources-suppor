import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { Product } from '../models/Product';
import { createLogger } from '../utils/logger';

const router = express.Router();
const logger = createLogger('ProductRoutes');

// Validator for product requests
const validateProduct = [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0'),
  body('category').isString().optional()
];

// GET /api/products - Retrieve all products
router.get('/', authenticateUser, authorizeUser(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    logger.error('Error retrieving products', error);
    next(error);
  }
});

// POST /api/products - Create a new product
router.post('/', authenticateUser, authorizeUser(['admin']), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, description, price, category } = req.body;
    const newProduct = await Product.create({ name, description, price, category });
    res.status(201).json(newProduct);
  } catch (error) {
    logger.error('Error creating product', error);
    next(error);
  }
});

// GET /api/products/:id - Retrieve product by ID
router.get('/:id', authenticateUser, authorizeUser(['admin', 'manager']), param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    logger.error('Error retrieving product', error);
    next(error);
  }
});

// PUT /api/products/:id - Update product by ID
router.put('/:id', authenticateUser, authorizeUser(['admin']), param('id').isInt(), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, description, price, category } = req.body;
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    product.name = name;
    product.description = description;
    product.price = price;
    product.category = category;
    await product.save();
    res.json(product);
  } catch (error) {
    logger.error('Error updating product', error);
    next(error);
  }
});

// DELETE /api/products/:id - Delete product by ID
router.delete('/:id', authenticateUser, authorizeUser(['admin']), param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting product', error);
    next(error);
  }
});

export default router;