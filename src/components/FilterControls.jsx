import React from 'react';
import { Palette, Contrast, RotateCw } from 'lucide-react';

const FilterControls = ({ onFilterApply, appliedFilters, isProcessing }) => {
  const filters = [
    {
      id: 'grayscale',
      name: 'Grayscale',
      description: 'Convert to black and white',
      icon: Contrast,
    },
    {
      id: 'sepia',
      name: 'Sepia',
      description: 'Add vintage sepia tone',
      icon: Palette,
    },
    {
      id: 'invert',
      name: 'Invert',
      description: 'Invert all colors',
      icon: RotateCw,
    },
  ];

  return (
    <div className="space-y-3">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isApplied = appliedFilters.includes(filter.id);
        
        return (
          <button
            key={filter.id}
            onClick={() => onFilterApply(filter.id)}
            disabled={isProcessing}
            className={`
              w-full flex items-center gap-3 p-4 rounded-md border transition-all duration-base ease-smooth
              ${isApplied
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-surface border-border hover:border-primary/50 hover:bg-primary/5'
              }
              ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div className={`
              p-2 rounded-md transition-colors duration-base ease-smooth
              ${isApplied 
                ? 'bg-white/20' 
                : 'bg-bg'
              }
            `}>
              <Icon size={16} className={isApplied ? 'text-white' : 'text-textSecondary'} />
            </div>
            
            <div className="flex-1 text-left">
              <div className={`
                font-medium text-base
                ${isApplied ? 'text-white' : 'text-textPrimary'}
              `}>
                {filter.name}
              </div>
              <div className={`
                text-sm
                ${isApplied ? 'text-white/80' : 'text-textSecondary'}
              `}>
                {filter.description}
              </div>
            </div>
            
            {isApplied && (
              <div className="w-2 h-2 bg-white rounded-full"></div>
            )}
          </button>
        );
      })}
      
      <div className="pt-2 border-t border-border">
        <p className="text-sm text-textSecondary">
          Filters are applied in the order you click them. Use Reset to start over.
        </p>
      </div>
    </div>
  );
};

export default FilterControls;