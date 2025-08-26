import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('GET /api/users should return users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('POST /api/users should create a user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ username: 'testUser', password: 'testPassword', email: 'testuser@example.com' });
    expect(response.status).toBe(201);
  });
});