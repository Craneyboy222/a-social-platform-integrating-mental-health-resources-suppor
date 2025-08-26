import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import logger from '../utils/logger';

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.findAll({ include: [Role] });
      res.json(users);
    } catch (error) {
      logger.error('Failed to retrieve users', error);
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleId } = req.body;
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      user.roleId = roleId;
      await user.save();
      res.json(user);
    } catch (error) {
      logger.error('Failed to update user role', error);
      next(error);
    }
  }
}

export default new AdminService();