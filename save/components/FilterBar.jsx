import React from 'react';
import { ChevronRight } from 'lucide-react';

const FilterBar = ({
  // Props communes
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
  // Props spécifiques à la page Themes
  showTypeFilter = false,
  selectedType,
  setSelectedType
}) => {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-5">
      <div className="flex items-center justify-between gap-6">
        
        {/* 1. CATEGORY */}
        <div className="flex flex-col relative">
          <span className="text-sm text-gray-500 italic mb-1 leading-none">
            Category
          </span>
          <button
            onClick={() => setCategoryOpen(!categoryOpen)}
            className="filter-card flex items-center justify-between px-3 h-12 w-56"
          >
            <span>{selectedCategory}</span>
            <ChevronRight
              size={18}
              className={`${categoryOpen ? "rotate-90" : ""} transition-transform`}
            />
          </button>

          {categoryOpen && (
            <div className="absolute top-full mt-2 w-56 bg-white rounded-md shadow-xl z-20 border border-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCategoryOpen(false);
                  }}
                  className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-200 text-left"
                >
                  <span className={selectedCategory === cat ? 'text-red-600 font-medium' : ''}>
                    {cat}
                  </span>
                  <ChevronRight 
                    size={16} 
                    className={selectedCategory === cat ? 'text-red-600' : 'text-gray-400'} 
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. TYPE (Affiché uniquement si showTypeFilter est true) */}
        {showTypeFilter && (
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 italic mb-1 leading-none">
              Type
            </span>
            <div className="filter-card flex items-center h-12">
              {['Themes', 'Templates'].map((type, index) => (
                <label
                  key={type}
                  className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-colors hover:bg-gray-200 ${
                    index === 0 ? 'border-r border-gray-200' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    className="checkbox-custom cursor-pointer"
                    checked={selectedType.includes(type)}
                    onChange={() =>
                      setSelectedType(
                        selectedType.includes(type)
                          ? selectedType.filter((t) => t !== type)
                          : [...selectedType, type]
                      )
                    }
                  />
                  <span className="text-sm select-none">{type}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-5">
          {/* 3. TECHNOLOGIES */}
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 italic mb-1 leading-none">
              Technologies
            </span>
            <div className="filter-card flex items-center h-12">
              {technologies.map((tech) => (
                <label
                  key={tech}
                  className="flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-colors hover:bg-gray-200 border-r border-gray-200 last:border-r-0"
                >
                  <input
                    type="checkbox"
                    className="checkbox-custom cursor-pointer"
                    checked={selectedTech.includes(tech)}
                    onChange={() =>
                      setSelectedTech(
                        selectedTech.includes(tech)
                          ? selectedTech.filter((t) => t !== tech)
                          : [...selectedTech, tech]
                      )
                    }
                  />
                  <span className="text-sm select-none">{tech}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 4. PRICE */}
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 italic mb-1 leading-none">
              Price
            </span>
            <div className="filter-card flex items-center h-12">
              {priceOptions.map((price, index) => (
                <label
                  key={price}
                  className={`
                    flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-colors 
                    hover:bg-gray-200 
                    ${index !== priceOptions.length - 1 ? 'border-r border-gray-200 pr-4' : ''}
                  `}
                >
                  <input
                    type="checkbox"
                    className="checkbox-custom cursor-pointer"
                    checked={selectedPrice.includes(price)}
                    onChange={() =>
                      setSelectedPrice(
                        selectedPrice.includes(price)
                          ? selectedPrice.filter((p) => p !== price)
                          : [...selectedPrice, price]
                      )
                    }
                  />
                  <span className="text-sm select-none">{price}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="full-divider mt-6" />
    </section>
  );
};

export default FilterBar;
