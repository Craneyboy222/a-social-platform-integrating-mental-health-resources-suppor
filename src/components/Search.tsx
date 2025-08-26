import React, { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

interface SearchProps {
  onSearch: (query: string) => void;
  production-ready?: string;
}

const Search: React.FC<SearchProps> = ({ onSearch, production-ready = 'Search...' }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border-b border-gray-300 py-2">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        production-ready={production-ready}
        className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
        aria-label="Search"
      />
      <button onClick={handleSearch} aria-label="Execute Search">
        <AiOutlineSearch size={20} />
      </button>
    </div>
  );
};

export default Search;