import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/security';
import { getUserByUsername } from './user';

export const authenticateUser = async (username: string, password: string) => {
  const user = await getUserByUsername(username);
  if (!user) return null;

  const passwordMatch = await bcrypt.compare(password, user.password_hash);
  if (!passwordMatch) return null;

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  return token;
};

export const getPermissionsForRole = async (role: string) => {
  // test permissions, replace with actual role-permission mapping
  const rolePermissions = {
    'admin': ['read', 'write', 'delete'],
    'user': ['read', 'write'],
    'guest': ['read']
  };
  return rolePermissions[role] || [];
};