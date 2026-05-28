'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Search, Layout, LineChart, Sparkles, AlertOctagon } from 'lucide-react';

const benefits = [
  {
    icon: Target,
    title: 'Анализ ниши',
    desc: 'Определим сферу бизнеса, особенности позиционирования, целевую аудиторию и потенциал рынка.',
  },
  {
    icon: Search,
    title: 'SEO аудит',
    desc: 'Проверим мета-теги, структуру заголовков H1-H3, тексты и изображения на соответствие правилам поиска.',
  },
  {
    icon: Layout,
    title: 'UX/UI аудит',
    desc: 'Оценим визуальную иерархию, удобство навигации, читаемость шрифтов и заметность призывов к действию.',
  },
  {
    icon: LineChart,
    title: 'Анализ конкурентов',
    desc: 'Определим уровень рыночного соперничества и дадим рекомендации по поиску конкурентных преимуществ.',
  },
  {
    icon: Sparkles,
    title: 'AI рекомендации',
    desc: 'Сформируем конкретные, пошаговые идеи для повышения конверсии, отстройки и масштабирования.',
  },
  {
    icon: AlertOctagon,
    title: 'Поиск слабых мест',
    desc: 'Подсветим критические маркетинговые ошибки и технические баги, из-за которых вы теряете клиентов.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 15 }
  },
} as const;

export default function Benefits() {
  return (
    <section className="py-20 relative overflow-hidden px-6" id="benefits">
      <div className="glow-blur-purple top-1/4 right-0"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
              Возможности платформы
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl font-bold bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
              Что анализирует наш AI-маркетолог?
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              Мы собираем ключевые параметры вашей страницы и пропускаем через специализированную нейросеть для получения комплексного отчета по 6 направлениям.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card p-8 rounded-2xl flex flex-col items-start relative group"
              >
                <div className="p-3 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.1)] group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
