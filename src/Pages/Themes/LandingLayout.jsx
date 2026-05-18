import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function LandingLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isTemplateRoute = pathname.includes('/templates/');

  // 1. On initialise l'état DIRECTEMENT en fonction de l'URL
  // Cela évite de devoir faire un useEffect au chargement
  const [selectedType, setSelectedType] = useState(() => 
    isTemplateRoute ? ['Templates'] : ['Themes']
  );

  const [selectedCategory, setSelectedCategory] = useState('Landing Pages');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(priceOptions);

  useEffect(() => {
    const isTemplate = pathname.includes('/templates');
    
    if (isTemplate && !selectedType.includes('Templates') && selectedType.length === 1) {
      setSelectedType(['Templates']);
    } else if (!isTemplate && !selectedType.includes('Themes') && selectedType.length === 1) {
      setSelectedType(['Themes']);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

    const handleTypeChange = (newTypes) => {
    if (newTypes.length === 0) {
      if (selectedType.includes('Templates')) {
        navigate('/themes/landing-pages');
      } else {
        navigate('/templates/landing-pages');
      }
      return;
    }

    const hasThemes = newTypes.includes('Themes');
    const hasTemplates = newTypes.includes('Templates');

    if (hasThemes && hasTemplates) {
      setSelectedType(['Themes', 'Templates']);
      navigate('/themes/landing-pages');
    } else if (hasTemplates) {
      setSelectedType(['Templates']);
      navigate('/templates/landing-pages');
    } else {
      setSelectedType(['Themes']);
      navigate('/themes/landing-pages');
    }
  };

  const hasThemes = selectedType.includes('Themes');
  const hasTemplates = selectedType.includes('Templates');

  let heroTitle, heroDesc, heroBg;

  if (hasThemes && hasTemplates) {
    heroTitle = "All Landing Pages & Headers";
    heroDesc = "Bootstrap landing page templates, themes, and Bootstrap page headers ready to download and customize to create your next landing page.";
    heroBg = "bg-[#dc3545]"; 
  } else if (hasTemplates) {
    heroTitle = "Bootstrap Landing Page Templates";
    heroDesc = "Free Bootstrap 5 landing page templates and page headers that can help you get started on your next Bootstrap based landing page project";
    heroBg = "bg-slate-700";
  } else {
    heroTitle = "Bootstrap Landing Page Themes";
    heroDesc = "Free Bootstrap themes that are ready to customize and publish. All of our themes are built with Bootstrap 5, MIT licensed, and updated regularly!";
    heroBg = "bg-[#dc3545]";
  }

  const filteredData = useMemo(() => {
    return templates.filter(t => {
      const typeMatch = selectedType.some(st => t.type.toLowerCase().startsWith(st.toLowerCase().replace('s', '')));
      const categoryMatch = t.category === 'Landing Pages';
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = selectedPrice.length === 0 || (selectedPrice.includes('Pro') && t.isPro) || (selectedPrice.includes('Free') && !t.isPro);
      return categoryMatch && techMatch && priceMatch && typeMatch;
    });
  }, [selectedTech, selectedPrice, selectedType]);

  return (
    <div className="min-h-screen bg-white">
      <style>{`.full-divider { width: 100%; height: 1px; background: #e5e7eb; margin: 1rem 0; }`}</style>
      
      <DynamicHero title={heroTitle} description={heroDesc} bgColor={heroBg} />

      <div className="max-w-6xl mx-auto">
        <FilterBar 
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          categoryOpen={categoryOpen} setCategoryOpen={setCategoryOpen}
          categories={categories} technologies={technologies}
          selectedTech={selectedTech} setSelectedTech={setSelectedTech}
          priceOptions={priceOptions} selectedPrice={selectedPrice} setSelectedPrice={setSelectedPrice}
          showTypeFilter={true} 
          selectedType={selectedType}
          setSelectedType={handleTypeChange}
        />

        <main className="px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredData.map(t => <TemplateCard key={t.id} template={t} />)}
          </div>
        </main>
      </div>
    </div>
  );
}
