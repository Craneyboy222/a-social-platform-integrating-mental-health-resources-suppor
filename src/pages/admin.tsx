import React from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <Layout title="Admin Dashboard">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <ul className="list-disc pl-5">
        <li><Link href="/admin/users" className="text-blue-500 hover:underline">User Management</Link></li>
        <li><Link href="/admin/products" className="text-blue-500 hover:underline">Product Management</Link></li>
        <li><Link href="/admin/orders" className="text-blue-500 hover:underline">Order Management</Link></li>
        <li><Link href="/admin/analytics" className="text-blue-500 hover:underline">Analytics</Link></li>
      </ul>
    </Layout>
  );
};

export default AdminDashboard;
