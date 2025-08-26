import React from 'react';
import classNames from 'classnames';
import { AiOutlineInfoCircle, AiOutlineCheckCircle, AiOutlineExclamationCircle, AiOutlineCloseCircle } from 'react-icons/ai';

interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const iconMap = {
    info: <AiOutlineInfoCircle />,
    success: <AiOutlineCheckCircle />,
    warning: <AiOutlineExclamationCircle />,
    error: <AiOutlineCloseCircle />
  };

  return (
    <div className={classNames('p-4 flex items-start', {
      'bg-blue-100 text-blue-700': type === 'info',
      'bg-green-100 text-green-700': type === 'success',
      'bg-yellow-100 text-yellow-700': type === 'warning',
      'bg-red-100 text-red-700': type === 'error',
    })} role="alert">
      <div className="mr-3 text-xl">
        {iconMap[type]}
      </div>
      <div className="flex-1">
        <p>{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="ml-4 text-xl">
          <AiOutlineCloseCircle />
        </button>
      )}
    </div>
  );
};

export default Alert;