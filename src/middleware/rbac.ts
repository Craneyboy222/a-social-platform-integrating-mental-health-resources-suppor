import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

const checkPermission = (role: string, action: string) => {
  return rolesPermissions[role] && rolesPermissions[role].includes(action);
};

export const rbacMiddleware = (action: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assuming req.user is populated by authentication middleware
    if (!checkPermission(userRole, action)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};