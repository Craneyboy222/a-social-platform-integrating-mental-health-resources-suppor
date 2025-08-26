import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface NotificationProps {
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  onClose?: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, type, onClose }) => {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  if (!visible) return null;

  return (
    <div className={`p-4 border-l-4 ${type === 'info' ? 'bg-blue-50 border-blue-400' : ''} ${type === 'success' ? 'bg-green-50 border-green-400' : ''} ${type === 'warning' ? 'bg-yellow-50 border-yellow-400' : ''} ${type === 'error' ? 'bg-red-50 border-red-400' : ''}`} role="alert">
      <div className="flex justify-between">
        <div>
          <p className="font-bold">{title}</p>
          <p>{message}</p>
        </div>
        <button onClick={handleClose} className="text-lg">
          <AiOutlineClose />
        </button>
      </div>
    </div>
  );
};

export default Notification;