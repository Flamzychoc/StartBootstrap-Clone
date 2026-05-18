import React, { useState } from 'react';
import { Link, ShoppingCart } from 'lucide-react';
import { templates } from '../../assets/templateData.js';

const TECH_ICONS = [
  { type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', title: 'Built with Bootstrap, The worlds most popular front-end open source toolkit' },
  { type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', title: 'Custom components, utitlities and other features built with CSS' },
  { type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', title: 'Clean, adaptable and fully responsive HTML build files' },
  { type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pug/pug-original.svg', title: 'HTML templating made easy with Pug source files' },
];
const SASS_ICON = { type: 'img', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg', title: 'Source files built with the premier CSS extension language' };

const TechCircle = ({ icon }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative flex items-center justify-center">
      <div
        className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm hover:shadow-md transition-shadow cursor-help"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {icon.type === 'text'
          ? <span className={`text-2xl font-bold italic ${icon.color}`}>{icon.label}</span>
          : <img src={icon.src} alt={icon.title} className="w-8 h-8 object-contain" />
        }
      </div>
      <div
        className="pointer-events-none absolute z-50 top-full left-1/2 mt-3 w-52 rounded-lg px-3 py-2.5 text-center text-[11px] leading-relaxed shadow-xl"
        style={{
          background: '#000',
          color: '#e2e8f0',
          transform: `translateX(-50%) translateY(${visible ? '0px' : '-4px'})`,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease, transform 0.2s ease',
        }}
      >
        {icon.title}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2" style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '6px solid #000' }} />
      </div>
    </div>
  );
};

const BUNDLE_PRODUCTS = [
  { templateId: 22, num: 1, name: 'SB Admin Pro' },
  { templateId: 26, num: 2, name: 'SB UI Kit Pro' },
].map(({ templateId, num, name }) => {
  const match = templates.find((t) => t.id === templateId);
  return { num, name, image: match?.image ?? null };
});

const ProHtmlDetails = () => {
  return (
    <section className="bg-white py-16 lg:py-24 overflow-visible">
      <div className="max-w-6xl mx-auto px-6 overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-bold text-slate-800 mb-1">One Bundle, Two Themes!</h2>
            <p className="text-base text-slate-400 mb-5 font-light border-b border-gray-100 pb-4">
              Get access to both of our Pro HTML themes
            </p>
            <div className="space-y-4 text-slate-600 leading-relaxed text-base mb-6">
              <p className="font-bold text-slate-800 italic">The Pro HTML Bundle now uses Bootstrap 5!</p>
              <p>When you purchase our Pro HTML Bundle, you get access to both of our powerful, feature-rich, pro Bootstrap HTML themes, <span className="font-bold text-slate-800">SB Admin Pro</span> and <span className="font-bold text-slate-800">SB UI Kit Pro</span>.</p>
              <p>Both themes in this package are built with Bootstrap, and are ready to integrate into your framework of choice when building out your web application.</p>
              <p>The developer license and beyond allows you to have access to all of the source files used to build the theme, including SCSS for writing intuitive CSS, and Pug files for easy HTML templating.</p>
            </div>
            <div className="pt-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BUNDLE_PRODUCTS.map(({ num, name, image }) => (
                  <div key={name} className="flex flex-col items-center group">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">Product {num}:</span>
                    <h3 className="text-xl font-medium text-slate-800 mb-4">{name}</h3>
                    <div className="rounded-xl shadow-xl">
                      {image ? (
                        <img src={image} alt={name} className="rounded-lg w-full h-auto" />
                      ) : (
                        <div className="rounded-lg w-full h-48 flex items-center justify-center text-slate-400 text-sm">No image available</div>
                      )}
                    </div>
                    <span className="mt-6 px-6 py-2 text-blue-600 text-md">View {name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 sticky top-30 self-start z-20">
            <button className="w-full bg-[#dc3545] hover:bg-[#c82333] text-white py-4 px-6 rounded-md flex items-center justify-center gap-2 shadow-lg transition-colors text-xl font-bold mb-8">
              <ShoppingCart size={22} />
              Buy Now – <span className="line-through font-normal opacity-60 text-lg">$59</span> $39
            </button>
            <div className="flex flex-col items-center gap-3">
              <div className="flex justify-center gap-3">
                {TECH_ICONS.map((icon) => (
                  <TechCircle key={icon.title} icon={icon} />
                ))}
              </div>
              <TechCircle icon={SASS_ICON} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ProHtmlDetails;