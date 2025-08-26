import NodeCache from 'node-cache';
import { logError } from './logging';

const cache = new NodeCache({ stdTTL: 3600 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
  } catch (error) {
    logError('Error setting cache', error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    logError('Error getting cache', error);
    return null;
  }
};

export const delCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    logError('Error deleting cache', error);
  }
};