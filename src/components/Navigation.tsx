import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><NavLink to="/" activeClassName="underline">Home</NavLink></li>
        <li><NavLink to="/resources" activeClassName="underline">Resources</NavLink></li>
        <li><NavLink to="/support-groups" activeClassName="underline">Support Groups</NavLink></li>
        <li><NavLink to="/profile" activeClassName="underline">Profile</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;