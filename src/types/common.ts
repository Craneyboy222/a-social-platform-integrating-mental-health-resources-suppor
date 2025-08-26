/* Common types */

/**
 * Key-value pair for generic mappings
 */
export interface KeyValue<T> {
  [key: string]: T;
}

/**
 * Type for handling user roles
 */
export type UserRole = 'USER' | 'ADMIN' | 'MODERATOR';

/**
 * Notification type
 */
export interface Notification {
  id: number;
  message: string;
  read: boolean;
  createdAt: Date;
}
