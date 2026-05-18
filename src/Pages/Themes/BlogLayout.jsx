import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function BlogLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  
  const isTemplateRoute = pathname.includes('/templates/');
  const isThemeRoute = pathname.includes('/themes/');
  const isAllRoute = pathname === '/blog-news';

  const [selectedType, setSelectedType] = useState(() => {
    if (isAllRoute) return ['Themes', 'Templates'];
    return isTemplateRoute ? ['Templates'] : ['Themes'];
  });

  const [selectedCategory, setSelectedCategory] = useState('Blog & News');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(['Free', 'Pro']);

  if (isTemplateRoute && !selectedType.includes('Templates') && selectedType.length === 1) {
    setSelectedType(['Templates']);
  } else if (isThemeRoute && !selectedType.includes('Themes') && selectedType.length === 1) {
    setSelectedType(['Themes']);
  } else if (isAllRoute && selectedType.length !== 2) {
    setSelectedType(['Themes', 'Templates']);
  }

  const handleTypeChange = (newTypes) => {
    if (newTypes.length === 0) {
      if (selectedType.includes('Templates')) {
        navigate('/themes/blog-news');
      } else {
        navigate('/templates/blog-news');
      }
      return;
    }

    setSelectedType(newTypes);
    const hasThemes = newTypes.includes('Themes');
    const hasTemplates = newTypes.includes('Templates');

    if (hasThemes && hasTemplates) {
      navigate('/blog-news');
    } else if (hasTemplates) {
      navigate('/templates/blog-news');
    } else {
      navigate('/themes/blog-news');
    }
  };

  const handlePriceChange = (newPrice) => {
    if (newPrice.length === 0) {
      setSelectedPrice(selectedPrice.includes('Free') ? ['Pro'] : ['Free']);
    } else {
      setSelectedPrice(newPrice);
    }
  };

  // Logique du Hero
  const hasThemes = selectedType.includes('Themes');
  const hasTemplates = selectedType.includes('Templates');
  let heroTitle, heroDesc, heroBg;

  if (hasThemes && hasTemplates) {
    heroTitle = "All Blog Templates & Themes";
    heroDesc = "Bootstrap blog themes and news templates to use a starter layouts for your next blog, magazine, or news website.";
    heroBg = "bg-[#dc3545]"; 
  } else if (hasTemplates) {
    heroTitle = "Blog & News Templates";
    heroDesc = "Free Bootstrap 5 blog templates and layouts to get your news or magazine project started quickly.";
    heroBg = "bg-slate-700";
  } else {
    heroTitle = "Bootstrap Blog Themes";
    heroDesc = "Ready-to-customize Bootstrap blog themes built with Bootstrap 5, MIT licensed, and updated regularly.";
    heroBg = "bg-[#dc3545]";
  }

  const filteredData = useMemo(() => {
    return templates.filter(t => {
      const typeMatch = selectedType.some(st => t.type.toLowerCase().startsWith(st.toLowerCase().replace('s', '')));
      const categoryMatch = t.category === 'Blog & News';
      const techMatch = selectedTech.length === 0 || t.technologies.some(tech => selectedTech.includes(tech));
      const priceMatch = (selectedPrice.includes('Pro') && t.isPro) || (selectedPrice.includes('Free') && !t.isPro);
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
          priceOptions={priceOptions} selectedPrice={selectedPrice} setSelectedPrice={handlePriceChange}
          showTypeFilter={true} selectedType={selectedType} setSelectedType={handleTypeChange}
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
