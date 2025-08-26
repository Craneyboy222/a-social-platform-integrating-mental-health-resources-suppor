import request from 'supertest';
import app from '../src/app';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query(`CREATE TEMP TABLE Users (LIKE Users INCLUDING ALL);`);
});

afterAll(async () => {
  await pool.end();
});

describe('API Integration Tests', () => {
  test('POST /api/users should create a new user', async () => {
    const response = await request(app).post('/api/users').send({
      username: 'integrationuser',
      password: 'password123',
      email: 'integrationuser@example.com'
    });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/users should retrieve all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});