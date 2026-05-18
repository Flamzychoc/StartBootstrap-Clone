import React from 'react';

const Badge = ({ children, className = '' }) => {
  return (
    <span className={`bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
