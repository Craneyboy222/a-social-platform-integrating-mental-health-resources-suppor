import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Layout from '../../components/Layout';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import { Category } from '../../types';

const fetchCategory = async (id: string): Promise<Category> => {
  const { data } = await axios.get(`/api/categories/${id}`);
  return data;
};

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data: category, isLoading, error } = useQuery(['category', id], () => fetchCategory(id as string), {
    enabled: !!id,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load category details." />;

  return (
    <Layout title="Category Details">
      <h1 className="text-2xl font-bold mb-4">Category: {category?.name}</h1>
      <p className="mb-4">{category?.description}</p>
      {/* Display related products or other category-specific details */}
    </Layout>
  );
};

export default CategoryDetailPage;
