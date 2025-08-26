import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';
import { createOrder } from '../../api/orders';

const schema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().positive('Quantity must be positive').int('Quantity must be an integer')
});

type OrderFormProps = z.infer<typeof schema>;

export const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormProps>({
    resolver: zodResolver(schema)
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: OrderFormProps) => {
    setLoading(true);
    try {
      await createOrder(data);
      // Handle successful order creation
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
          label="Product ID"
          error={errors.productId?.message}
          {...register('productId')}
        />
      </div>
      <div>
        <Input
          type="number"
          label="Quantity"
          error={errors.quantity?.message}
          {...register('quantity', { valueAsNumber: true })}
        />
      </div>
      <Button type="submit" loading={loading}>
        Place Order
      </Button>
    </form>
  );
};

export default OrderForm;