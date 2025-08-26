import Redis from 'ioredis';
import logger from '../utils/logger';

class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async get(key: string) {
    try {
      return await this.redisClient.get(key);
    } catch (error) {
      logger.error('Failed to get cache', error);
      throw error;
    }
  }

  async set(key: string, value: string, ttl: number) {
    try {
      await this.redisClient.set(key, value, 'EX', ttl);
    } catch (error) {
      logger.error('Failed to set cache', error);
      throw error;
    }
  }

  async delete(key: string) {
    try {
      await this.redisClient.del(key);
    } catch (error) {
      logger.error('Failed to delete cache', error);
      throw error;
    }
  }
}

export default new CacheService();