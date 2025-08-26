/* Object utilities */
import { Logger } from 'src/utils/logger';

// Deep merge two objects
export function deepMerge<T>(target: T, source: T): T {
  try {
    if (typeof target !== 'object' || typeof source !== 'object') {
      throw new Error('Both target and source must be objects');
    }
    for (const key in source) {
      if (source[key] instanceof Object && key in target) {
        Object.assign(source[key], deepMerge(target[key], source[key]));
      }
    }
    return Object.assign(target || {}, source);
  } catch (error) {
    Logger.error('Error in deepMerge:', error);
    throw error;
  }
}

// Check if object is empty
export function isEmptyObject(obj: object): boolean {
  try {
    return Object.keys(obj).length === 0;
  } catch (error) {
    Logger.error('Error in isEmptyObject:', error);
    throw error;
  }
}