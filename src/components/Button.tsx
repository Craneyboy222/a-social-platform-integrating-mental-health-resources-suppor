import React from 'react';

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ onClick, children, type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded ${disabled ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;