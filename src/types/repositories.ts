import { User, Resource, SupportGroup, Message, WellBeingTool, UserProgress } from './models';

export interface UserRepository {
  getUserById(id: number): Promise<User | null>;
  createUser(user: Partial<User>): Promise<User>;
  updateUser(id: number, user: Partial<User>): Promise<void>;
  deleteUser(id: number): Promise<void>;
}

export interface ResourceRepository {
  getResourceById(id: number): Promise<Resource | null>;
  createResource(resource: Partial<Resource>): Promise<Resource>;
  updateResource(id: number, resource: Partial<Resource>): Promise<void>;
  deleteResource(id: number): Promise<void>;
}

export interface SupportGroupRepository {
  getSupportGroupById(id: number): Promise<SupportGroup | null>;
  createSupportGroup(supportGroup: Partial<SupportGroup>): Promise<SupportGroup>;
  updateSupportGroup(id: number, supportGroup: Partial<SupportGroup>): Promise<void>;
  deleteSupportGroup(id: number): Promise<void>;
}

export interface MessageRepository {
  getMessageById(id: number): Promise<Message | null>;
  createMessage(message: Partial<Message>): Promise<Message>;
  deleteMessage(id: number): Promise<void>;
}

export interface WellBeingToolRepository {
  getWellBeingToolById(id: number): Promise<WellBeingTool | null>;
  createWellBeingTool(tool: Partial<WellBeingTool>): Promise<WellBeingTool>;
  updateWellBeingTool(id: number, tool: Partial<WellBeingTool>): Promise<void>;
  deleteWellBeingTool(id: number): Promise<void>;
}

export interface UserProgressRepository {
  getUserProgressByUserId(userId: number): Promise<UserProgress[]>;
  updateUserProgress(userId: number, toolId: number, progressData: any): Promise<void>;
}