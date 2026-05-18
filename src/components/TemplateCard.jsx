import { Download } from 'lucide-react';
import React from 'react';

const TemplateCard = ({ template }) => {
  return (
    <div>
      <div className="h-62 rounded-md overflow-hidden bg-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_0_rgba(0,0,0,0.35)] shadow-[0_0_25px_0_rgba(0,0,0,0.20)]">
        <img src={template.image} alt={template.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex justify-between items-start mt-4">
        <div>
          <h3 className="font-semibold text-gray-900">{template.title}</h3>
          <p className="text-sm text-gray-600">{template.description}</p>
        </div>
        <div className="text-right text-sm">
          <span className={`px-2 py-1 text-xs rounded ${template.isPro ?  'text-blue-600 bg-blue-100' : 'text-emerald-600 bg-emerald-100'}`}>
            {template.isPro ? 'Pro' : 'Free'}
          </span>
          <div className="flex items-center justify-end gap-1.5 text-gray-500 text-xs mt-2 font-medium">
            <Download size={13} strokeWidth={2.5} />
            <span>{template.downloads}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
