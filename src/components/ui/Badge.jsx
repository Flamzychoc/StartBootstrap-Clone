import React from 'react';

const Badge = ({ children, variant = 'sale', className = '' }) => {

  const variants = {
    sale: 'bg-blue-100 font-medium text-emerald-600 border-emerald-200 px-2 text-[12px]',
    new: 'bg-red-100 text-red-600 border-transparent rounded-md px-0.5 text-[10px]',
    pro: 'bg-purple-600 text-white border-transparent',
    free: 'bg-blue-100 text-blue-600 border-blue-200'
  };

  const activeStyle = variants[variant] || variants.sale;

  return (
    <span className={` py-0.5 rounded border shadow-sm transition-all ${activeStyle} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
