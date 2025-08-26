/* Configuration */
import { Logger } from 'src/utils/logger';

export function getConfigValue(key: string): string {
  try {
    const config = {
      apiUrl: process.env.API_URL || 'https://api.example.com/v1',
      dbConnectionString: process.env.DB_CONNECTION_STRING || '',
      // Add more configuration as needed
    };
    if (!(key in config)) {
      throw new Error(`Configuration key ${key} not found`);
    }
    return config[key];
  } catch (error) {
    Logger.error('Error in getConfigValue:', error);
    throw error;
  }
}