'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuditReport, Recommendation } from '../types/analysis';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  LayoutDashboard, 
  Target, 
  Sparkles, 
  HelpCircle, 
  Printer, 
  ArrowLeft,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  ExternalLink
} from 'lucide-react';

export default function ReportView({ report }: { report: AuditReport }) {
  const [activeTab, setActiveTab] = useState<'summary' | 'niche' | 'positives' | 'issues' | 'recommendations'>('summary');

  const { seo, ux, marketing, trust } = report.scores;
  const overallScore = Math.round((seo + ux + marketing + trust) / 4);

  // Helper for progress ring offset
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
    if (score >= 60) return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
    return 'text-rose-400 border-rose-500/20 bg-rose-500/5';
  };

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return 'stroke-emerald-500';
    if (score >= 60) return 'stroke-amber-500';
    return 'stroke-rose-500';
  };

  const getPriorityBadge = (priority: Recommendation['priority']) => {
    switch (priority) {
      case 'high':
        return <span className="px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-rose-500/10 border border-rose-500/30 text-rose-400">Высокий</span>;
      case 'medium':
        return <span className="px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400">Средний</span>;
      case 'low':
        return <span className="px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">Низкий</span>;
    }
  };

  const tabs = [
    { id: 'summary', label: 'Сводка', icon: LayoutDashboard },
    { id: 'niche', label: 'Анализ ниши', icon: Target },
    { id: 'positives', label: 'Сильные и слабые стороны', icon: ShieldCheck },
    { id: 'issues', label: 'Ошибки SEO и UX', icon: ShieldAlert },
    { id: 'recommendations', label: 'Рекомендации ИИ', icon: Sparkles },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 print:py-0 print:px-0">
      <div className="glow-blur-indigo top-0 left-1/4"></div>
      <div className="glow-blur-purple bottom-10 right-10"></div>

      {/* Report Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-white/5 pb-8 print:border-none print:pb-0">
        <div>
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2 font-mono print:hidden">
            <button 
              onClick={() => window.location.href = '/'}
              className="hover:text-indigo-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Новый анализ</span>
            </button>
            <span>/</span>
            <span>Маркетинговый аудит</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white flex items-center gap-3 flex-wrap">
            <span>Анализ сайта:</span>
            <a 
              href={report.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors inline-flex items-center gap-1.5 underline underline-offset-4"
            >
              {report.url.replace(/^https?:\/\/(www\.)?/i, '')}
              <ExternalLink className="w-4 h-4 print:hidden" />
            </a>
          </h1>
          <p className="text-slate-500 text-sm mt-2 font-mono">
            Аудит проведен: {report.analyzedAt}
          </p>
        </div>

        <button 
          onClick={() => window.print()}
          className="self-start md:self-auto flex items-center gap-2 py-2.5 px-4 rounded-xl border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/5 text-slate-300 hover:text-white transition-all text-sm font-semibold cursor-pointer print:hidden shadow-lg shadow-black/20"
        >
          <Printer className="w-4 h-4" />
          <span>Распечатать отчет / PDF</span>
        </button>
      </div>

      {/* Main Grid: Overall Score and Summary card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 print:grid-cols-3 print:gap-4">
        {/* Circle Score Card */}
        <div className="glass-card p-8 rounded-2xl flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-8 text-center sm:text-left lg:text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_0%,transparent_70%)]"></div>
          
          {/* Animated Circle */}
          <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              <motion.circle
                cx="72"
                cy="72"
                r={radius}
                className={getScoreRingColor(overallScore)}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-white tracking-tight">{overallScore}</span>
              <span className="text-[10px] text-slate-500 font-mono tracking-widest mt-0.5">ИЗ 100</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-2">Общая оценка сайта</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Средневзвешенный балл, рассчитанный ИИ на основе SEO, юзабилити, офферов и факторов доверия.
            </p>
          </div>
        </div>

        {/* AI Summary Card */}
        <div className="lg:col-span-2 glass-card p-8 rounded-2xl relative overflow-hidden print:col-span-2">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-indigo-400 pointer-events-none">
            <Sparkles className="w-32 h-32" />
          </div>
          <div className="flex items-center gap-2 text-indigo-400 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider font-semibold">Резюме искусственного интеллекта</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Маркетинговое заключение</h3>
          <p className="text-slate-300 text-base leading-relaxed mb-6 italic border-l-2 border-indigo-500/50 pl-4 bg-indigo-500/2">
            «{report.summary}»
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className={`p-4 rounded-xl border text-center ${getScoreColor(seo)}`}>
              <div className="text-xs text-slate-400 mb-1 font-medium">SEO оценка</div>
              <div className="text-2xl font-bold">{seo}</div>
            </div>
            <div className={`p-4 rounded-xl border text-center ${getScoreColor(ux)}`}>
              <div className="text-xs text-slate-400 mb-1 font-medium">UX оценка</div>
              <div className="text-2xl font-bold">{ux}</div>
            </div>
            <div className={`p-4 rounded-xl border text-center ${getScoreColor(marketing)}`}>
              <div className="text-xs text-slate-400 mb-1 font-medium">Маркетинг</div>
              <div className="text-2xl font-bold">{marketing}</div>
            </div>
            <div className={`p-4 rounded-xl border text-center ${getScoreColor(trust)}`}>
              <div className="text-xs text-slate-400 mb-1 font-medium">Доверие</div>
              <div className="text-2xl font-bold">{trust}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-white/5 overflow-x-auto gap-2 mb-8 no-scrollbar print:hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-all relative whitespace-nowrap cursor-pointer border-b-2 -mb-[2px] ${
                isActive 
                  ? 'text-indigo-400 border-indigo-500' 
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeTabUnderline" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Print-only layout (renders everything inline) */}
      <div className="hidden print:block space-y-12">
        <div>
          <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Анализ ниши</h2>
          <NicheSection report={report} />
        </div>
        <div>
          <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Сильные и слабые стороны</h2>
          <PositivesSection report={report} />
        </div>
        <div>
          <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Ошибки SEO и UX</h2>
          <IssuesSection report={report} />
        </div>
        <div className="page-break">
          <h2 className="text-xl font-bold border-b border-slate-700 pb-2 mb-4">Пошаговый план рекомендаций</h2>
          <RecommendationsSection report={report} getPriorityBadge={getPriorityBadge} />
        </div>
      </div>

      {/* Active Tab Content (Screen only) */}
      <div className="print:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'summary' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visual Scores Explanation */}
                <div className="glass-card p-8 rounded-2xl flex flex-col gap-6">
                  <h3 className="text-xl font-bold text-white mb-2">Детализация параметров</h3>
                  
                  {/* SEO bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1.5 font-medium">
                      <span className="text-slate-300">SEO-оптимизация</span>
                      <span className={seo >= 80 ? 'text-emerald-400' : seo >= 60 ? 'text-amber-400' : 'text-rose-400'}>{seo}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${seo >= 80 ? 'bg-emerald-500' : seo >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${seo}%` }}></div>
                    </div>
                  </div>

                  {/* UX bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1.5 font-medium">
                      <span className="text-slate-300">UX/UI дизайн и юзабилити</span>
                      <span className={ux >= 80 ? 'text-emerald-400' : ux >= 60 ? 'text-amber-400' : 'text-rose-400'}>{ux}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${ux >= 80 ? 'bg-emerald-500' : ux >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${ux}%` }}></div>
                    </div>
                  </div>

                  {/* Marketing bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1.5 font-medium">
                      <span className="text-slate-300">Маркетинговые офферы и ценность</span>
                      <span className={marketing >= 80 ? 'text-emerald-400' : marketing >= 60 ? 'text-amber-400' : 'text-rose-400'}>{marketing}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${marketing >= 80 ? 'bg-emerald-500' : marketing >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${marketing}%` }}></div>
                    </div>
                  </div>

                  {/* Trust bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1.5 font-medium">
                      <span className="text-slate-300">Факторы доверия (Social Proof)</span>
                      <span className={trust >= 80 ? 'text-emerald-400' : trust >= 60 ? 'text-amber-400' : 'text-rose-400'}>{trust}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${trust >= 80 ? 'bg-emerald-500' : trust >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${trust}%` }}></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex gap-3 text-xs text-slate-400 leading-relaxed mt-4">
                    <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Для улучшения параметров перейдите во вкладку <strong>«Рекомендации ИИ»</strong>. Выполнение задач высокой приоритетности увеличит общий score на 15-20 баллов.</span>
                  </div>
                </div>

                {/* Key Summary list */}
                <div className="flex flex-col gap-6 justify-between">
                  <div className="glass-card p-8 rounded-2xl flex-1">
                    <h3 className="text-xl font-bold text-white mb-4">Главные точки роста</h3>
                    <ul className="space-y-4">
                      {report.recommendations.filter(r => r.priority === 'high').slice(0, 3).map((rec, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-bold text-xs shrink-0 mt-0.5">!</span>
                          <div>
                            <span className="text-sm font-bold text-slate-200 block">{rec.title}</span>
                            <span className="text-xs text-slate-400 block mt-0.5 leading-relaxed">{rec.description.slice(0, 100)}...</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-card p-6 rounded-2xl bg-indigo-950/10 border-indigo-500/10 flex items-center justify-between gap-6">
                    <div>
                      <h4 className="text-base font-bold text-white">Рекомендации сформированы!</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Всего предложено {report.recommendations.length} улучшений.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('recommendations')}
                      className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer shadow-lg shadow-indigo-600/20"
                    >
                      Посмотреть
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'niche' && <NicheSection report={report} />}

            {activeTab === 'positives' && <PositivesSection report={report} />}

            {activeTab === 'issues' && <IssuesSection report={report} />}

            {activeTab === 'recommendations' && (
              <RecommendationsSection report={report} getPriorityBadge={getPriorityBadge} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* SUB-COMPONENTS FOR CLEAN CODE */

function NicheSection({ report }: { report: AuditReport }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="glass-card p-8 rounded-2xl flex flex-col h-full">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
          <Info className="w-5 h-5" />
        </div>
        <h4 className="text-lg font-bold text-white mb-2">Суть бизнеса</h4>
        <p className="text-slate-350 text-sm leading-relaxed flex-grow">
          {report.niche.description}
        </p>
      </div>

      <div className="glass-card p-8 rounded-2xl flex flex-col h-full">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
          <Target className="w-5 h-5" />
        </div>
        <h4 className="text-lg font-bold text-white mb-2">Целевая аудитория</h4>
        <p className="text-slate-350 text-sm leading-relaxed flex-grow">
          {report.niche.audience}
        </p>
      </div>

      <div className="glass-card p-8 rounded-2xl flex flex-col h-full">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <h4 className="text-lg font-bold text-white mb-2">Конкурентная среда</h4>
        <p className="text-slate-350 text-sm leading-relaxed flex-grow">
          {report.niche.competition}
        </p>
      </div>
    </div>
  );
}

function PositivesSection({ report }: { report: AuditReport }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Strengths */}
      <div className="glass-card p-8 rounded-2xl border-emerald-500/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.015)_0%,transparent_60%)]"></div>
        <div className="flex items-center gap-3 text-emerald-400 mb-6">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">Сильные стороны</h3>
        </div>
        
        {report.strengths.length > 0 ? (
          <ul className="space-y-4">
            {report.strengths.map((str, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="text-emerald-400 font-bold mt-0.5 shrink-0">✓</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-sm italic">Сильных сторон не обнаружено.</p>
        )}
      </div>

      {/* Weaknesses */}
      <div className="glass-card p-8 rounded-2xl border-rose-500/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.015)_0%,transparent_60%)]"></div>
        <div className="flex items-center gap-3 text-rose-400 mb-6">
          <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20">
            <XCircle className="w-5 h-5" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">Слабые стороны</h3>
        </div>
        
        {report.weaknesses.length > 0 ? (
          <ul className="space-y-4">
            {report.weaknesses.map((weak, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="text-rose-400 font-bold mt-0.5 shrink-0">✕</span>
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-sm italic">Слабых сторон не обнаружено.</p>
        )}
      </div>
    </div>
  );
}

function IssuesSection({ report }: { report: AuditReport }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* SEO Issues */}
      <div className="glass-card p-8 rounded-2xl">
        <div className="flex items-center gap-3 text-indigo-400 mb-6">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">SEO Ошибки</h3>
        </div>
        
        {report.seoIssues.length > 0 ? (
          <ul className="space-y-4">
            {report.seoIssues.map((issue, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2"></span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-emerald-400 text-sm italic flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Критических SEO-ошибок не найдено!</span>
          </p>
        )}
      </div>

      {/* UX Issues */}
      <div className="glass-card p-8 rounded-2xl">
        <div className="flex items-center gap-3 text-amber-400 mb-6">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">UX Проблемы</h3>
        </div>
        
        {report.uxIssues.length > 0 ? (
          <ul className="space-y-4">
            {report.uxIssues.map((issue, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2"></span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-emerald-400 text-sm italic flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Юзабилити-проблем не обнаружено!</span>
          </p>
        )}
      </div>
    </div>
  );
}

interface RecommendationsSectionProps {
  report: AuditReport;
  getPriorityBadge: (priority: Recommendation['priority']) => React.JSX.Element;
}

function RecommendationsSection({ report, getPriorityBadge }: RecommendationsSectionProps) {
  // Sort recommendations: high, then medium, then low
  const sortedRecs = [...report.recommendations].sort((a, b) => {
    const priorityWeight = { high: 3, medium: 2, low: 1 };
    return priorityWeight[b.priority] - priorityWeight[a.priority];
  });

  return (
    <div className="glass-card p-8 rounded-2xl">
      <div className="flex items-center gap-3 text-indigo-400 mb-8">
        <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white">Рекомендованный план действий</h3>
          <p className="text-xs text-slate-500 mt-1">Рекомендации отсортированы по важности влияния на продажи и SEO.</p>
        </div>
      </div>
      
      {sortedRecs.length > 0 ? (
        <div className="space-y-6">
          {sortedRecs.map((rec, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-start gap-4"
            >
              <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-3 shrink-0">
                <span className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 text-slate-300 font-bold flex items-center justify-center text-sm font-mono shrink-0">
                  {idx + 1}
                </span>
                {getPriorityBadge(rec.priority)}
              </div>
              
              <div className="flex-grow">
                <h4 className="text-base sm:text-lg font-bold text-white mb-2">{rec.title}</h4>
                <p className="text-slate-350 text-sm leading-relaxed">{rec.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-500 text-sm italic">Рекомендаций не сформировано.</p>
      )}
    </div>
  );
}
