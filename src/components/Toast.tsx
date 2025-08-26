import React, { useEffect } from 'react';
import { AiOutlineCloseCircle } from 'react-icons/ai';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded shadow-lg">
      <div className="flex items-center">
        <div className="flex-1">
          {message}
        </div>
        <button onClick={onClose} className="ml-4">
          <AiOutlineCloseCircle className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default Toast;