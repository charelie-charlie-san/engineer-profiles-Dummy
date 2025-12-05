'use client';

import { useEffect, useState } from 'react';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Engineer } from '@/types';
import { motion } from 'framer-motion';

interface RadarChartProps {
  engineers: Engineer[];
  colors?: string[];
}

export default function RadarChart({ engineers, colors = ['#3b82f6', '#ef4444'] }: RadarChartProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  // すべてのエンジニアのスキル名を統合
  const allSkillNames = new Set<string>();
  engineers.forEach((engineer) => {
    engineer.hard_skills.forEach((skill) => {
      allSkillNames.add(skill.name);
    });
  });
  const skillNames = Array.from(allSkillNames);

  // 各エンジニアのデータを準備
  const data = skillNames.map((skillName) => {
    const dataPoint: Record<string, string | number> = { skill: skillName };
    engineers.forEach((engineer, index) => {
      const skill = engineer.hard_skills.find((s) => s.name === skillName);
      dataPoint[`engineer${index}`] = skill ? skill.score : 0;
    });
    return dataPoint;
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: animated ? 1 : 0, scale: animated ? 1 : 0.8 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full h-96"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: '#9ca3af' }}
          />
          {engineers.map((engineer, index) => (
            <Radar
              key={engineer.id}
              name={engineer.name}
              dataKey={`engineer${index}`}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={engineers.length === 1 ? 0.6 : 0.2}
              strokeWidth={2}
            />
          ))}
        </RechartsRadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

