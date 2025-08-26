import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Button } from '../UI';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { query: string }) => {
    onSearch(data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Input
        type="text"
        production-ready="Search..."
        {...register('query')}
      />
      <Button type="submit">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;