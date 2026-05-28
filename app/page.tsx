import React from 'react';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative bg-[#030014] text-slate-100 overflow-x-hidden">
      {/* Structural background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(30,27,75,0.4)_0%,rgba(3,0,20,0)_50%)] pointer-events-none z-0"></div>
      
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none opacity-50 z-0"></div>
      
      <main className="flex-grow flex flex-col relative z-10">
        {/* Navigation header (Minimalist) */}
        <header className="w-full border-b border-white/5 py-5 px-6 backdrop-blur-md sticky top-0 z-50 bg-[#030014]/50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                A
              </div>
              <span className="font-semibold text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                AI-маркетолог
              </span>
            </div>
            
            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-400">
              <a href="#benefits" className="hover:text-indigo-400 transition-colors">Преимущества</a>
              <a href="#how-it-works" className="hover:text-indigo-400 transition-colors">Как это работает</a>
            </nav>

            <div>
              <a 
                href="#benefits" 
                className="hidden sm:inline-flex text-xs font-semibold px-4 py-2 rounded-lg border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 text-slate-200 transition-all cursor-pointer"
              >
                Подробнее
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <Hero />

        {/* Benefits Section */}
        <Benefits />

        {/* How It Works Section */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
