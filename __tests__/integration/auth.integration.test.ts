import request from 'supertest';
import app from '../app';
import { setupDatabase } from '../test-utils/setup';

describe('Authentication Integration', () => {
  beforeAll(async () => {
    await setupDatabase();
  });

  it('should authenticate and return a token', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: 'validUser', password: 'validPassword' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});