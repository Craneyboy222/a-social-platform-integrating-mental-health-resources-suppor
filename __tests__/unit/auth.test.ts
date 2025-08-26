import { authenticateUser, getUserProfile } from '../services/auth';
import { testDatabase } from '../test-utils/tests';

describe('Authentication Service', () => {
  beforeAll(() => {
    testDatabase();
  });

  it('should authenticate valid user', async () => {
    const result = await authenticateUser('validUser', 'validPassword');
    expect(result).toEqual({ success: true, userId: 1 });
  });

  it('should not authenticate invalid user', async () => {
    const result = await authenticateUser('invalidUser', 'invalidPassword');
    expect(result).toEqual({ success: false });
  });

  it('should retrieve user profile', async () => {
    const profile = await getUserProfile(1);
    expect(profile).toHaveProperty('username');
  });
});