import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const AIInsightBanner: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 rounded-2xl border-medical-teal/30 bg-medical-teal/5 mb-8 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-medical-teal/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      
      <div className="flex items-center space-x-4 relative z-10">
        <div className="bg-medical-teal/20 p-3 rounded-xl">
          <Sparkles className="w-6 h-6 text-medical-teal animate-pulse" />
        </div>
        <div>
          <h4 className="font-bold text-medical-teal">AI Insight</h4>
          <p className="text-gray-300">
            Generic Ibuprofen 200mg averages <span className="text-green-400 font-bold">62% less</span> than branded Nurofen across nearby pharmacies.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AIInsightBanner;
