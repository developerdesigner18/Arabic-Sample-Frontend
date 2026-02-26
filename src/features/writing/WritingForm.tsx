'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useWritingStore } from '@/store/writing.store';
import { useUsageStore } from '@/store/usage.store';
import { useAuthStore } from '@/store/auth.store';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function WritingForm() {
  const t = useTranslations('writing');
  const { tasks, tones, selectedTask, selectedTone, setTask, setTone, generate, isGenerating } = useWritingStore();
  const { remaining, decrement, checkReset } = useUsageStore();
  const { user } = useAuthStore();
  
  const [input, setInput] = useState('');
  const [signatureEnabled, setSignatureEnabled] = useState(true);

  useEffect(() => {
    checkReset();
  }, [checkReset]);

  const handleGenerate = async () => {
    if (!input.trim() || remaining <= 0 || isGenerating) return;
    
    await generate(input, signatureEnabled);
    decrement();
  };

  const isLimitReached = remaining <= 0;

  return (
    <div className="space-y-6 rounded-2xl bg-white p-6 shadow-xl shadow-slate-200 border border-slate-100">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Task Selection */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">{t('taskLabel')}</label>
          <div className="grid grid-cols-1 gap-2">
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => setTask(task.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-3 text-sm font-medium transition-all",
                  selectedTask === task.id
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <span>{task.id.replace('_', ' ').toUpperCase()}</span>
                {selectedTask === task.id && <CheckCircle2 className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>

        {/* Tone Selection */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">{t('toneLabel')}</label>
          <div className="grid grid-cols-1 gap-2">
            {tones.map((tone) => (
              <button
                key={tone.id}
                onClick={() => setTone(tone.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-3 text-sm font-medium transition-all",
                  selectedTone === tone.id
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <span>{tone.id.replace('_', ' ').toUpperCase()}</span>
                {selectedTone === tone.id && <CheckCircle2 className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">{t('inputLabel')}</label>
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('inputPlaceholder')}
            className="h-40 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
          />
          <div className="absolute bottom-3 right-3 text-xs font-medium text-slate-400">
            {input.length} characters
          </div>
        </div>
      </div>

      {/* Signature & Submit */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              checked={signatureEnabled}
              onChange={(e) => setSignatureEnabled(e.target.checked)}
              className="sr-only"
            />
            <div className={cn(
              "h-6 w-11 rounded-full transition-colors",
              signatureEnabled ? "bg-indigo-600" : "bg-slate-300"
            )} />
            <div className={cn(
              "absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform",
              signatureEnabled ? "translate-x-5" : "translate-x-0"
            )} />
          </div>
          <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
            {t('signatureLabel')}
          </span>
        </label>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || isLimitReached || !input.trim()}
          className={cn(
            "flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-500 hover:shadow-indigo-300 active:scale-95 disabled:bg-slate-300 disabled:shadow-none disabled:scale-100",
            isLimitReached && "bg-red-500 hover:bg-red-500"
          )}
        >
          {isGenerating ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Send className="h-4 w-4" />
              {t('generate')}
            </>
          )}
        </button>
      </div>

      {isLimitReached && (
        <div className="rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-600 border border-red-100">
          Daily limit reached. Please try again tomorrow.
        </div>
      )}
    </div>
  );
}
