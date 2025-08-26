import React from 'react';
import { AiOutlineHome, AiOutlineUser, AiOutlineMessage } from 'react-icons/ai';

interface IconProps {
  name: 'home' | 'user' | 'message';
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor' }) => {
  const iconMap = {
    home: <AiOutlineHome size={size} color={color} />,
    user: <AiOutlineUser size={size} color={color} />,
    message: <AiOutlineMessage size={size} color={color} />
  };

  return <>{iconMap[name]}</>;
};

export default Icon;