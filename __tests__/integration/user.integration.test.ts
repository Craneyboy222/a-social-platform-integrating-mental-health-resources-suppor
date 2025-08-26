import request from 'supertest';
import app from '../app';
import { setupDatabase } from '../test-utils/setup';

describe('User Integration', () => {
  beforeAll(async () => {
    await setupDatabase();
  });

  it('should create and retrieve a user', async () => {
    const creationResponse = await request(app)
      .post('/api/users')
      .send({ username: 'integrationUser', password: 'password', email: 'integration@example.com' });
    expect(creationResponse.status).toBe(201);

    const retrievalResponse = await request(app).get(`/api/users/${creationResponse.body.id}`);
    expect(retrievalResponse.status).toBe(200);
    expect(retrievalResponse.body).toHaveProperty('username', 'integrationUser');
  });
});