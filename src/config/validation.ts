import { body, param } from 'express-validator';

export const validateUserCreation = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 })
];

export const validateResourceId = [
  param('id').isInt()
];