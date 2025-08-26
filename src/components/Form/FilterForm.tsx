import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Button, Select } from '../UI';

interface FilterFormProps {
  onFilter: (filters: { keyword: string; type: string }) => void;
}

const FilterForm: React.FC<FilterFormProps> = ({ onFilter }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { keyword: string; type: string }) => {
    onFilter(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          type="text"
          production-ready="Keyword"
          {...register('keyword')}
        />
      </div>
      <div>
        <Select {...register('type')}>
          <option value="">All Types</option>
          <option value="resource">Resource</option>
          <option value="group">Group</option>
        </Select>
      </div>
      <Button type="submit">
        Apply Filter
      </Button>
    </form>
  );
};

export default FilterForm;