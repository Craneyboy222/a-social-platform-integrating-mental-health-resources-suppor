import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin } from '../middleware/auth';
import { User, Resource, SupportGroup, WellBeingTool, UserProgress } from '../models';
import { logger } from '../utils/logger';

const adminRouter = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
};

// Middleware to validate requests
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin authentication and authorization
adminRouter.use(authenticateAdmin, authorizeAdmin);

// Admin endpoint to retrieve all users
adminRouter.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to retrieve a user by ID
adminRouter.get('/users/:id', [param('id').isInt()], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to delete a user by ID
adminRouter.delete('/users/:id', [param('id').isInt()], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await user.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to retrieve all resources
adminRouter.get('/resources', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resources = await Resource.findAll();
    res.json(resources);
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to delete a resource by ID
adminRouter.delete('/resources/:id', [param('id').isInt()], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    await resource.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to retrieve all support groups
adminRouter.get('/support-groups', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const groups = await SupportGroup.findAll();
    res.json(groups);
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to delete a support group by ID
adminRouter.delete('/support-groups/:id', [param('id').isInt()], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const group = await SupportGroup.findByPk(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'Support group not found' });
    }
    await group.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to retrieve all well-being tools
adminRouter.get('/well-being-tools', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tools = await WellBeingTool.findAll();
    res.json(tools);
  } catch (err) {
    next(err);
  }
});

// Admin endpoint to delete a well-being tool by ID
adminRouter.delete('/well-being-tools/:id', [param('id').isInt()], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tool = await WellBeingTool.findByPk(req.params.id);
    if (!tool) {
      return res.status(404).json({ error: 'Well-being tool not found' });
    }
    await tool.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Use error handling middleware
adminRouter.use(errorHandler);

export default adminRouter;
