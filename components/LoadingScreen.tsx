'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Search, Target, ShieldAlert, Sparkles, Terminal } from 'lucide-react';

const stages = [
  { text: 'Анализируем структуру сайта...', minProgress: 0, maxProgress: 20, icon: Search, color: 'text-blue-400' },
  { text: 'Изучаем рыночную нишу и ЦА...', minProgress: 20, maxProgress: 40, icon: Target, color: 'text-purple-400' },
  { text: 'Проверяем SEO-оптимизацию и теги...', minProgress: 40, maxProgress: 60, icon: Terminal, color: 'text-emerald-400' },
  { text: 'Ищем слабые места и баги UX...', minProgress: 60, maxProgress: 80, icon: ShieldAlert, color: 'text-rose-400' },
  { text: 'Формируем пошаговые рекомендации...', minProgress: 80, maxProgress: 100, icon: Sparkles, color: 'text-indigo-400' },
];

export default function LoadingScreen({ targetUrl }: { targetUrl: string }) {
  const [progress, setProgress] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useEffect(() => {
    // Increment progress slowly over time to simulate active work
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 98) {
          clearInterval(progressInterval);
          return 98; // Hold at 98% until loading finishes
        }
        
        // Custom increment speed: faster at start, slower at end
        let increment = 1;
        if (prev < 30) increment = 2.5;
        else if (prev < 60) increment = 1.5;
        else if (prev < 85) increment = 1.0;
        else increment = 0.4;

        const nextProgress = prev + increment;
        return parseFloat(nextProgress.toFixed(1));
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Find the active stage based on progress value
    const currentStageIndex = stages.findIndex(
      (stage) => progress >= stage.minProgress && progress < stage.maxProgress
    );
    if (currentStageIndex !== -1 && currentStageIndex !== activeStageIndex) {
      setActiveStageIndex(currentStageIndex);
    }
  }, [progress, activeStageIndex]);

  const ActiveIcon = stages[activeStageIndex]?.icon || Search;
  const activeColor = stages[activeStageIndex]?.color || 'text-indigo-400';

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-20 px-6 relative overflow-hidden bg-[#030014]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 filter blur-3xl pointer-events-none rounded-full"></div>
      
      <div className="max-w-xl w-full text-center relative z-10">
        {/* Animated Cyber Ring / Scanner */}
        <div className="relative w-32 h-32 mx-auto mb-10">
          {/* Pulsing outer glow */}
          <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping opacity-75"></div>
          
          {/* Rotating scan ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-r-2 border-indigo-500/80 border-b border-l border-white/5"
          ></motion.div>
          
          {/* Inner ring */}
          <div className="absolute inset-4 rounded-full border border-white/5 bg-slate-950/60 flex items-center justify-center shadow-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStageIndex}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={activeColor}
              >
                <ActiveIcon className="w-10 h-10 animate-pulse" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* URL label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-xs font-mono mb-6 max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
          <span>Анализируем:</span>
          <span className="text-slate-300 font-semibold">{targetUrl}</span>
        </div>

        {/* Main Status Text */}
        <div className="h-8 mb-6">
          <AnimatePresence mode="wait">
            <motion.h3
              key={activeStageIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-lg sm:text-xl font-bold text-white tracking-wide"
            >
              {stages[activeStageIndex]?.text}
            </motion.h3>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-2.5 bg-slate-900 border border-white/5 rounded-full overflow-hidden p-0.5 mb-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-600 via-indigo-400 to-purple-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          ></motion.div>
        </div>

        {/* Progress Percentage */}
        <div className="flex justify-between items-center text-xs font-mono text-slate-500 px-1">
          <span>ИНТЕЛЛЕКТУАЛЬНЫЙ АНАЛИЗ</span>
          <span className="text-slate-300 font-semibold">{Math.floor(progress)}%</span>
        </div>

        {/* Running code logs animation */}
        <div className="mt-8 p-4 bg-slate-950/80 border border-white/5 rounded-xl text-left font-mono text-[10px] sm:text-xs text-slate-500 overflow-hidden h-28 flex flex-col justify-end gap-1.5 shadow-2xl">
          <div className="text-indigo-400/70">GET {targetUrl} ... 200 OK</div>
          <div className="text-slate-600">DOM парсинг заголовков H1-H3 завершен...</div>
          {progress > 20 && <div className="text-slate-600">Выделение текстового слоя (5000 символов) завершено...</div>}
          {progress > 40 && <div className="text-purple-400/70">Вызов AI-модели маркетинга...</div>}
          {progress > 60 && <div className="text-slate-600">Анализ SEO метатегов завершен...</div>}
          {progress > 80 && <div className="text-emerald-400/70">Построение UX-модели и рекомендаций...</div>}
          <div className="text-slate-300 animate-pulse border-l-2 border-indigo-400 pl-1 py-0.5 bg-indigo-500/5">
            {progress < 20 ? 'Сбор метаданных...' :
             progress < 40 ? 'Кластеризация текстов и выявление тематики...' :
             progress < 60 ? 'Валидация мета-тегов SEO...' :
             progress < 80 ? 'Поиск барьеров конверсии...' : 'Рендеринг финального отчета...'}
          </div>
        </div>
      </div>
    </div>
  );
}
