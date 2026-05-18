import React from 'react';
import idea from '../../assets/images/idea-pana.svg'
const categories = [
  {
    id: 1,
    label: 'Free',
    borderColor: '#dc3545',
    bgColor: '#fff0f0',
    iconColor: '#dc3545',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 7h-1.26A6.5 6.5 0 0 0 4 9.5V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2h1a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1zm-9 11H8v-2h3v2zm5 0h-3v-2h3v2zm-5-4H8v-2h3v2zm5 0h-3v-2h3v2zM6.26 7A4.5 4.5 0 0 1 15 7H6.26z"/>
      </svg>
    ),
    desc: 'I have questions about the free themes, templates, and snippets on Start Bootstrap.',
    entries: 4,
  },
  {
    id: 2,
    label: 'Pro',
    borderColor: '#28a745',
    bgColor: '#f0fff4',
    iconColor: '#28a745',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/>
      </svg>
    ),
    desc: 'I have questions about a product that I purchased from Start Bootstrap or a product I am thinking about purchasing.',
    entries: 11,
  },
  {
    id: 3,
    label: 'General',
    borderColor: '#ffc107',
    bgColor: '#fffdf0',
    iconColor: '#ffc107',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
      </svg>
    ),
    desc: 'I have a question about my Start Bootstrap account, the Start Bootstrap website, or something else.',
    entries: 5,
  },
];

const KnowledgeBase = () => {
  return (
    <div className="bg-white min-h-screen max-w-6xl mx-auto">
        <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin: 1rem 0; }`}</style>
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-7 flex items-center gap-5">
        <div className="w-20 h-20  flex items-center justify-center text-3xl shrink-0">
          <img src={idea} alt='idea-pana' />
        </div>
        <div>
          <h1 className="text-2xl font-medium text-gray-800">Knowledge Base</h1>
          <p className="text-xl text-gray-500 mt-1">Last updated: August 2020</p>
        </div>
      </div>
      <div className='px-6'>
        <div className='full-divider'/>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="border-top-lg border-gray-200 h-90 rounded-sm flex flex-col items-center text-center px-8 py-10 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_0_rgba(0,0,0,0.20)] shadow-[0_0_25px_0_rgba(0,0,0,0.15)]"
              style={{ borderTop: `4px solid ${cat.borderColor}` }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: cat.bgColor, color: cat.iconColor }}
              >
                {cat.icon}
              </div>

              <h3 className="text-l font-medium text-gray-700 mb-3">{cat.label}</h3>
              <p className="text-md text-gray-500 leading-relaxed mb-8">{cat.desc}</p>

              <div className="mt-auto">
                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                  {cat.entries} Entries
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;