import React, { useState } from 'react';
import Hero from '../components/Hero';
import FilterBar from '../components/FilterBar';
import TemplateCard from '../components/TemplateCard';
import { templates, categories, technologies, priceOptions } from '../assets/templateData';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState(['HTML', 'Angular', 'Vue']);
  const [selectedPrice, setSelectedPrice] = useState(['Pro', 'Free']);

  const getEffectiveTechs = (template, allTemplates) => {
  if (template.type !== "Bundle" || !template.contains) return template.technologies;
  return template.contains.flatMap(
    (id) => allTemplates.find((t) => t.id === id)?.technologies ?? []
  );
};

const filteredTemplates = templates.filter((t) => {
  const techs = getEffectiveTechs(t, templates);
  const techMatch = selectedTech.length === 0 || selectedTech.some((tech) => techs.includes(tech));
  const priceMatch = (selectedPrice.includes("Free") && !t.isPro) || (selectedPrice.includes("Pro") && t.isPro);
  const categoryMatch = selectedCategory === "All" || t.category === selectedCategory;
  return techMatch && priceMatch && categoryMatch;
});

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        /* Keep all your custom .filter-card, .checkbox-custom, and font CSS here */
        .filter-card { background: white; border-radius: 0.5rem; box-shadow: 0 0 30px rgba(0,0,0,0.12); padding: 0.5rem 0.75rem; cursor: pointer; min-height: 50px; display: flex; justify-content: center; }
        .checkbox-custom { appearance: none; width: 18px; height: 18px; border: 2px solid #dc3545; border-radius: 3px; cursor: pointer; margin-right: 6px; position: relative; }
        .checkbox-custom:checked { background-color: #dc3545; }
        .checkbox-custom:checked::after { content: '✓'; position: absolute; color: white; font-size: 12px; top: -1px; left: 2px; font-weight: bold; }
        .full-divider { width: 100%; height: 1px; background: #e5e7eb; margin-top: 1rem; }
      `}</style>

      <Hero />
      <div className='max-w-6xl mx-auto'>
      <FilterBar 
        selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
        categoryOpen={categoryOpen} setCategoryOpen={setCategoryOpen}
        categories={categories} technologies={technologies}
        selectedTech={selectedTech} setSelectedTech={setSelectedTech}
        priceOptions={priceOptions} selectedPrice={selectedPrice} setSelectedPrice={setSelectedPrice}
      />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </main>
      </div>
    </div>
  );
}
