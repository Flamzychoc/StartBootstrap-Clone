import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { navItems } from '../constants/Navigation';
import Badge from './ui/Badge';
import Button from './ui/Button';

const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center bg-red-600 rounded text-white font-bold text-lg">
             S
          </div>
          <span className="font-bold text-xl text-gray-900">Start Bootstrap</span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.name} className="relative flex items-center">
              <NavLink
                to={item.href}
                className={({ isActive }) => 
                  `flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-red-600' : 'text-gray-600 hover:text-gray-900'
                  }`
                }
              >
                {item.name}
                {item.hasDropdown && <ChevronRight size={14} className="text-gray-400" />}
                {item.isNew && (
                   <Badge className="absolute -top-1 -right-2 scale-75">New!</Badge>
                )}
              </NavLink>
            </div>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <NavLink to="/blog" className="text-sm font-medium text-gray-600 hover:text-gray-900">
            Blog
          </NavLink>
          <Button variant="primary" className="py-2 px-5 text-sm">
            Log In
          </Button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
