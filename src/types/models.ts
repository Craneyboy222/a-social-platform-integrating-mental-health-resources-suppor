export interface User {
  id: number;
  username: string;
  passwordHash: string;
  email: string;
  createdAt: Date;
}

export interface Resource {
  id: number;
  title: string;
  description?: string;
  url?: string;
  type: string;
  createdAt: Date;
}

export interface SupportGroup {
  id: number;
  name: string;
  description?: string;
  createdAt: Date;
}

export interface Message {
  id: number;
  senderId: number;
  groupId: number;
  content: string;
  sentAt: Date;
}

export interface WellBeingTool {
  id: number;
  name: string;
  description?: string;
  type: string;
  createdAt: Date;
}

export interface UserProgress {
  id: number;
  userId: number;
  toolId: number;
  progressData: any;
  updatedAt: Date;
}