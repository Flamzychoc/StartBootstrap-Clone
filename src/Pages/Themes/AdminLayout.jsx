import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DynamicHero from '../../components/DynamicHero';
import FilterBar from '../../components/FilterBar';
import TemplateCard from '../../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../../assets/templateData';

export default function AdminLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isTemplateRoute = pathname.includes('/templates/');

  const [selectedType, setSelectedType] = useState(() => 
    isTemplateRoute ? ['Templates'] : ['Themes']
  );

  const [selectedCategory, setSelectedCategory] = useState('Admin & Dashboard');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(technologies);
  const [selectedPrice, setSelectedPrice] = useState(priceOptions);

  useEffect(() => {
    const isTemplate = pathname.includes('/templates/');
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
        navigate('/themes/admin-dashboard');
      } else {
        navigate('/templates/admin-dashboard');
      }
      return;
    }

    const hasThemes = newTypes.includes('Themes');
    const hasTemplates = newTypes.includes('Templates');

    if (hasThemes && hasTemplates) {
      setSelectedType(['Themes', 'Templates']);
      navigate('/themes/admin-dashboard');
    } else if (hasTemplates) {
      setSelectedType(['Templates']);
      navigate('/templates/admin-dashboard');
    } else {
      setSelectedType(['Themes']);
      navigate('/themes/admin-dashboard');
    }
  };


  const handlePriceChange = (newPrice) => {
    if (newPrice.length === 0) {
      setSelectedPrice(selectedPrice.includes('Free') ? ['Pro'] : ['Free']);
    } else {
      setSelectedPrice(newPrice);
    }
  };

  const hasThemes = selectedType.includes('Themes');
  const hasTemplates = selectedType.includes('Templates');

  let heroTitle, heroDesc, heroBg;
  if (hasThemes && hasTemplates) {
    heroTitle = "All Admin Templates & Themes";
    heroDesc = "Our entire library of Bootstrap admin themes and templates. These products are a perfect starting point for building your next web application!";
    heroBg = "bg-[#dc3545]"; 
  } else if (hasTemplates) {
    heroTitle = "Admin & Dashboard Templates";
    heroDesc = "Free Bootstrap 5 admin templates for creating web application layouts, perfect for your next dashboard project.";
    heroBg = "bg-slate-700";
  } else {
    heroTitle = "Bootstrap Admin Themes";
    heroDesc = "Free Bootstrap 5 admin themes ready to customize and publish - a perfect starting point for your next web application.";
    heroBg = "bg-[#dc3545]";
  }

  const filteredData = useMemo(() => {
    return templates.filter(t => {
      const typeMatch = selectedType.some(st => t.type.toLowerCase().startsWith(st.toLowerCase().replace('s', '')));
      const categoryMatch = t.category === 'Admin & Dashboard';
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
