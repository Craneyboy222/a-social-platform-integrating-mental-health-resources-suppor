import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "A social platform integrating mental health resources, support groups, and well-being tools to promote positive online interactions.", description: "Modern A social platform integrating mental health resources, support groups, and well-being tools to promote positive online interactions. app with enterprise quality.", quality: 'enterprise' });
});
export default api;
