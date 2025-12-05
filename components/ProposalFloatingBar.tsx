'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useProposalStore } from '@/store/useProposalStore';
import { useRouter } from 'next/navigation';

export default function ProposalFloatingBar() {
  const { selectedEngineers } = useProposalStore();
  const router = useRouter();
  const count = selectedEngineers.length;

  const handleGoToProposal = () => {
    router.push('/proposal');
  };

  if (count === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 px-6 py-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">{count}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {count}名が選択されています
              </p>
              <p className="text-xs text-gray-500">提案リストに追加済み</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGoToProposal}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            提案プレビューへ
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

