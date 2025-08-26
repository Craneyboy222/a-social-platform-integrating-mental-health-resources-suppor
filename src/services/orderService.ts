import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Order, OrderStatus } from '../models/orderModel';
import { validateOrder, validateOrderId } from '../validators/orderValidator';
import { logger } from '../utils/logger';
import { authenticateUser, authorizeUser } from '../middleware/authMiddleware';

/* Order management service */
class OrderService {
  // Method to create a new order
  public async createOrder(req: Request, res: Response): Promise<Response> {
    try {
      // Authenticate the user making the request
      const user = await authenticateUser(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      // Validate the request body
      const { error } = validateOrder(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      // Create a new order
      const order = new Order({
        id: uuidv4(),
        userId: user.id,
        items: req.body.items,
        totalAmount: req.body.totalAmount,
        status: OrderStatus.PENDING,
        createdAt: new Date()
      });

      // Save the order to the database
      await order.save();

      // Return the created order
      return res.status(201).json(order);
    } catch (err) {
      logger.error('Error creating order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Method to retrieve an order by ID
  public async getOrderById(req: Request, res: Response): Promise<Response> {
    try {
      // Validate the order ID
      const { error } = validateOrderId(req.params.orderId);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      // Authenticate and authorize the user
      const user = await authenticateUser(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      // Find the order in the database
      const order = await Order.findById(req.params.orderId);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      // Check if the user is authorized to access this order
      if (!authorizeUser(user, order.userId)) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      // Return the order
      return res.status(200).json(order);
    } catch (err) {
      logger.error('Error retrieving order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Method to update an order's status
  public async updateOrderStatus(req: Request, res: Response): Promise<Response> {
    try {
      // Validate the order ID
      const { error } = validateOrderId(req.params.orderId);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      // Validate the request body
      if (!Object.values(OrderStatus).includes(req.body.status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }

      // Authenticate and authorize the user
      const user = await authenticateUser(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      // Find the order in the database
      const order = await Order.findById(req.params.orderId);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      // Check if the user is authorized to update this order
      if (!authorizeUser(user, order.userId)) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      // Update the order status
      order.status = req.body.status;
      await order.save();

      // Return the updated order
      return res.status(200).json(order);
    } catch (err) {
      logger.error('Error updating order status', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new OrderService();
