'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useWritingStore } from '@/store/writing.store';
import { Copy, Check, Share2, Download } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function WritingOutput() {
  const t = useTranslations('writing');
  const { generatedText, isGenerating } = useWritingStore();
  const [copied, setCopied] = useState(false);

  if (!generatedText && !isGenerating) return null;

  const handleCopy = () => {
    if (!generatedText) return;
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 rounded-2xl bg-slate-900 p-8 shadow-2xl shadow-indigo-200 border border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">
          {t('outputLabel')}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-all hover:bg-slate-700 hover:text-white active:scale-90"
            title={t('copy')}
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-all hover:bg-slate-700 hover:text-white">
            <Share2 className="h-4 w-4" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-all hover:bg-slate-700 hover:text-white">
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative min-h-[200px] py-4">
        {isGenerating ? (
          <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-4 text-slate-500">
            <div className="flex gap-1.5">
              <div className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-indigo-500" />
            </div>
            <p className="text-xs font-medium animate-pulse">Assistant is thinking...</p>
          </div>
        ) : (
          <div 
            className="whitespace-pre-wrap text-lg leading-relaxed text-slate-200 font-medium"
            dir="rtl"
          >
            {generatedText}
          </div>
        )}
      </div>
    </div>
  );
}
