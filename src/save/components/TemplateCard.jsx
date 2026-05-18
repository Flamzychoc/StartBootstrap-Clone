import React from 'react';

const TemplateCard = ({ template }) => {
  return (
    <div>
      <div className="h-52 rounded-md overflow-hidden bg-gray-100 shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
        <img src={template.image} alt={template.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex justify-between items-start mt-4">
        <div>
          <h3 className="font-semibold text-gray-900">{template.title}</h3>
          <p className="text-sm text-gray-600">{template.description}</p>
        </div>
        <div className="text-right text-sm">
          <span className={`px-2 py-1 text-xs rounded text-white ${template.isPro ? 'bg-purple-600' : 'bg-emerald-500'}`}>
            {template.isPro ? 'Pro' : 'Free'}
          </span>
          <div className="text-gray-500 mt-1">{template.downloads}</div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
