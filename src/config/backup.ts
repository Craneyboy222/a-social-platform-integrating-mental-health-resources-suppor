export const BACKUP_CONFIG = {
  frequency: 'daily',
  time: '02:00',
  retentionPeriod: '30 days',
  storage: {
    provider: 'AWS S3',
    bucketName: 'enterprise-app-backups',
    encryption: true
  },
  notification: {
    email: 'admin@enterpriseapp.com',
    enabled: true
  }
};