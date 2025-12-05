'use client';

import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays, startOfDay, differenceInDays, isBefore, isToday } from 'date-fns';
import Image from 'next/image';
import { Engineer } from '@/types';
import GanttBar from './GanttBar';

interface TimelineViewProps {
  engineers: Engineer[];
  onEngineerClick: (engineer: Engineer) => void;
}

// エンジニアの日付データをモック生成
function generateMockDates(engineer: Engineer): { startDate: Date; endDate: Date } {
  const today = startOfDay(new Date());
  let startDate: Date;
  let endDate: Date;

  if (engineer.status === 'Available') {
    // 今日から開始
    startDate = today;
    endDate = addDays(today, 90); // 3ヶ月後
  } else if (engineer.status === 'Interviewing') {
    // 2週間後から開始
    startDate = addDays(today, 14);
    endDate = addDays(startDate, 60); // 開始から2ヶ月
  } else if (engineer.status === 'Negotiating') {
    // 1週間後から開始
    startDate = addDays(today, 7);
    endDate = addDays(startDate, 45);
  } else {
    // Busy or other: 1-2ヶ月後から開始
    const randomDays = Math.floor(Math.random() * 30) + 30; // 30-60日後
    startDate = addDays(today, randomDays);
    endDate = addDays(startDate, 90);
  }

  return { startDate, endDate };
}

export default function TimelineView({ engineers, onEngineerClick }: TimelineViewProps) {
  const today = startOfDay(new Date());
  const startDate = today;
  const endDate = addDays(today, 90); // 3ヶ月分
  const totalDays = differenceInDays(endDate, startDate) + 1;
  const dayWidth = 40; // 1日の幅（px）

  // エンジニアにモック日付を追加
  const engineersWithDates = useMemo(() => {
    return engineers.map(eng => {
      const dates = generateMockDates(eng);
      return {
        ...eng,
        startDate: dates.startDate,
        endDate: dates.endDate,
      };
    });
  }, [engineers]);

  // 日付配列を生成
  const dates = useMemo(() => {
    const dateArray: Date[] = [];
    for (let i = 0; i < totalDays; i++) {
      dateArray.push(addDays(startDate, i));
    }
    return dateArray;
  }, [startDate, totalDays]);

  const todayIndex = dates.findIndex(d => isToday(d));
  const todayPosition = todayIndex * dayWidth;

  const [scrollLeft, setScrollLeft] = useState(0);

  return (
    <div className="relative bg-white/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
      {/* グリッド背景 */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: `${dayWidth}px 60px`,
        }}
      />

      <div className="flex h-[600px] overflow-hidden">
        {/* 左カラム（固定・Sticky） */}
        <div className="w-64 flex-shrink-0 border-r border-gray-200/50 bg-white/80 backdrop-blur-md sticky left-0 z-20 overflow-y-auto custom-scrollbar">
          <div className="p-4 space-y-2">
            {engineersWithDates.map((engineer, index) => (
              <motion.div
                key={engineer.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50/50 transition-colors cursor-pointer"
                onClick={() => onEngineerClick(engineer)}
              >
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={engineer.profile_image}
                    alt={engineer.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-gray-800 truncate">
                    {engineer.name}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {engineer.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 右エリア（横スクロール） */}
        <div 
          className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar"
          onScroll={(e) => setScrollLeft(e.currentTarget.scrollLeft)}
        >
          <div className="relative" style={{ width: `${totalDays * dayWidth}px`, minHeight: '100%' }}>
            {/* ヘッダー（日付ラベル） */}
            <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-gray-200/50">
              <div className="flex h-12">
                {dates.map((date, index) => {
                  const isPast = isBefore(date, today) && !isToday(date);
                  const isTodayDate = isToday(date);
                  
                  return (
                    <div
                      key={index}
                      className={`flex-shrink-0 flex flex-col items-center justify-center border-r border-gray-200/30 ${
                        isPast ? 'opacity-40' : ''
                      }`}
                      style={{ width: `${dayWidth}px` }}
                    >
                      {date.getDate() === 1 || index === 0 ? (
                        <>
                          <div className="text-xs font-semibold text-gray-600">
                            {format(date, 'M月')}
                          </div>
                          <div className={`text-xs ${isTodayDate ? 'font-bold text-blue-600' : 'text-gray-500'}`}>
                            {format(date, 'd')}
                          </div>
                        </>
                      ) : (
                        <div className={`text-xs ${isTodayDate ? 'font-bold text-blue-600' : 'text-gray-500'}`}>
                          {format(date, 'd')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Todayインジケーター */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-600 to-transparent z-30"
              style={{ left: `${todayPosition}px` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg whitespace-nowrap">
                Today
              </div>
            </div>

            {/* エンジニア行 */}
            <div className="relative">
              {engineersWithDates.map((engineer, engineerIndex) => {
                const barStart = differenceInDays(engineer.startDate, startDate);
                const barEnd = differenceInDays(engineer.endDate, startDate);
                const barLength = barEnd - barStart + 1;

                return (
                  <div
                    key={engineer.id}
                    className="border-b border-gray-100/50 h-16 flex items-center relative"
                  >
                    {/* ガントバー */}
                    {barStart >= 0 && barStart < totalDays && (
                      <div
                        className="absolute h-8"
                        style={{
                          left: `${barStart * dayWidth}px`,
                          width: `${barLength * dayWidth}px`,
                        }}
                      >
                        <GanttBar
                          engineer={engineer}
                          startDate={engineer.startDate}
                          endDate={engineer.endDate}
                          todayPosition={todayPosition - barStart * dayWidth}
                          onClick={() => onEngineerClick(engineer)}
                          index={engineerIndex}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Stickyカラムの境界の影とBlur（スクロール時のみ） */}
      {scrollLeft > 0 && (
        <div className="absolute left-64 top-0 bottom-0 w-8 bg-gradient-to-r from-white/80 to-transparent pointer-events-none z-30" />
      )}
    </div>
  );
}

