import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';
import { registerUser } from '../../api/auth';

const schema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
});

type RegisterFormProps = z.infer<typeof schema>;

export const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormProps>({
    resolver: zodResolver(schema)
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: RegisterFormProps) => {
    setLoading(true);
    try {
      await registerUser(data);
      // Handle successful registration
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          type="text"
          label="Username"
          error={errors.username?.message}
          {...register('username')}
        />
      </div>
      <div>
        <Input
          type="email"
          label="Email"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>
      <div>
        <Input
          type="password"
          label="Password"
          error={errors.password?.message}
          {...register('password')}
        />
      </div>
      <Button type="submit" loading={loading}>
        Register
      </Button>
    </form>
  );
};

export default RegisterForm;