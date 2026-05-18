import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'font-semibold px-6 py-2 rounded transition-colors duration-200';
  
  const variants = {
    primary: 'bg-red-600 hover:bg-red-700 text-white',
    outline: 'border-2 border-gray-200 text-gray-700 hover:bg-gray-50',
    ghost: 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;