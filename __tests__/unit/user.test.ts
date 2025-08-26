import { createUser, deleteUser, getUserById } from '../services/user';
import { testDatabase } from '../test-utils/tests';

describe('User Service', () => {
  beforeAll(() => {
    testDatabase();
  });

  it('should create a new user', async () => {
    const user = await createUser({ username: 'newUser', password: 'password', email: 'newuser@example.com' });
    expect(user).toHaveProperty('id');
  });

  it('should retrieve a user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toHaveProperty('username', 'existingUser');
  });

  it('should delete a user', async () => {
    const result = await deleteUser(1);
    expect(result).toBe(true);
  });
});