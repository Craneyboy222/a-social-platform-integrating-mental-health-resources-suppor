import { Request, Response, NextFunction } from 'express';
import { AnalyticsEvent } from '../models/AnalyticsEvent';
import logger from '../utils/logger';

class AnalyticsService {
  async trackEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, eventType, metadata } = req.body;
      const event = await AnalyticsEvent.create({ userId, eventType, metadata });
      res.json(event);
    } catch (error) {
      logger.error('Failed to track event', error);
      next(error);
    }
  }

  async getAnalyticsData(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate } = req.query;
      const data = await AnalyticsEvent.findAll({ where: { createdAt: { $between: [startDate, endDate] } } });
      res.json(data);
    } catch (error) {
      logger.error('Failed to retrieve analytics data', error);
      next(error);
    }
  }
}

export default new AnalyticsService();