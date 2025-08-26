/* User types */

/**
 * User profile information
 */
export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

/**
 * Detailed user profile including authentication information
 */
export interface UserProfile extends User {
  passwordHash: string;
}

/**
 * User registration data
 */
export interface UserRegistration {
  username: string;
  email: string;
  password: string;
}

/**
 * User authentication data
 */
export interface UserAuthentication {
  usernameOrEmail: string;
  password: string;
}
