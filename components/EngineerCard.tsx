'use client';

import { motion } from 'framer-motion';
import { Engineer } from '@/types';
import Image from 'next/image';
import { useProposalStore } from '@/store/useProposalStore';

interface EngineerCardProps {
  engineer: Engineer;
  onClick: () => void;
  isSelected?: boolean;
  onToggleSelect?: () => void;
  compareMode?: boolean;
  matchScore?: number;
}

export default function EngineerCard({
  engineer,
  onClick,
  isSelected = false,
  onToggleSelect,
  compareMode = false,
  matchScore,
}: EngineerCardProps) {
  const { toggleEngineer, isSelected: isInProposal } = useProposalStore();
  const isInProposalList = isInProposal(engineer.id);

  const statusColors: Record<string, string> = {
    Available: 'bg-green-500',
    Negotiating: 'bg-yellow-500',
    Interviewing: 'bg-blue-500',
  };

  const handleAddToProposal = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleEngineer(engineer);
  };

  // マッチ度バッジの表示判定とスタイル
  const getMatchBadge = () => {
    if (matchScore === undefined || matchScore <= 60) return null;
    
    if (matchScore >= 90) {
      return {
        text: '🔥 Perfect Match',
        className: 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white',
      };
    } else if (matchScore >= 80) {
      return {
        text: '✅ Good Match',
        className: 'bg-green-500 text-white',
      };
    }
    return null;
  };

  const matchBadge = getMatchBadge();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ 
        layout: { duration: 0.4, ease: 'easeInOut' },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
        y: { duration: 0.3 }
      }}
      className={`relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 ${
        isSelected ? 'ring-4 ring-blue-500' : ''
      }`}
      onClick={compareMode ? undefined : onClick}
    >
      <div className="relative h-48 w-full">
        <Image
          src={engineer.profile_image}
          alt={engineer.name}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute top-2 left-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[engineer.status] || 'bg-gray-500'}`}
          >
            {engineer.status}
          </span>
        </div>
        <div className="absolute top-2 right-2 flex flex-col gap-2 items-end">
          {matchBadge && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${matchBadge.className}`}
            >
              {matchBadge.text}
            </motion.div>
          )}
          <div className="flex gap-2">
            {compareMode && onToggleSelect && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSelect();
                }}
                className="z-10"
              >
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {isSelected && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-gray-700">
              {engineer.category}
            </span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{engineer.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{engineer.role}</p>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{engineer.summary}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>経験年数: {engineer.experience_years}年</span>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToProposal}
          className={`w-full py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
            isInProposalList
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {isInProposalList ? '✓ 選択済み' : '提案リストに追加'}
        </motion.button>
      </div>
    </motion.div>
  );
}

