'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Link, Cpu, FileText } from 'lucide-react';

const steps = [
  {
    icon: Link,
    title: '1. Укажите адрес сайта',
    desc: 'Просто введите URL-адрес вашей главной страницы в поле ввода вверху страницы.',
  },
  {
    icon: Cpu,
    title: '2. Запустите AI-анализ',
    desc: 'Наш парсер скачает разметку, а нейросеть проанализирует УТП, тексты, SEO и UX.',
  },
  {
    icon: FileText,
    title: '3. Получите готовый отчет',
    desc: 'Откройте подробный интерактивный отчет с оценками, ошибками и пошаговым планом роста.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 relative px-6 border-t border-white/5 bg-slate-950/20" id="how-it-works">
      <div className="glow-blur-indigo bottom-0 left-10"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
              Простой процесс
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl font-bold bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
              Как это работает?
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              Всего три шага отделяют вас от детального маркетингового аудита сайта. Никаких сложных настроек и долгого ожидания.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line for large screens */}
          <div className="hidden md:block absolute top-[52px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-indigo-500/5 via-indigo-500/20 to-indigo-500/5 z-0"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col items-center text-center relative z-10"
              >
                <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-indigo-400 mb-6 group transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
