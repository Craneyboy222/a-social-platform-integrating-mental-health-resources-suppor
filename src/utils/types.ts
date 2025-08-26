export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface Resource {
  id: number;
  title: string;
  description: string;
  url: string;
  type: string;
  createdAt: Date;
}

// Add more types as needed