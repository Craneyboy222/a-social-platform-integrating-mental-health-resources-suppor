import { useState, useEffect } from 'react';

type Validator<T> = (values: T) => Partial<Record<keyof T, string>>;

export const useValidation = <T extends object>(values: T, validate: Validator<T>) => {
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  useEffect(() => {
    setErrors(validate(values));
  }, [values, validate]);

  return errors;
};