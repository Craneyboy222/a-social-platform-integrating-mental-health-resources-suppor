import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Layout from '../../components/Layout';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Order } from '../../types';

const fetchOrders = async (): Promise<Order[]> => {
  const { data } = await axios.get('/api/orders');
  return data;
};

const AdminOrdersPage = () => {
  const { data: orders, isLoading, error } = useQuery('orders', fetchOrders);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load orders." />;

  return (
    <Layout title="Admin Order Management">
      <h1 className="text-2xl font-bold mb-4">Order Management</h1>
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead>
          <tr>
            <th className="py-2 px-4 bg-gray-200">Order ID</th>
            <th className="py-2 px-4 bg-gray-200">Amount</th>
            <th className="py-2 px-4 bg-gray-200">Status</th>
            <th className="py-2 px-4 bg-gray-200">Created At</th>
          </tr>
        </thead>
        <tbody>
          {orders?.map((order) => (
            <tr key={order.id} className="border-t border-gray-200">
              <td className="py-2 px-4">{order.id}</td>
              <td className="py-2 px-4">${order.amount}</td>
              <td className="py-2 px-4">{order.status}</td>
              <td className="py-2 px-4">{new Date(order.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

export default AdminOrdersPage;
