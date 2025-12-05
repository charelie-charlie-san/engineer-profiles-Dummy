'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProposalStore } from '@/store/useProposalStore';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Engineer } from '@/types';

export default function ProposalPage() {
  const { selectedEngineers, removeEngineer } = useProposalStore();
  const router = useRouter();
  const [showPrice, setShowPrice] = useState(false);

  const handleBack = () => {
    router.push('/');
  };

  const formatPrice = (price?: number) => {
    if (!price) return '---';
    return `¥${price.toLocaleString()}`;
  };

  const statusColors: Record<string, string> = {
    Available: 'bg-green-500',
    Negotiating: 'bg-yellow-500',
    Interviewing: 'bg-blue-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ヘッダー */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>戻る</span>
          </button>
          <h1 className="text-xl font-bold text-gray-800">提案プレビュー</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">単価表示</span>
            <button
              onClick={() => setShowPrice(!showPrice)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                showPrice ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  showPrice ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {selectedEngineers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              提案リストにエンジニアが追加されていません
            </p>
            <button
              onClick={handleBack}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              エンジニア一覧に戻る
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <p className="text-gray-600">
                {selectedEngineers.length}名のエンジニアが選択されています
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedEngineers.map((engineer) => (
                <motion.div
                  key={engineer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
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
                        className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                          statusColors[engineer.status] || 'bg-gray-500'
                        }`}
                      >
                        {engineer.status}
                      </span>
                    </div>
                    <div className="absolute top-2 right-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-gray-700">
                        {engineer.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {engineer.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{engineer.role}</p>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                      {engineer.summary}
                    </p>
                    <div className="border-t border-gray-200 pt-3 mt-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-500">時給単価</span>
                        <span
                          className={`text-sm font-semibold ${
                            showPrice ? 'text-gray-800' : 'text-transparent blur-sm select-none'
                          }`}
                        >
                          {formatPrice(engineer.hourly_rate)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">月額単価</span>
                        <span
                          className={`text-sm font-semibold ${
                            showPrice ? 'text-gray-800' : 'text-transparent blur-sm select-none'
                          }`}
                        >
                          {formatPrice(engineer.monthly_rate)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeEngineer(engineer.id)}
                      className="mt-3 w-full py-2 px-4 bg-red-100 text-red-600 rounded-lg font-semibold text-sm hover:bg-red-200 transition-colors"
                    >
                      リストから削除
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

