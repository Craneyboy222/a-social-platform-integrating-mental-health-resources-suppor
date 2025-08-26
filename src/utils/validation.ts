import { body, validationResult } from 'express-validator';

export const userValidationRules = () => [
  body('username').isString().isLength({ min: 5 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
];

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};