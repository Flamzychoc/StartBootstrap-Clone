import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function Templates() {
  const navigate = useNavigate();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(priceOptions);
  const [selectedType, setSelectedType] = useState(['Templates']);

  const handleTypeChange = (newTypes) => {
    const hasThemes = newTypes.includes('Themes');
    const hasTemplates = newTypes.includes('Templates');

    if (hasTemplates && hasThemes) {
      setSelectedType(['Themes', 'Templates']);
      navigate('/');
    } else if (!hasTemplates) {
      setSelectedType(['Themes']);
      navigate('/themes');
    } else {
      setSelectedType(['Templates']);
    }
  };

  const filteredTemplates = useMemo(() => {
    return templates.filter(t => {
      const typeMatch = selectedType.some(st => t.type.toLowerCase().startsWith(st.toLowerCase().replace('s', '')));
      const categoryMatch = selectedCategory === 'All' || t.category === selectedCategory;
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = selectedPrice.length === 0 || (selectedPrice.includes('Pro') && t.isPro) || (selectedPrice.includes('Free') && !t.isPro);
      return typeMatch && categoryMatch && techMatch && priceMatch;
    });
  }, [selectedType, selectedCategory, selectedTech, selectedPrice]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin-top: 1rem; } `}</style>
      
      <DynamicHero 
        title="Bootstrap Templates" 
        description="Free Bootstrap templates that are perfect starter layouts for your next web based project. With minimal added CSS, these layouts are ready for customizing" 
        bgColor="bg-slate-900" textColor="text-white" subTextColor="text-white/50"
      />

      <div className='max-w-6xl mx-auto'>
        <FilterBar 
          showTypeFilter={true} 
          selectedType={selectedType} 
          setSelectedType={handleTypeChange} 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
          categoryOpen={categoryOpen} 
          setCategoryOpen={setCategoryOpen} 
          categories={categories} 
          technologies={technologies} 
          selectedTech={selectedTech} 
          setSelectedTech={setSelectedTech} 
          priceOptions={priceOptions} 
          selectedPrice={selectedPrice} 
          setSelectedPrice={setSelectedPrice} 
        />

        <main className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredTemplates.map(t => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
