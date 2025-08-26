import { Pool } from 'pg';
import { createUser, deleteUser, getUserById, updateUser } from '../src/database';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query(`CREATE TEMP TABLE Users (LIKE Users INCLUDING ALL);`);
});

afterAll(async () => {
  await pool.end();
});

describe('Database Service Unit Tests', () => {
  test('createUser should insert a new user into the database', async () => {
    const user = await createUser(pool, 'testuser', 'password123', 'testuser@example.com');
    expect(user).toHaveProperty('id');
    expect(user.username).toBe('testuser');
  });

  test('getUserById should retrieve a user by id', async () => {
    const user = await createUser(pool, 'testuser2', 'password123', 'testuser2@example.com');
    const retrievedUser = await getUserById(pool, user.id);
    expect(retrievedUser).toEqual(user);
  });

  test('updateUser should update user details', async () => {
    const user = await createUser(pool, 'testuser3', 'password123', 'testuser3@example.com');
    const updatedUser = await updateUser(pool, user.id, 'newpassword123');
    expect(updatedUser.password_hash).not.toBe(user.password_hash);
  });

  test('deleteUser should remove user from database', async () => {
    const user = await createUser(pool, 'testuser4', 'password123', 'testuser4@example.com');
    await deleteUser(pool, user.id);
    const retrievedUser = await getUserById(pool, user.id);
    expect(retrievedUser).toBeNull();
  });
});