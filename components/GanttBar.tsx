'use client';

import { motion } from 'framer-motion';
import { Engineer } from '@/types';

interface GanttBarProps {
  engineer: Engineer;
  startDate: Date;
  endDate: Date;
  todayPosition: number;
  onClick: () => void;
  index: number;
}

export default function GanttBar({
  engineer,
  startDate,
  endDate,
  todayPosition,
  onClick,
  index,
}: GanttBarProps) {
  const getBarStyle = () => {
    const status = engineer.status;
    
    if (status === 'Available') {
      return 'bg-gradient-to-r from-green-400 via-green-500 to-emerald-500';
    } else if (status === 'Interviewing') {
      return 'bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500';
    } else if (status === 'Negotiating') {
      return 'bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500';
    } else {
      // Busy or other
      return 'bg-gradient-to-r from-red-400 via-pink-500 to-purple-500';
    }
  };

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{
        delay: index * 0.05,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="group relative h-8 rounded-full cursor-pointer"
      onClick={onClick}
    >
      <div className={`h-full rounded-full ${getBarStyle()} shadow-lg group-hover:shadow-xl transition-all duration-200`} />
      
      {/* ツールチップ */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
        <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
          <div className="font-semibold">{engineer.name}</div>
          <div className="text-gray-300 mt-1">
            {startDate.toLocaleDateString('ja-JP')} - {endDate.toLocaleDateString('ja-JP')}
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
        </div>
      </div>
    </motion.div>
  );
}

