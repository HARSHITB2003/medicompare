import React from 'react';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const chains = ['Boots', 'Superdrug', 'Lloyds Pharmacy', 'Well Pharmacy', 'Tesco Pharmacy', 'Independent'];

interface FilterPanelProps {
  selectedChains: string[];
  onToggleChain: (chain: string) => void;
  onSortChange: (sort: string) => void;
  onToggleGeneric: () => void;
  isGenericOnly: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ 
  selectedChains, 
  onToggleChain, 
  onSortChange, 
  onToggleGeneric,
  isGenericOnly 
}) => {
  return (
    <aside className="w-full lg:w-72 space-y-8 h-fit lg:sticky lg:top-32">
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center space-x-2 mb-6">
          <Filter className="w-5 h-5 text-medical-teal" />
          <h3 className="font-bold text-lg dark:text-white light:text-gray-900">Filters</h3>
        </div>

        <div className="space-y-6">
          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-3">Sort By</label>
            <div className="relative">
              <select 
                onChange={(e) => onSortChange(e.target.value)}
                className="w-full glass-input !py-3 !px-4 !rounded-xl appearance-none pr-10 bg-transparent text-sm dark:text-white light:text-gray-900"
              >
                <option value="price-low">Price: Low to High</option>
                <option value="distance-near">Distance: Near to Far</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Chains */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-3">Pharmacy Chains</label>
            <div className="space-y-3">
              {chains.map((chain) => {
                const isSelected = selectedChains.includes(chain);
                return (
                  <label 
                    key={chain} 
                    className="flex items-center space-x-3 cursor-pointer group"
                    onClick={() => onToggleChain(chain)}
                  >
                    <div className={`w-5 h-5 glass-panel rounded-lg flex items-center justify-center transition-colors ${isSelected ? 'bg-medical-teal border-medical-teal' : 'group-hover:bg-medical-teal/20'}`}>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-sm transition-colors ${isSelected ? 'text-medical-teal font-bold' : 'dark:text-gray-300 light:text-gray-600'}`}>
                      {chain}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Generic Toggle */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-sm dark:text-gray-300 light:text-gray-600">Generic only</span>
            <button 
              onClick={onToggleGeneric}
              className={`w-10 h-6 glass-panel rounded-full relative p-1 transition-colors ${isGenericOnly ? 'bg-medical-teal/40' : ''}`}
            >
              <motion.div 
                animate={{ x: isGenericOnly ? 16 : 0 }}
                className={`w-4 h-4 rounded-full shadow-sm ${isGenericOnly ? 'bg-medical-teal' : 'bg-gray-400'}`} 
              />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterPanel;
