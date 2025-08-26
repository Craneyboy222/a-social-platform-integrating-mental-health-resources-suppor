import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Layout from '../../components/Layout';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Order } from '../../types';

const fetchOrder = async (id: string): Promise<Order> => {
  const { data } = await axios.get(`/api/orders/${id}`);
  return data;
};

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data: order, isLoading, error } = useQuery(['order', id], () => fetchOrder(id as string), {
    enabled: !!id,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load order details." />;

  return (
    <Layout title="Order Details">
      <h1 className="text-2xl font-bold mb-4">Order #{order?.id}</h1>
      {/* Order details rendering */}
      <div className="bg-white shadow rounded-lg p-6">
        <p><strong>Status:</strong> {order?.status}</p>
        <p><strong>Amount:</strong> ${order?.amount}</p>
        <p><strong>Created At:</strong> {new Date(order?.created_at).toLocaleDateString()}</p>
        {/* Add more order details as needed */}
      </div>
    </Layout>
  );
};

export default OrderDetailPage;
