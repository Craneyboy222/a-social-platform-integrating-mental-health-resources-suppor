import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DB_HOST = process.env.DB_HOST || 'localhost';
export const DB_PORT = process.env.DB_PORT || 5432;
export const DB_USER = process.env.DB_USER || 'postgres';
export const DB_PASSWORD = process.env.DB_PASSWORD || 'password';
export const DB_NAME = process.env.DB_NAME || 'mental_wellness_db';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
export const OAUTH_CLIENT_ID = process.env.OAUTH_CLIENT_ID || 'your-client-id';
export const OAUTH_CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET || 'your-client-secret';