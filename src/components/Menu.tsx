import React from 'react';
import { Link } from 'react-router-dom';

interface MenuItem {
  label: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="bg-gray-800 p-2">
      <div className="flex space-x-4">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Menu;
