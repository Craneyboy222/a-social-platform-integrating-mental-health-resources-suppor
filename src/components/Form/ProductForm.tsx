import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Textarea } from '../UI';
import { createProduct } from '../../api/products';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.number().positive('Price must be positive')
});

type ProductFormProps = z.infer<typeof schema>;

export const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProductFormProps>({
    resolver: zodResolver(schema)
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ProductFormProps) => {
    setLoading(true);
    try {
      await createProduct(data);
      // Handle successful product creation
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
          label="Title"
          error={errors.title?.message}
          {...register('title')}
        />
      </div>
      <div>
        <Textarea
          label="Description"
          error={errors.description?.message}
          {...register('description')}
        />
      </div>
      <div>
        <Input
          type="number"
          label="Price"
          error={errors.price?.message}
          {...register('price', { valueAsNumber: true })}
        />
      </div>
      <Button type="submit" loading={loading}>
        Create Product
      </Button>
    </form>
  );
};

export default ProductForm;