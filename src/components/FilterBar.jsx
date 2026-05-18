import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FilterBar = ({
  selectedCategory,
  setSelectedCategory,
  categoryOpen,
  setCategoryOpen,
  categories,
  technologies,
  selectedTech,
  setSelectedTech,
  priceOptions,
  selectedPrice,
  setSelectedPrice,
  showTypeFilter = false,
  showPriceFilter = true,
  selectedType,
  setSelectedType
}) => {

  const navigate = useNavigate();

  const handlePriceToggle = (price) => {
    if (selectedPrice.includes(price)) {
      if (selectedPrice.length === 1) {
        const otherOption = priceOptions.find(p => p !== price);
        setSelectedPrice([otherOption]);
      } else {
        setSelectedPrice(selectedPrice.filter(p => p !== price));
      }
    } else {
      setSelectedPrice([...selectedPrice, price]);
    }
  };

  return (
    <section id='templates-grid' className="max-w-7xl mx-auto px-6 pt-5">
      <div className="flex items-center justify-between gap-6">
        
        <div className="flex flex-col relative">
          <span className="text-sm text-gray-500 italic mb-1 leading-none">Category</span>
          <button
            onClick={() => setCategoryOpen(!categoryOpen)}
            className="filter-card flex items-center justify-between px-4 h-12"
          >
            <span className="text-sm">{selectedCategory}</span>
            <ChevronRight
              size={15}
              className={`${categoryOpen ? "rotate-90" : ""} transition-transform text-gray-900`}
            />
          </button>

          {categoryOpen && (
            <div className="absolute top-full mt-2 w-56 bg-white rounded-md shadow-xl z-20 border border-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat.text}
                  onClick={() => {
                    setSelectedCategory(cat.text); 
                    setCategoryOpen(false);
                    navigate(cat.path); 
                  }}
                  className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-100 text-left"
                >
                  <span className={selectedCategory === cat.text ? 'text-red-500 font-medium' : ''}>
                    {cat.text}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-5">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 italic mb-1 leading-none">Technologies</span>
            <div className="filter-card flex items-center h-12">
              {technologies.map((tech) => (
                <label key={tech} className="flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-colors hover:bg-gray-200 border-r border-gray-200 last:border-r-0">
                  <input
                    type="checkbox"
                    className="checkbox-custom cursor-pointer"
                    checked={selectedTech.includes(tech)}
                    onChange={() => setSelectedTech(selectedTech.includes(tech) ? selectedTech.filter((t) => t !== tech) : [...selectedTech, tech])}
                  />
                  <span className="text-sm select-none">{tech}</span>
                </label>
              ))}
            </div>
          </div>

          {showPriceFilter && <div className="flex flex-col">
            <span className="text-sm text-gray-500 italic mb-1 leading-none">Price</span>
            <div className="filter-card flex items-center h-12">
              {priceOptions.map((price, index) => (
                <label key={price} className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer hover:bg-gray-200 ${index !== priceOptions.length - 1 ? 'border-r border-gray-200 pr-4' : ''}`}>
                  <input
                    type="checkbox"
                    className="checkbox-custom cursor-pointer"
                    checked={selectedPrice.includes(price)}
                    onChange={() => handlePriceToggle(price)}
                  />
                  <span className="text-sm select-none">{price}</span>
                </label>
              ))}
            </div>
          </div>}

          {showTypeFilter && (
            <div className="flex flex-col">
              <div className="flex items-center gap-1 mb-1 leading-none">
                <span className="text-sm text-gray-500 italic">Type</span>
                <div className="relative group flex items-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex items-center justify-center cursor-help">
                    <span className="text-[9px] text-white font-bold">i</span>
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-gray-800 text-white text-[10px] rounded shadow-xl z-50 pointer-events-none">
                    Themes are fully styled layouts. Templates are basic blueprints with minimal custom styling.
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                  </div>
                </div>
              </div>
              <div className="filter-card flex items-center h-12">
                {['Themes', 'Templates'].map((type, index) => (
                  <label key={type} className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer hover:bg-gray-200 ${index === 0 ? 'border-r border-gray-200' : ''}`}>
                    <input
                      type="checkbox"
                      className="checkbox-custom cursor-pointer"
                      checked={selectedType.includes(type)}
                      onChange={() => {
                      const nextTypes = selectedType.includes(type)
                        ? selectedType.filter((t) => t !== type)
                        : [...selectedType, type];
                      
                      // ON ENVOIE TOUJOURS, même si c'est vide. 
                      // C'est le Layout qui décidera de la navigation.
                      setSelectedType(nextTypes); 
                    }}
                    />
                    <span className="text-sm select-none">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="full-divider" />
    </section>
  );
};

export default FilterBar;
