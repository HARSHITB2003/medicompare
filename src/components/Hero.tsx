import React, { useState, useRef, useEffect } from 'react';
import { Search, Pill, Store } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { medicines } from '../mockData';

interface HeroProps {
  onSearch: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [searchValue, setSearchValue] = useState('');
  const [suggestions, setSuggestions] = useState<{name: string, type: 'med' | 'chain'}[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const chains = ['Boots', 'Superdrug', 'Lloyds Pharmacy', 'Well Pharmacy', 'Tesco Pharmacy', 'Independent'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);

    if (value.trim().length > 0) {
      const lowerValue = value.toLowerCase();
      
      const filteredMeds = medicines
        .filter(m => m.name.toLowerCase().includes(lowerValue) || m.generic_name.toLowerCase().includes(lowerValue))
        .map(m => ({ name: m.name, type: 'med' as const }))
        .slice(0, 5);

      const filteredChains = chains
        .filter(c => c.toLowerCase().includes(lowerValue))
        .map(c => ({ name: c, type: 'chain' as const }))
        .slice(0, 3);

      setSuggestions([...filteredMeds, ...filteredChains]);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (name: string) => {
    setSearchValue(name);
    setShowSuggestions(false);
    onSearch(name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setShowSuggestions(false);
      onSearch(searchValue);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-medical-deep via-medical-deep to-transparent z-0 dark:block hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-white z-0 dark:hidden block" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(13,148,136,0.1),transparent_50%)] z-0" />
      
      <div className="relative z-20 text-center max-w-4xl w-full">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6 tracking-tight dark:text-white light:text-gray-900"
        >
          Compare <span className="text-medical-teal">Medicine</span> Prices
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 mb-12"
        >
          Search any medicine or pharmacy chain...
        </motion.p>

        <div className="relative max-w-2xl mx-auto w-full" ref={suggestionRef}>
          <motion.form 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative group z-30"
          >
            <div className="absolute inset-0 bg-medical-teal/20 blur-3xl group-focus-within:bg-medical-teal/40 transition-all duration-500 rounded-full" />
            <input 
              type="text"
              value={searchValue}
              onChange={handleInputChange}
              onFocus={() => searchValue.trim() && setShowSuggestions(true)}
              placeholder="e.g. Paracetamol or Boots"
              className="w-full glass-input text-lg pr-16 border-2 border-white/10 dark:text-white light:text-gray-900 relative z-10"
            />
            <button 
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 glass-button !rounded-full !p-3 z-20 hover:scale-110 transition-transform"
            >
              <Search className="w-6 h-6 text-medical-teal" />
            </button>
          </motion.form>

          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 glass-panel !rounded-3xl p-4 z-40 shadow-2xl overflow-hidden"
              >
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(s.name)}
                    className="w-full flex items-center space-x-3 p-3 hover:bg-white/10 rounded-xl transition-colors text-left group"
                  >
                    <div className="p-2 bg-medical-teal/10 rounded-lg group-hover:bg-medical-teal/20 transition-colors">
                      {s.type === 'med' ? <Pill size={18} className="text-medical-teal" /> : <Store size={18} className="text-blue-400" />}
                    </div>
                    <div>
                      <span className="font-bold dark:text-white light:text-gray-900">{s.name}</span>
                      <p className="text-xs text-gray-500 capitalize">{s.type === 'med' ? 'Medicine' : 'Pharmacy Chain'}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
