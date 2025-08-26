import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';
import { loginUser } from '../../api/auth';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
});

type LoginFormProps = z.infer<typeof schema>;

export const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormProps>({
    resolver: zodResolver(schema)
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: LoginFormProps) => {
    setLoading(true);
    try {
      await loginUser(data);
      // Handle successful login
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
        Login
      </Button>
    </form>
  );
};

export default LoginForm;