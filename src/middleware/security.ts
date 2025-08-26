import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import session from 'express-session';
import { logSecurityEvent } from '../utils/auditLogger';

// CORS configuration
const corsOptions = {
  origin: 'https://yourdomain.com',
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: 'Content-Type,Authorization'
};

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // Limit each IP to 100 requests per window
});

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Security headers
const securityHeaders = helmet();

// Input validation and sanitization
export const validateUserInput = [
  body('username').isAlphanumeric().withMessage('Username must be alphanumeric').trim().escape(),
  body('email').isEmail().withMessage('Invalid email').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Audit logging
export const auditLoggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  logSecurityEvent(`${req.method} request to ${req.url} by user ${req.user ? req.user.id : 'unknown'}`);
  next();
};

// Session management and timeout
const sessionOptions = session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 } // Session timeout 60 seconds
});

export const applySecurityMiddleware = (app) => {
  app.use(cors(corsOptions));
  app.use(securityHeaders);
  app.use(limiter);
  app.use(sessionOptions);
  app.use(auditLoggerMiddleware);
}