import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const corsOptions = {
  origin: 'https://your-frontend-url.com', // replace with your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;
