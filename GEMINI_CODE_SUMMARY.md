# エンジニアプロフィールアプリ - コードサマリー

このファイルは、Geminiにコードを渡す際のサマリーです。

---

## 1. メインページ (app/page.tsx)

```typescript
'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CategoryFilter from '@/components/CategoryFilter';
import EngineerCard from '@/components/EngineerCard';
import DetailModal from '@/components/DetailModal';
import { Engineer } from '@/types';
import engineersData from '@/data/engineers.json';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedEngineer, setSelectedEngineer] = useState<Engineer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<Set<string>>(new Set());

  // カテゴリ一覧を取得
  const categories = useMemo(() => {
    const uniqueCategories = new Set(engineers.map((eng) => eng.category));
    return Array.from(uniqueCategories).sort();
  }, [engineers]);

  // フィルタリングされたエンジニアリスト
  const filteredEngineers = useMemo(() => {
    if (!selectedCategory) return engineers;
    return engineers.filter((eng) => eng.category === selectedCategory);
  }, [engineers, selectedCategory]);

  // 比較用のエンジニアリスト
  const compareEngineers = useMemo(() => {
    return engineers.filter((eng) => selectedForCompare.has(eng.id));
  }, [engineers, selectedForCompare]);

  // ... イベントハンドラー
}
```

**主な機能:**
- カテゴリーフィルターの状態管理
- 比較モードの切り替え
- モーダルの開閉管理
- フィルタリングと比較用のエンジニアリスト生成

---

## 2. 詳細モーダル (components/DetailModal.tsx)

**主な機能:**
- エンジニアの詳細情報をモーダルで表示
- レーダーチャートの表示
- 比較モード時の2人並列表示
- Framer Motionによるアニメーション

**特徴:**
- 背景ブラー効果
- スムーズな表示アニメーション
- プロジェクト実績の表示
- レスポンシブ対応

---

## 3. レーダーチャート (components/RadarChart.tsx)

**主な機能:**
- Rechartsを使用したレーダーチャート
- 複数エンジニアのスキルを重ねて表示
- アニメーション付き表示
- すべてのスキル名を統合して表示

**特徴:**
- 比較モード対応（最大2人）
- スキル名の自動統合
- カスタマイズ可能な色設定

---

## 4. エンジニアカード (components/EngineerCard.tsx)

**主な機能:**
- エンジニア情報をカード形式で表示
- 比較モード時のチェックボックス
- クリックで詳細モーダルを開く
- ステータスとカテゴリのバッジ表示

**特徴:**
- Framer Motionのlayoutアニメーション
- ホバーエフェクト
- 選択状態の視覚的フィードバック

---

## 5. カテゴリーフィルター (components/CategoryFilter.tsx)

**主な機能:**
- カテゴリーボタンの表示
- 選択状態の管理
- ホバー・クリックアニメーション

---

## データ構造 (types/index.ts)

```typescript
export interface HardSkill {
  name: string;
  score: number;
}

export interface Project {
  title: string;
  tech_stack: string[];
}

export interface Engineer {
  id: string;
  category: string;
  name: string;
  role: string;
  experience_years: number;
  status: string;
  profile_image: string;
  summary: string;
  hard_skills: HardSkill[];
  projects: Project[];
}
```

---

## 現在の実装のポイント

1. **状態管理**: useStateとuseMemoを活用
2. **パフォーマンス**: useMemoでフィルタリング結果をメモ化
3. **アニメーション**: Framer MotionでスムーズなUI
4. **型安全性**: TypeScriptで型定義
5. **レスポンシブ**: Tailwind CSSでモバイル対応

---

## 改善の余地がある箇所

1. **状態管理**: 複数のuseStateをuseReducerやZustandで統合
2. **パフォーマンス**: React.memoやuseCallbackの活用
3. **エラーハンドリング**: データ読み込みエラーの処理
4. **アクセシビリティ**: ARIA属性の追加
5. **テスト**: ユニットテスト・E2Eテストの追加

