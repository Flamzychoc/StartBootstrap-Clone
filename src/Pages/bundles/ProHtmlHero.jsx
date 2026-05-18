import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProHtmlHero = () => {
  return (
    <section className="text-white py-25 flex items-center text-center relative overflow-hidden" style={{ background: '#2c3034' }}>
      <div className="max-w-4xl mx-auto px-6 relative z-10">

        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
          <img
            src="https://cdn.iconscout.com/icon/free/png-256/free-bootstrap-icon-svg-download-png-226077.png?f=webp&w=256"
            alt="Bootstrap"
            className="w-16 h-16 object-contain"
          />
        </div>

        <h1 className="text-5xl md:text-5xl font-medium mb-3 tracking-tight">
          Pro HTML Bundle
        </h1>

        <p className="text-lg md:text-lg mb-6 font-medium" style={{ color: '#8a9099' }}>
          Includes SB Admin Pro and SB UI Kit Pro
        </p>

        <button className="bg-white text-gray-900 px-8 py-4 rounded-md font-bold hover:bg-gray-100 transition-all flex items-center gap-3 mx-auto shadow-xl active:scale-95">
          <ShoppingCart size={18} strokeWidth={2.5} />
          <span>
            Buy Now - <span className="line-through font-normal mr-1" style={{ color: '#adb5bd' }}>$59</span> $39
          </span>
        </button>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
          <path d="M0,0 Q600,220 1200,0 V120 H0 Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default ProHtmlHero;