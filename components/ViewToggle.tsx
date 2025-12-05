'use client';

import { motion } from 'framer-motion';

type ViewType = 'grid' | 'timeline';

interface ViewToggleProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export default function ViewToggle({ currentView, onViewChange }: ViewToggleProps) {
  return (
    <div className="inline-flex bg-white/80 backdrop-blur-sm rounded-xl p-1 shadow-lg border border-gray-200/50">
      <button
        onClick={() => onViewChange('grid')}
        className="relative px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors z-10"
      >
        {currentView === 'grid' && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md"
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
        <span className={`relative z-10 ${currentView === 'grid' ? 'text-white' : 'text-gray-600'}`}>
          Grid
        </span>
      </button>
      <button
        onClick={() => onViewChange('timeline')}
        className="relative px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors z-10"
      >
        {currentView === 'timeline' && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md"
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
        <span className={`relative z-10 ${currentView === 'timeline' ? 'text-white' : 'text-gray-600'}`}>
          Timeline
        </span>
      </button>
    </div>
  );
}

