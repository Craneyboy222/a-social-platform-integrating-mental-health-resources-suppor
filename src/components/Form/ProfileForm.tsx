import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';
import { updateProfile } from '../../api/users';

const schema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address')
});

type ProfileFormProps = z.infer<typeof schema>;

export const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormProps>({
    resolver: zodResolver(schema)
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ProfileFormProps) => {
    setLoading(true);
    try {
      await updateProfile(data);
      // Handle successful profile update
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
      <Button type="submit" loading={loading}>
        Update Profile
      </Button>
    </form>
  );
};

export default ProfileForm;