import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import Link from 'next/link';
import { Category } from '../types';

const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await axios.get('/api/categories');
  return data;
};

const CategoriesPage = () => {
  const { data: categories, isLoading, error } = useQuery('categories', fetchCategories);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load categories." />;

  return (
    <Layout title="Categories">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <ul className="list-disc pl-5">
        {categories?.map((category) => (
          <li key={category.id}>
            <Link href={`/categories/${category.id}`} className="text-blue-500 hover:underline">
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
};

export default CategoriesPage;
