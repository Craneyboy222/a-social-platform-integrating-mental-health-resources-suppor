export type User = {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
};

export type Resource = {
  id: number;
  title: string;
  description: string;
  url: string;
  type: string;
  createdAt: Date;
};

export type SupportGroup = {
  id: number;
  name: string;
  description: string;
  createdAt: Date;
};