'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CategoryFilter from '@/components/CategoryFilter';
import EngineerCard from '@/components/EngineerCard';
import DetailModal from '@/components/DetailModal';
import ProposalFloatingBar from '@/components/ProposalFloatingBar';
import ViewToggle from '@/components/ViewToggle';
import TimelineView from '@/components/TimelineView';
import { Engineer } from '@/types';
import engineersData from '@/data/engineers.json';
import { useAiMatching } from '@/hooks/useAiMatching';
import { useDebounce } from '@/hooks/useDebounce';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedEngineer, setSelectedEngineer] = useState<Engineer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<Set<string>>(new Set());
  const [matchingQuery, setMatchingQuery] = useState('');
  const [currentView, setCurrentView] = useState<'grid' | 'timeline'>('grid');

  const engineers = engineersData as Engineer[];
  
  // Debounce処理（0.3秒）
  const debouncedQuery = useDebounce(matchingQuery, 300);
  
  // AIマッチング
  const matchingResults = useAiMatching(engineers, debouncedQuery);
  const isMatchingMode = debouncedQuery.trim().length > 0;

  // カテゴリ一覧を取得
  const categories = useMemo(() => {
    const uniqueCategories = new Set(engineers.map((eng) => eng.category));
    return Array.from(uniqueCategories).sort();
  }, [engineers]);

  // フィルタリングされたエンジニアリスト
  const filteredEngineers = useMemo(() => {
    // マッチングモードの場合はマッチング結果を使用
    if (isMatchingMode) {
      return matchingResults.map(result => result.engineer);
    }
    
    // 通常モード
    if (!selectedCategory) return engineers;
    return engineers.filter((eng) => eng.category === selectedCategory);
  }, [engineers, selectedCategory, isMatchingMode, matchingResults]);
  
  // マッチ度スコアのマップ（エンジニアID -> スコア）
  const matchScoreMap = useMemo(() => {
    const map = new Map<string, number>();
    matchingResults.forEach(result => {
      map.set(result.engineer.id, result.score);
    });
    return map;
  }, [matchingResults]);

  // 比較用のエンジニアリスト
  const compareEngineers = useMemo(() => {
    return engineers.filter((eng) => selectedForCompare.has(eng.id));
  }, [engineers, selectedForCompare]);

  const handleCardClick = (engineer: Engineer) => {
    if (compareMode) {
      // 比較モードの場合は選択をトグル
      const newSelected = new Set(selectedForCompare);
      if (newSelected.has(engineer.id)) {
        newSelected.delete(engineer.id);
      } else if (newSelected.size < 2) {
        newSelected.add(engineer.id);
      }
      setSelectedForCompare(newSelected);
    } else {
      // 通常モードの場合は詳細を表示
      setSelectedEngineer(engineer);
      setIsModalOpen(true);
    }
  };

  const handleToggleCompare = (engineerId: string) => {
    const newSelected = new Set(selectedForCompare);
    if (newSelected.has(engineerId)) {
      newSelected.delete(engineerId);
    } else if (newSelected.size < 2) {
      newSelected.add(engineerId);
    }
    setSelectedForCompare(newSelected);
  };

  const handleCompareClick = () => {
    if (compareEngineers.length === 2) {
      setSelectedEngineer(null);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEngineer(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              エンジニアプロフィール
            </h1>
            <p className="text-gray-600">
              優秀なエンジニアを探して、比較してみましょう
            </p>
          </div>
          <ViewToggle currentView={currentView} onViewChange={setCurrentView} />
        </div>

        {/* 案件マッチ度診断セクション */}
        <div className="mb-6 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            🤖 AI案件マッチ度診断
          </h2>
          <textarea
            value={matchingQuery}
            onChange={(e) => setMatchingQuery(e.target.value)}
            placeholder="例：新規SaaS開発。ReactとGoを使用し、要件定義から入れるテックリードを探しています..."
            className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700"
          />
          {isMatchingMode && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-sm text-gray-600"
            >
              💡 マッチングモードが有効です。カテゴリーフィルターは無効化されています。
            </motion.p>
          )}
        </div>

        <div className="mb-6 flex justify-center gap-4">
          <button
            onClick={() => {
              setCompareMode(!compareMode);
              setSelectedForCompare(new Set());
            }}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              compareMode
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
            }`}
          >
            {compareMode ? '比較モード ON' : '比較モード OFF'}
          </button>
          {compareMode && compareEngineers.length === 2 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleCompareClick}
              className="px-6 py-3 rounded-full font-semibold bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors"
            >
              比較を表示
            </motion.button>
          )}
        </div>

        <div className={isMatchingMode ? 'opacity-50 pointer-events-none' : ''}>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {compareMode && currentView === 'grid' && (
          <div className="mb-4 text-center">
            <p className="text-sm text-gray-600">
              {selectedForCompare.size === 0
                ? '比較したいエンジニアを2人選択してください'
                : selectedForCompare.size === 1
                ? 'あと1人選択してください'
                : '2人選択済み - 「比較を表示」ボタンをクリック'}
            </p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {currentView === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredEngineers.map((engineer) => (
                  <EngineerCard
                    key={engineer.id}
                    engineer={engineer}
                    onClick={() => handleCardClick(engineer)}
                    isSelected={selectedForCompare.has(engineer.id)}
                    onToggleSelect={() => handleToggleCompare(engineer.id)}
                    compareMode={compareMode}
                    matchScore={matchScoreMap.get(engineer.id)}
                  />
                ))}
              </motion.div>

              {filteredEngineers.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    該当するエンジニアが見つかりませんでした
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <TimelineView
                engineers={filteredEngineers}
                onEngineerClick={handleCardClick}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <DetailModal
        engineer={selectedEngineer}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        compareEngineers={compareMode && compareEngineers.length === 2 ? compareEngineers : undefined}
      />

      <ProposalFloatingBar />
    </div>
  );
}
