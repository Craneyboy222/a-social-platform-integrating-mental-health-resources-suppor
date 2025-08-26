import React from 'react';

interface SortProps {
  options: string[];
  onSort: (method: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  return (
    <div aria-label="Sort Options">
      <select onChange={(e) => onSort(e.target.value)} className="bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:border-blue-300">
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;