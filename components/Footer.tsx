import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-slate-950/40 py-8 backdrop-blur-md mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            A
          </div>
          <span className="font-semibold text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            AI-маркетолог
          </span>
        </div>
        
        <p className="text-slate-500 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} AI-маркетолог. Все права защищены. Создано для мгновенного анализа сайтов.
        </p>

        <div className="flex gap-6 text-sm text-slate-400">
          <a href="#" className="hover:text-indigo-400 transition-colors">Политика конфиденциальности</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Условия использования</a>
        </div>
      </div>
    </footer>
  );
}
