import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700" aria-label={label}>
        {label}
      </label>
      <textarea
        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
        {...props}
      />
    </div>
  );
};

export default Textarea;
