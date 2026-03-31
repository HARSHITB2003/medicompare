import React from 'react';

const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-card p-6 h-64 overflow-hidden relative">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 glass-panel rounded-xl animate-pulse bg-white/5" />
              <div className="space-y-2">
                <div className="h-4 w-32 glass-panel rounded animate-pulse bg-white/5" />
                <div className="h-3 w-48 glass-panel rounded animate-pulse bg-white/5" />
              </div>
            </div>
            <div className="w-8 h-8 glass-panel rounded-full animate-pulse bg-white/5" />
          </div>
          <div className="space-y-4 mt-auto">
            <div className="h-8 w-24 glass-panel rounded animate-pulse bg-white/5" />
            <div className="h-4 w-32 glass-panel rounded animate-pulse bg-white/5" />
            <div className="h-12 w-full glass-panel rounded-xl animate-pulse bg-white/5" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
