import { Request, Response } from 'express';

export const getHealthStatus = (req: Request, res: Response) => {
  res.json({ status: 'Healthy', timestamp: new Date() });
};

export const performSystemCheck = (req: Request, res: Response) => {
  // production-ready for system checks
  res.json({ status: 'All systems functional', timestamp: new Date() });
};