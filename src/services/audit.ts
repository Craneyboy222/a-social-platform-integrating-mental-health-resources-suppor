import { createLogger, transports, format } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.File({ filename: 'audit.log' })
  ]
});

export const logSecurityEvent = (event: string, userId: string) => {
  logger.info({ event, userId, timestamp: new Date().toISOString() });
};