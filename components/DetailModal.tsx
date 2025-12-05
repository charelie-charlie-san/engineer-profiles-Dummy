'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Engineer } from '@/types';
import Image from 'next/image';
import RadarChart from './RadarChart';
import { useEffect } from 'react';

interface DetailModalProps {
  engineer: Engineer | null;
  isOpen: boolean;
  onClose: () => void;
  compareEngineers?: Engineer[];
}

export default function DetailModal({
  engineer,
  isOpen,
  onClose,
  compareEngineers,
}: DetailModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const engineersToShow = compareEngineers && compareEngineers.length > 0
    ? compareEngineers
    : engineer
    ? [engineer]
    : [];

  const statusColors: Record<string, string> = {
    Available: 'bg-green-500',
    Negotiating: 'bg-yellow-500',
    Interviewing: 'bg-blue-500',
  };

  return (
    <AnimatePresence>
      {isOpen && engineersToShow.length > 0 && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
                <h2 className="text-2xl font-bold text-gray-800">
                  {compareEngineers && compareEngineers.length > 0
                    ? 'エンジニア比較'
                    : engineer?.name}
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                {compareEngineers && compareEngineers.length > 0 ? (
                  <div className="space-y-6">
                    {compareEngineers.map((eng) => (
                      <div key={eng.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                        <div className="flex gap-6 mb-4">
                          <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src={eng.profile_image}
                              alt={eng.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-gray-800">{eng.name}</h3>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[eng.status] || 'bg-gray-500'}`}
                              >
                                {eng.status}
                              </span>
                              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                                {eng.category}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{eng.role}</p>
                            <p className="text-sm text-gray-500">{eng.summary}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">スキル比較</h3>
                      <RadarChart engineers={compareEngineers} />
                    </div>
                  </div>
                ) : engineer ? (
                  <>
                    <div className="flex gap-6 mb-6">
                      <div className="relative w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={engineer.profile_image}
                          alt={engineer.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-gray-800">{engineer.name}</h3>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[engineer.status] || 'bg-gray-500'}`}
                          >
                            {engineer.status}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                            {engineer.category}
                          </span>
                        </div>
                        <p className="text-lg text-gray-600 mb-2">{engineer.role}</p>
                        <p className="text-sm text-gray-500 mb-3">
                          経験年数: {engineer.experience_years}年
                        </p>
                        <p className="text-gray-700">{engineer.summary}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">スキル</h3>
                      <RadarChart engineers={[engineer]} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">プロジェクト実績</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {engineer.projects.map((project, index) => (
                          <div
                            key={index}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                          >
                            <h4 className="font-semibold text-gray-800 mb-2">{project.title}</h4>
                            <div className="flex flex-wrap gap-2">
                              {project.tech_stack.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

