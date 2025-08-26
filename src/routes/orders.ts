import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/authMiddleware';
import { createOrder, getOrderById, updateOrder, deleteOrder, getAllOrders } from '../controllers/orderController';
import { Order } from '../models/Order';

const router = express.Router();

// Middleware for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - Retrieve all orders
router.get('/orders', authenticateUser, authorizeUser(['admin', 'user']), async (req: Request, res: Response) => {
  try {
    const orders = await getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error retrieving orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/orders - Create a new order
router.post('/orders',
  authenticateUser,
  authorizeUser(['user']),
  body('productId').isInt({ min: 1 }).withMessage('Product ID must be a positive integer'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { productId, quantity } = req.body;
      const order = await createOrder(req.user.id, productId, quantity);
      res.status(201).json(order);
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// GET /api/orders/:id - Retrieve order by ID
router.get('/orders/:id',
  authenticateUser,
  authorizeUser(['admin', 'user']),
  param('id').isInt({ min: 1 }).withMessage('Order ID must be a positive integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(200).json(order);
    } catch (error) {
      console.error('Error retrieving order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /api/orders/:id - Update order by ID
router.put('/orders/:id',
  authenticateUser,
  authorizeUser(['admin', 'user']),
  param('id').isInt({ min: 1 }).withMessage('Order ID must be a positive integer'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const { quantity } = req.body;
      const updatedOrder = await updateOrder(orderId, { quantity });
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(200).json(updatedOrder);
    } catch (error) {
      console.error('Error updating order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// DELETE /api/orders/:id - Delete order by ID
router.delete('/orders/:id',
  authenticateUser,
  authorizeUser(['admin']),
  param('id').isInt({ min: 1 }).withMessage('Order ID must be a positive integer'),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const deleted = await deleteOrder(orderId);
      if (!deleted) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting order:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
