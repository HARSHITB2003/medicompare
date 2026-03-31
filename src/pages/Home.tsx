import React, { useState, useEffect, useMemo } from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import ResultCard from '../components/ResultCard';
import FilterPanel from '../components/FilterPanel';
import AIInsightBanner from '../components/AIInsightBanner';
import LocationModal from '../components/LocationModal';
import PriceWatchModal from '../components/PriceWatchModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { medicines, prices } from '../mockData';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState<string | undefined>();
  const [allMatchedPrices, setAllMatchedPrices] = useState(prices);
  const [userCoords, setUserCoords] = useState<{lat: number, lng: number} | null>(null);

  // Filter States
  const [selectedChains, setSelectedChains] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('price-low');
  const [isGenericOnly, setIsGenericOnly] = useState(false);

  useEffect(() => {
    const hasAsked = localStorage.getItem('locationAsked');
    if (!hasAsked) {
      setTimeout(() => setIsLocationModalOpen(true), 2000);
    }
  }, []);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 3958.8;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleLocationClose = (granted: boolean) => {
    setIsLocationModalOpen(false);
    localStorage.setItem('locationAsked', 'true');
    if (granted) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  };

  const handleWatchPrice = (medicineName?: string) => {
    setSelectedMedicine(medicineName);
    setIsWatchModalOpen(true);
  };

  const handleSearch = (query: string) => {
    setLoading(true);
    setShowResults(true);
    setSelectedChains([]); // Reset filters on new search
    
    setTimeout(() => {
      const lowerQuery = query.toLowerCase().trim();
      const matchedMeds = medicines.filter(m => 
        m.name.toLowerCase().includes(lowerQuery) || 
        m.generic_name.toLowerCase().includes(lowerQuery)
      );
      
      const matchedMedIds = matchedMeds.map(m => m.id);
      let results = prices.filter(p => matchedMedIds.includes(p.medicine_id));
      
      if (results.length === 0) {
        results = prices.filter(p => p.pharmacy?.chain.toLowerCase().includes(lowerQuery));
      }

      setAllMatchedPrices(results);
      setLoading(false);
    }, 1200);
  };

  // Memoized Filtered Results
  const filteredPrices = useMemo(() => {
    let results = [...allMatchedPrices];

    // Filter by Chain
    if (selectedChains.length > 0) {
      results = results.filter(p => selectedChains.includes(p.pharmacy?.chain || ''));
    }

    // Filter by Generic Only
    if (isGenericOnly) {
      results = results.filter(p => p.medicine?.name === p.medicine?.generic_name);
    }

    // Add distance if coordinates exist
    if (userCoords) {
      results = results.map(p => ({
        ...p,
        distance: calculateDistance(userCoords.lat, userCoords.lng, p.pharmacy?.lat || 0, p.pharmacy?.lng || 0)
      }));
    }

    // Sort
    if (sortBy === 'distance-near' && userCoords) {
      results.sort((a, b) => ((a as any).distance || 0) - ((b as any).distance || 0));
    } else {
      results.sort((a, b) => a.price - b.price);
    }

    return results;
  }, [allMatchedPrices, selectedChains, sortBy, isGenericOnly, userCoords]);

  const toggleChain = (chain: string) => {
    setSelectedChains(prev => 
      prev.includes(chain) ? prev.filter(c => c !== chain) : [...prev, chain]
    );
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <LocationModal 
        isOpen={isLocationModalOpen} 
        onClose={handleLocationClose} 
      />
      <PriceWatchModal 
        isOpen={isWatchModalOpen}
        onClose={() => setIsWatchModalOpen(false)}
        medicineName={selectedMedicine}
      />
      {!showResults ? (
        <>
          <Hero onSearch={handleSearch} />
          <HowItWorks />
        </>
      ) : (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => {
              setShowResults(false);
              setAllMatchedPrices(prices);
            }}
            className="mb-8 text-medical-teal hover:underline flex items-center space-x-2"
          >
            ← Back to search
          </motion.button>
          
          <div className="flex flex-col lg:flex-row gap-12">
            <FilterPanel 
              selectedChains={selectedChains}
              onToggleChain={toggleChain}
              onSortChange={setSortBy}
              onToggleGeneric={() => setIsGenericOnly(!isGenericOnly)}
              isGenericOnly={isGenericOnly}
            />
            <div className="flex-grow">
              {filteredPrices.length > 0 && <AIInsightBanner />}
              {loading ? (
                <LoadingSkeleton />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
                  {filteredPrices.length > 0 ? (
                    filteredPrices.map((price, idx) => (
                      <ResultCard 
                        key={price.id}
                        price={price} 
                        isCheapest={idx === 0}
                        savingsPercentage={idx === 0 ? 35 : undefined}
                        onWatchClick={handleWatchPrice}
                      />
                    ))
                  ) : (
                    <div className="col-span-full text-center py-20 glass-panel rounded-3xl">
                      <p className="text-xl text-gray-400">No results found matching your filters.</p>
                      <button 
                        onClick={() => {
                          setSelectedChains([]);
                          setIsGenericOnly(false);
                        }}
                        className="text-medical-teal mt-4 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
