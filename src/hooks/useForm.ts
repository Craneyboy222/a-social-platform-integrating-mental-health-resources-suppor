import { useState } from 'react';

export const useForm = <T extends object>(initialState: T) => {
  const [formValues, setFormValues] = useState<T>(initialState);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const resetForm = () => setFormValues(initialState);

  return { formValues, handleChange, resetForm };
};