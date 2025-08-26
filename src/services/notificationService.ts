import { Server } from 'ws';
import { Logger } from 'winston';

const logger: Logger = require('../utils/logger');

export const initNotificationService = (server: any) => {
  const wss = new Server({ server });

  wss.on('connection', (ws) => {
    logger.info('New client connected');

    ws.on('message', (message) => {
      logger.info('Received message', { message });
    });

    ws.on('close', () => {
      logger.info('Client disconnected');
    });
  });

  return wss;
};