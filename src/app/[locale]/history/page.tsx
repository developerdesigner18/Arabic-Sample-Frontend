'use client';

import { useTranslations } from 'next-intl';
import { useWritingStore } from '@/store/writing.store';
import { useAuthStore } from '@/store/auth.store';
import { useRouter } from '@/i18n/routing';
import { useEffect } from 'react';
import { Calendar, Trash2, ChevronRight, MessageSquare, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function HistoryPage() {
  const t = useTranslations('history');
  const commonT = useTranslations('common');
  const { history, clearHistory } = useWritingStore();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/auth/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            {t('title')}
          </h1>
          <p className="text-lg font-medium text-slate-500">
            Review your previous AI-generated business communications.
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-bold text-red-600 transition-all hover:bg-red-100 active:scale-95"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        )}
      </header>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white p-20 text-center shadow-xl shadow-slate-100">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 text-slate-300">
            <MessageSquare className="h-10 w-10" />
          </div>
          <h3 className="mt-6 text-xl font-bold text-slate-900">{t('empty')}</h3>
          <p className="mt-2 text-sm font-medium text-slate-500">
            Your generated texts will appear here for future reference.
          </p>
          <button
            onClick={() => router.push('/')}
            className="mt-8 rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-500 transition-all active:scale-95"
          >
            {commonT('dashboard')}
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {history.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-xl shadow-slate-200 border border-slate-100 transition-all hover:shadow-indigo-100 hover:border-indigo-100"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                    {item.taskType.replace('_', ' ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 uppercase tracking-wider">
                    {item.tone}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(item.timestamp).toLocaleDateString()}
                  <span className="mx-1">•</span>
                  <Clock className="h-3.5 w-3.5" />
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Input</p>
                  <p className="text-sm font-medium text-slate-700 leading-relaxed">{item.input}</p>
                </div>
                <div className="rounded-2xl bg-indigo-900 p-6 shadow-lg shadow-indigo-100">
                  <p className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-3">Result</p>
                  <p 
                    className="text-lg font-medium leading-relaxed text-indigo-50"
                    dir="rtl"
                  >
                    {item.output}
                  </p>
                </div>
              </div>
              
              <div className="absolute top-8 right-8 opacity-0 transition-opacity group-hover:opacity-100 sm:block hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
