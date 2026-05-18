import React, { useState, useMemo } from 'react';
import ThemesHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';
import { useNavigate } from 'react-router-dom';

export default function Themes() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categoryOpen, setCategoryOpen] = useState(false);

  const navigate = useNavigate();
  
  const [selectedTech, setSelectedTech] = useState(technologies); 
  const [selectedPrice, setSelectedPrice] = useState(priceOptions);
  const [selectedType, setSelectedType] = useState(['Themes']);

  const handleTypeChange = (newTypes) => {
    const pickingTemplates = newTypes.includes('Templates');
    const deselectedThemes = !newTypes.includes('Themes');

    if (pickingTemplates) {
      navigate('/');
    } else if (deselectedThemes) {
      navigate('/templates'); 
    } else {
      setSelectedType(newTypes);
    }
  };

  const filteredThemes = useMemo(() => {
    return templates.filter(t => {
      const typeMatch = selectedType.some(st => t.type.toLowerCase().startsWith(st.toLowerCase().replace('s', '')));
      const categoryMatch = selectedCategory === 'All' || t.category === selectedCategory;
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = selectedPrice.length === 0 || 
                        (selectedPrice.includes('Pro') && t.isPro) || 
                        (selectedPrice.includes('Free') && !t.isPro);
      
      return typeMatch && categoryMatch && techMatch && priceMatch;
    });
  }, [selectedType, selectedCategory, selectedTech, selectedPrice]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin-top: 1rem; } `}</style>

      <ThemesHero 
        title="Bootstrap Templates & Themes"
        description="Free Bootstrap themes that are ready to customize and publish. All of our themes are built with Bootstrap 5, MIT licensed, and updated regularly!"
        bgColor="bg-red-500" 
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
        {filteredThemes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredThemes.map(t => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            Aucun thème ne correspond à ces filtres.
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
