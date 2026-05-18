import React, { useState, useMemo } from 'react';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function PortfolioLayout() {
  const [selectedCategory, setSelectedCategory] = useState('Portfolio & Resume');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(priceOptions);

  const filteredData = useMemo(() => {
    return templates.filter(t => {
      const categoryMatch = t.category === 'Portfolio & Resume';
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = selectedPrice.length === 0 || (selectedPrice.includes('Pro') && t.isPro) || (selectedPrice.includes('Free') && !t.isPro);
      return categoryMatch && techMatch && priceMatch;
    });
  }, [selectedTech, selectedPrice]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin: 1rem 0; }`}</style>
      
      <DynamicHero 
        title="Bootstrap Portfolio & Resume Themes" 
        description="Free Bootstrap themes that are ready to customize and publish. All of our themes are built with Bootstrap 5, MIT licensed, and updated regularly!" 
        bgColor="bg-[#dc3545]" 
      />

      <div className="max-w-6xl mx-auto">
        <FilterBar 
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          categoryOpen={categoryOpen} setCategoryOpen={setCategoryOpen}
          categories={categories} technologies={technologies}
          selectedTech={selectedTech} setSelectedTech={setSelectedTech}
          priceOptions={priceOptions} selectedPrice={selectedPrice} setSelectedPrice={setSelectedPrice}
        />

        <main className="px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredData.length > 0 ? (
              filteredData.map(t => <TemplateCard key={t.id} template={t} />)
            ) : (
              <div className="col-span-full text-center py-20 text-gray-500 italic">
                No portfolio items matching these filters.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
