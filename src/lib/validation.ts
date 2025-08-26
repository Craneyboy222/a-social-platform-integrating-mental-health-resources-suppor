import * as Joi from 'joi';

export function validate(schema: Joi.Schema, data: any) {
  const { error } = schema.validate(data);
  if (error) {
    return { isValid: false, error: error.details[0].message };
  }
  return { isValid: true };
}

export const userSchema = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(8).required(),
  email: Joi.string().email().required(),
});