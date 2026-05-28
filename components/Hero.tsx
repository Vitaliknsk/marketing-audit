'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Globe, ArrowRight } from 'lucide-react';

export default function Hero() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError('Пожалуйста, введите URL-адрес сайта.');
      return;
    }

    // Basic domain validation
    const hasDot = trimmedUrl.includes('.');
    const tooShort = trimmedUrl.length < 4;
    if (!hasDot || tooShort) {
      setError('Введите корректный адрес сайта (например, mysite.com или https://mysite.com)');
      return;
    }

    setLoading(true);
    // Navigate to the analysis page with the url encoded
    router.push(`/analyze?url=${encodeURIComponent(trimmedUrl)}`);
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center py-20 px-6 overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 glow-blur-indigo pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 glow-blur-purple pulse-glow" style={{ animationDelay: '-4s' }}></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
          <span>Запуск MVP версии. Бесплатно</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]"
        >
          <span className="bg-gradient-to-b from-white to-slate-200 bg-clip-text text-transparent">
            AI-маркетолог для
          </span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent text-glow">
            анализа вашего сайта
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Получите полный маркетинговый аудит, анализ ниши, технический SEO-разбор и пошаговые рекомендации по росту за пару минут.
        </motion.p>

        {/* Form Input URL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="glass-panel p-2 rounded-2xl flex flex-col sm:flex-row gap-2 shadow-[0_20px_50px_rgba(3,0,20,0.8)] border-white/10">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-slate-950/40 rounded-xl border border-white/5 focus-within:border-indigo-500/50 transition-colors">
              <Globe className="w-5 h-5 text-slate-500 shrink-0" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Введите адрес сайта (например, example.com)"
                className="bg-transparent text-white placeholder-slate-500 text-base outline-none w-full"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] shrink-0"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                  <span>Секунду...</span>
                </>
              ) : (
                <>
                  <span>Проанализировать сайт</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Validation Error */}
          {error && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-sm mt-3 text-left pl-4 font-medium"
            >
              {error}
            </motion.p>
          )}
        </motion.div>

        {/* Supporting text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 text-slate-500 text-xs sm:text-sm flex justify-center gap-8 items-center flex-wrap"
        >
          <span>⚡ Сборка отчета за 2 минуты</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
          <span>🤖 AI анализ УТП и текстов</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
          <span>📊 Наглядная оценка в баллах</span>
        </motion.div>
      </div>
    </section>
  );
}
