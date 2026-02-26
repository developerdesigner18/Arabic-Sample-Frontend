'use client';

import { useEffect } from 'react';
import { useRouter } from '@/i18n/routing';
import { useAuthStore } from '@/store/auth.store';
import WritingForm from '@/features/writing/WritingForm';
import WritingOutput from '@/features/writing/WritingOutput';
import UsageCounter from '@/features/writing/UsageCounter';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/auth/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex flex-col gap-10 lg:flex-row">
      <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
        <header className="space-y-4">
          <div className="flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-indigo-700 w-fit">
            <Sparkles className="h-3 w-3" />
            AI-Powered Assistant
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 lg:text-5xl">
            Arabic Business <br />
            <span className="text-indigo-600">Writing Assistant</span>
          </h1>
          <p className="max-w-xl text-lg font-medium leading-relaxed text-slate-600">
            Generate professional, context-aware Arabic business texts in seconds. 
            Select your task, tone, and let our AI do the heavy lifting.
          </p>
        </header>

        <WritingForm />
        <WritingOutput />
      </div>

      <aside className="w-full space-y-8 lg:w-80 animate-in fade-in slide-in-from-right-4 duration-500">
        <UsageCounter />
        
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 text-white shadow-2xl shadow-indigo-200">
          <h4 className="text-lg font-bold">Try Business Pro</h4>
          <p className="mt-2 text-sm font-medium text-indigo-100">
            Unlimited generations, custom tones, and team collaboration features.
          </p>
          <button className="mt-6 flex w-full items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-white/20">
            Learn More
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}
