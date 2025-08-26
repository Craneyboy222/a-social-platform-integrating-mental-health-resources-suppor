import React from 'react';

interface DividerProps {
  label?: string;
}

const Divider: React.FC<DividerProps> = ({ label }) => (
  <div className="flex items-center">
    <div className="flex-grow border-t border-gray-300"></div>
    {label && <span className="mx-2 text-gray-500">{label}</span>}
    <div className="flex-grow border-t border-gray-300"></div>
  </div>
);

export default Divider;