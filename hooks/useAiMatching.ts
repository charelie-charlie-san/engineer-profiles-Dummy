import { useMemo } from 'react';
import { Engineer } from '@/types';

interface MatchResult {
  engineer: Engineer;
  score: number;
  matchedKeywords: string[];
}

// キーワード辞書（マッピング）
const keywordDictionary: Record<string, string[]> = {
  // フロントエンド関連
  'フロントエンド': ['React', 'Next.js', 'Vue', 'Nuxt', 'Tailwind', 'TypeScript', 'JavaScript', 'Frontend'],
  'フロント': ['React', 'Next.js', 'Vue', 'Nuxt', 'Tailwind', 'TypeScript', 'JavaScript', 'Frontend'],
  'React': ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  'Vue': ['Vue', 'Nuxt', 'JavaScript'],
  'Next.js': ['Next.js', 'React', 'TypeScript'],
  'Nuxt': ['Nuxt', 'Vue', 'JavaScript'],
  
  // バックエンド関連
  'バックエンド': ['Go', 'Rust', 'Java', 'Python', 'Node.js', 'SQL', 'Backend', 'Spring', 'Laravel', 'Rails'],
  'バック': ['Go', 'Rust', 'Java', 'Python', 'Node.js', 'SQL', 'Backend', 'Spring', 'Laravel', 'Rails'],
  'Go': ['Go', 'Rust', 'Backend'],
  'Rust': ['Rust', 'Go', 'Backend'],
  'Java': ['Java', 'Spring', 'Backend'],
  'Python': ['Python', 'Backend', 'Machine Learning'],
  'Node.js': ['Node.js', 'JavaScript', 'Backend'],
  
  // デザイン/UI関連
  'デザイン': ['Figma', 'UI/UX Design', 'Design', 'Motion', 'UI/UX'],
  'UI': ['UI/UX Design', 'Figma', 'Design', 'Motion', 'UI Implement'],
  'UX': ['UI/UX Design', 'Figma', 'Design', 'Motion'],
  'Figma': ['Figma', 'UI/UX Design', 'Design'],
  'モーション': ['Motion', 'Framer Motion'],
  
  // マネジメント/リード関連
  'マネジメント': ['PM', 'Project Mgmt', 'Team Lead', 'Team Mgmt', 'Scrum', 'Management', 'Lead'],
  'PM': ['PM', 'Project Mgmt', 'Scrum', 'Management'],
  'リード': ['Team Lead', 'Lead', 'Backend Lead', 'Team Mgmt'],
  'スクラム': ['Scrum', 'PM', 'Project Mgmt', 'Agile'],
  'アジャイル': ['Agile', 'Scrum', 'PM'],
  
  // その他
  'データ': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Data'],
  'AI': ['Machine Learning', 'Python', 'Generative AI'],
  'モバイル': ['Flutter', 'Swift', 'Kotlin', 'Mobile'],
  'フルスタック': ['Full-stack', 'Rails', 'React', 'Ruby on Rails'],
};

// テキストから関連キーワードを抽出
function extractKeywords(text: string): string[] {
  const lowerText = text.toLowerCase();
  const keywords: Set<string> = new Set();
  
  // 辞書をチェック
  for (const [key, values] of Object.entries(keywordDictionary)) {
    if (lowerText.includes(key.toLowerCase())) {
      values.forEach(v => keywords.add(v));
    }
  }
  
  // 直接的な技術名も追加
  const techKeywords = [
    'React', 'Vue', 'Next.js', 'Nuxt', 'Go', 'Rust', 'Java', 'Python',
    'TypeScript', 'JavaScript', 'Figma', 'UI/UX', 'PM', 'Scrum',
    'Flutter', 'Swift', 'Kotlin', 'Laravel', 'Rails', 'Spring'
  ];
  
  techKeywords.forEach(tech => {
    if (lowerText.includes(tech.toLowerCase())) {
      keywords.add(tech);
    }
  });
  
  return Array.from(keywords);
}

// エンジニアのマッチ度スコアを計算
function calculateMatchScore(engineer: Engineer, query: string, keywords: string[]): MatchResult {
  let score = 0;
  const matchedKeywords: string[] = [];
  const lowerQuery = query.toLowerCase();
  
  // hard_skills の名前が入力テキストまたは関連語句に含まれる場合: +20点
  engineer.hard_skills.forEach(skill => {
    const skillLower = skill.name.toLowerCase();
    if (keywords.some(kw => skillLower.includes(kw.toLowerCase())) || 
        lowerQuery.includes(skillLower)) {
      score += 20;
      matchedKeywords.push(skill.name);
    }
  });
  
  // role や summary にキーワードが含まれる場合: +15点
  const roleLower = engineer.role.toLowerCase();
  const summaryLower = engineer.summary.toLowerCase();
  
  keywords.forEach(kw => {
    const kwLower = kw.toLowerCase();
    if (roleLower.includes(kwLower) && !matchedKeywords.includes(kw)) {
      score += 15;
      matchedKeywords.push(kw);
    }
    if (summaryLower.includes(kwLower) && !matchedKeywords.includes(kw)) {
      score += 15;
      matchedKeywords.push(kw);
    }
  });
  
  // projects の tech_stack に含まれる場合: +10点
  engineer.projects.forEach(project => {
    project.tech_stack.forEach(tech => {
      const techLower = tech.toLowerCase();
      if (keywords.some(kw => techLower.includes(kw.toLowerCase())) || 
          lowerQuery.includes(techLower)) {
        score += 10;
        if (!matchedKeywords.includes(tech)) {
          matchedKeywords.push(tech);
        }
      }
    });
  });
  
  // 最大100点に制限
  score = Math.min(score, 100);
  
  return {
    engineer,
    score,
    matchedKeywords: Array.from(new Set(matchedKeywords)),
  };
}

export function useAiMatching(engineers: Engineer[], query: string): MatchResult[] {
  return useMemo(() => {
    if (!query.trim()) {
      return engineers.map(eng => ({ engineer: eng, score: 0, matchedKeywords: [] }));
    }
    
    const keywords = extractKeywords(query);
    const results = engineers.map(eng => calculateMatchScore(eng, query, keywords));
    
    // スコアが60点以下の場合は低スコアとして扱う（表示はするが、ソートは下に）
    // スコア順にソート（高い順）
    return results.sort((a, b) => {
      // 60点以下は下に
      if (a.score <= 60 && b.score > 60) return 1;
      if (a.score > 60 && b.score <= 60) return -1;
      return b.score - a.score;
    });
  }, [engineers, query]);
}

