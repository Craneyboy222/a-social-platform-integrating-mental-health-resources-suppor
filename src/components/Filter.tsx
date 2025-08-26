import React from 'react';

interface FilterProps {
  options: string[];
  onSelect: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onSelect }) => {
  return (
    <div aria-label="Filter Options">
      <select onChange={(e) => onSelect(e.target.value)} className="bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:border-blue-300">
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;