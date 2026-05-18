import React from 'react';

const DynamicHero = ({ 
  title, 
  description, 
  bgColor1 = "bg-white",
  bgColor = "bg-[#dc3545]",
  textColor = "text-white", 
  subTextColor = "text-white/90" 
}) => {
  return (
    <section className={`relative overflow-hidden ${bgColor1}`}>
      <div 
        className={`absolute inset-0 ${bgColor}`} 
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 100%)' }}
      ></div>

      <div className="relative max-w-6xl mx-auto px-6 pt-13 pb-27">
        <h3 className={`text-3xl md:text-5xl mb-4 ${textColor}`}>
          {title}
        </h3>
        <p className={`text-xl max-w-3xl leading-relaxed ${subTextColor}`}>
          {description}
        </p>
      </div>
    </section>
  );
};

export default DynamicHero;
