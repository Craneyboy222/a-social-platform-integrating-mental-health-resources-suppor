import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center">
      <input
        type="radio"
        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
        {...props}
      />
      <label htmlFor={props.id} className="ml-2 block text-sm text-gray-900">
        {label}
      </label>
    </div>
  );
};

export default Radio;
