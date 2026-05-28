'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';
import LoadingScreen from '../../components/LoadingScreen';
import ReportView from '../../components/ReportView';
import { AuditReport } from '../../types/analysis';
import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react';
import Footer from '../../components/Footer';

function AnalyzeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const url = searchParams.get('url') || '';
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [report, setReport] = useState<AuditReport | null>(null);

  useEffect(() => {
    if (!url) {
      setError('Не указан URL-адрес сайта для анализа.');
      setLoading(false);
      return;
    }

    const fetchAnalysis = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.post('/api/analyze', { url });
        setReport(response.data);
      } catch (err: any) {
        console.error('Analysis API call failed:', err);
        const serverError = err.response?.data?.error;
        setError(serverError || 'Не удалось проанализировать сайт. Проверьте правильность URL-адреса и доступность сайта.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [url]);

  if (loading) {
    return <LoadingScreen targetUrl={url} />;
  }

  if (error) {
    return (
      <div className="min-h-[85vh] flex flex-col items-center justify-center py-20 px-6 bg-[#030014] text-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.04)_0%,rgba(3,0,20,0)_60%)] pointer-events-none"></div>
        
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border-red-500/10 text-center relative z-10 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <AlertTriangle className="w-8 h-8" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-3">
            Анализ не удался
          </h2>
          
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            {error}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => router.push('/')}
              className="flex-1 py-3 px-5 rounded-xl border border-white/10 hover:border-white/20 text-slate-300 font-semibold transition-colors flex items-center justify-center gap-2 group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>На главную</span>
            </button>
            <button
              onClick={() => router.push(`/analyze?url=${encodeURIComponent(url)}`)}
              className="flex-1 py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Повторить</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return report ? <ReportView report={report} /> : null;
}

export default function AnalyzePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030014] text-slate-100">
      <header className="w-full border-b border-white/5 py-5 px-6 backdrop-blur-md sticky top-0 z-50 bg-[#030014]/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => window.location.href = '/'}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              A
            </div>
            <span className="font-semibold text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              AI-маркетолог
            </span>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Suspense fallback={<LoadingScreen targetUrl="Загрузка..." />}>
          <AnalyzeContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
