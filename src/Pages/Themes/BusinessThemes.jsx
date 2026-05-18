import React, { useState, useMemo } from 'react';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function BusinessThemes() {
  const [selectedCategory, setSelectedCategory] = useState('Business & Corporate');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(['Pro', 'Free']);


  const handlePriceChange = (newPrices) => {
    let updatedPrices = newPrices;
    if (newPrices.length === 0) {
      updatedPrices = selectedPrice.includes('Pro') ? ['Free'] : ['Pro'];
    }
    setSelectedPrice(updatedPrices);
  };

  const filteredData = useMemo(() => {
    return templates.filter(t => {
      const isBusiness = t.category === 'Business & Corporate';
      const isBundle = t.technologies.includes('Bundle');
      
      const categoryMatch = isBusiness || isBundle;
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = (selectedPrice.includes('Pro') && t.isPro) || (selectedPrice.includes('Free') && !t.isPro);
      
      return categoryMatch && techMatch && priceMatch;
    });
  }, [selectedTech, selectedPrice]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin: 1rem 0; }`}</style>
      
      <DynamicHero 
        title="Business & Corporate Themes"
        description="Free Bootstrap business and corporate website themes that are ready to customize and publish - perfect for creating business websites for clients, or any other type of project."
        bgColor="bg-[#dc3545]"
      />

      <div className="max-w-6xl mx-auto">
        <FilterBar 
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          categoryOpen={categoryOpen} setCategoryOpen={setCategoryOpen}
          categories={categories} technologies={technologies}
          selectedTech={selectedTech} setSelectedTech={setSelectedTech}
          priceOptions={priceOptions} 
          selectedPrice={selectedPrice} 
          setSelectedPrice={handlePriceChange}
          showTypeFilter={false}
        />

        <main className="px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredData.map(t => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
