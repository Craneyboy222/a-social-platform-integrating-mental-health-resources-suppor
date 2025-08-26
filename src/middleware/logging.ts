import { Request, Response, NextFunction } from 'express';

const loggingMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  console.info(`Request: ${req.method} ${req.url}`);
  next();
};

export default loggingMiddleware;
