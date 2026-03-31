import React from 'react';
import { MapPin, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LocationModalProps {
  isOpen: boolean;
  onClose: (granted: boolean) => void;
}

const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-medical-deep/60 backdrop-blur-md"
            onClick={() => onClose(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-panel max-w-md w-full p-10 rounded-[2.5rem] relative z-10 text-center"
          >
            <div className="mb-8 relative">
              <div className="w-24 h-24 bg-medical-teal/20 rounded-full mx-auto flex items-center justify-center relative">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MapPin size={48} className="text-medical-teal" />
                </motion.div>
                <div className="absolute -bottom-2 w-12 h-2 bg-black/20 blur-sm rounded-full" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">Find Pharmacies Near You</h2>
            <p className="text-gray-400 mb-10 leading-relaxed">
              Enable location access to find the cheapest medicines at pharmacies in your immediate area.
            </p>

            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => onClose(true)}
                className="glass-button !bg-medical-teal !text-white !py-4 font-bold text-lg hover:shadow-lg hover:shadow-medical-teal/20"
              >
                Allow Access
              </button>
              <button 
                onClick={() => onClose(false)}
                className="text-gray-500 hover:text-white transition-colors py-2"
              >
                Maybe Later
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LocationModal;
