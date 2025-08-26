/* Database types */

/**
 * Base database entity
 */
export interface BaseEntity {
  id: number;
  createdAt: Date;
}

/**
 * Resource entity
 */
export interface Resource extends BaseEntity {
  title: string;
  description?: string;
  url?: string;
  type: string;
}

/**
 * Support group entity
 */
export interface SupportGroup extends BaseEntity {
  name: string;
  description?: string;
}

/**
 * Message entity
 */
export interface Message extends BaseEntity {
  senderId: number;
  groupId: number;
  content: string;
  sentAt: Date;
}

/**
 * Well-being tool entity
 */
export interface WellBeingTool extends BaseEntity {
  name: string;
  description?: string;
  type: string;
}

/**
 * User progress entity
 */
export interface UserProgress extends BaseEntity {
  userId: number;
  toolId: number;
  progressData: object;
  updatedAt: Date;
}
