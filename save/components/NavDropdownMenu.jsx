import React from 'react';

const DropdownMenu = ({ category, data, isMobile }) => {
  if (!data) return null;

  // DESKTOP: Original floating style
  // MOBILE: Transparent, relative, and left-aligned to push content down
  const containerClasses = isMobile 
    ? "w-full py-2 flex flex-col items-start space-y-1 animate-in fade-in duration-300" 
    : "absolute left-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl py-4 px-5 min-w-60 animate-in fade-in slide-in-from-top-2 duration-200 z-50";

  return (
    <div className={containerClasses}>
      
      {/* 1. Render Featured Items (Themes/Templates style) */}
      {data.featured && data.featured.map((feat, idx) => {
        const Icon = feat.icon;
        return (
          <a key={idx} href='#' className='flex items-center gap-3 py-2 hover:text-gray-900 transition-colors group w-full text-left'>
            <Icon size={18} className={feat.color} />
            <span className='text-gray-700 group-hover:text-gray-900 text-sm md:text-base'>{feat.text}</span>
          </a>
        );
      })}

      {/* 2. Render List Items (Bundles style) */}
      {data.items && data.items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <a key={idx} href='#' className='flex items-center gap-3 py-2 hover:text-gray-900 transition-colors group w-full text-left'>
            <Icon size={18} className={item.color} />
            <span className='text-gray-700 group-hover:text-gray-900 text-sm md:text-base'>{item.text}</span>
          </a>
        );
      })}

      {/* Divider and Category Title */}
      {/* On mobile, we might skip the divider or keep it thin */}
      {(data.title || data.featured) && !isMobile && <div className='my-3 border-t border-gray-200 w-full'></div>}
      
      {data.title && (
        <h4 className={`font-bold text-xs uppercase tracking-wider mb-2 mt-4 md:mt-0 text-left ${category === 'Themes' ? 'text-red-600' : 'text-blue-600'}`}>
          {data.title}
        </h4>
      )}

      {/* 3. Render Categories */}
      {data.categories && data.categories.map((cat, idx) => (
        <a key={idx} href='#' className='block py-1.5 text-gray-700 hover:text-gray-900 transition-colors text-sm text-left w-full'>
          {cat.name || cat}
        </a>
      ))}

      {/* 4. Render Complex Sections (Resources style) */}
      {data.sections && data.sections.map((section, sIdx) => (
        <div key={sIdx} className={`${sIdx > 0 ? 'mt-4' : 'mt-2'} w-full flex flex-col items-start`}>
          <h4 className={`${section.titleColor} font-bold text-xs uppercase tracking-wider mb-2 text-left`}>{section.title}</h4>
          {section.items.map((resItem, iIdx) => {
            const Icon = resItem.icon;
            return (
              <a key={iIdx} href='#' className='flex items-center gap-3 py-1.5 hover:text-gray-900 transition-colors group text-left w-full'>
                <Icon size={16} className='text-gray-400' />
                <span className='text-gray-700 group-hover:text-gray-900 text-sm'>{resItem.text}</span>
              </a>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default DropdownMenu;
