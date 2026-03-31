import React from 'react';
import { MapPin, ExternalLink, Bell, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Price } from '../types/database';

interface ResultCardProps {
  price: Price & { distance?: number };
  isCheapest?: boolean;
  savingsPercentage?: number;
  onWatchClick?: (medicineName: string) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ price, isCheapest, savingsPercentage, onWatchClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="glass-card p-6 flex flex-col h-full hover:shadow-medical-teal/20 relative cursor-default"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 glass-panel rounded-xl flex items-center justify-center font-bold text-xl text-medical-teal">
            {price.pharmacy?.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-lg dark:text-white light:text-gray-900">{price.pharmacy?.name}</h3>
            <p className="text-gray-400 text-sm flex items-center">
              <MapPin className="w-3 h-3 mr-1" /> {price.pharmacy?.address}
              {price.distance !== undefined && (
                <span className="ml-2 text-medical-teal font-bold">• {price.distance.toFixed(1)} miles</span>
              )}
            </p>
          </div>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            if (onWatchClick) onWatchClick(price.medicine?.name || '');
          }}
          className="p-2 glass-button !p-2 !rounded-full hover:bg-medical-teal/20 transition-colors group/bell"
          title="Watch Price"
        >
          <Bell className="w-4 h-4 group-hover/bell:animate-bounce" />
        </button>
      </div>

      <div className="flex-grow flex flex-col justify-end">
        <div className="flex items-baseline space-x-2 mb-2">
          <span className="text-3xl font-bold text-green-400">£{price.price.toFixed(2)}</span>
          {savingsPercentage && savingsPercentage > 0 && (
            <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-xs font-bold">
              -{savingsPercentage}% cheaper
            </span>
          )}
        </div>
        
        <p className="text-gray-400 text-xs mb-6">
          Last updated: {new Date(price.last_updated).toLocaleDateString()}
        </p>

        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(price.pharmacy?.address || '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button w-full flex items-center justify-center space-x-2 hover:bg-medical-teal/20 group/nav"
          onClick={(e) => e.stopPropagation()}
        >
          <Navigation className="w-4 h-4 group-hover/nav:translate-x-1 group-hover/nav:-translate-y-1 transition-transform" />
          <span>Get Directions</span>
        </a>
      </div>

      {isCheapest && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-medical-teal text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg z-10">
          CHEAPEST OPTION
        </div>
      )}
    </motion.div>
  );
};

export default ResultCard;
