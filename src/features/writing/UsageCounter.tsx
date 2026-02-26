'use client';

import { useTranslations } from 'next-intl';
import { useUsageStore } from '@/store/usage.store';
import { Zap, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function UsageCounter() {
  const t = useTranslations('writing');
  const { limit, remaining } = useUsageStore();
  
  const percentage = (remaining / limit) * 100;
  const isLow = remaining <= 2;

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl shadow-slate-200 border border-slate-100 lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
          isLow ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"
        )}>
          <Zap className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">Daily Usage</h3>
          <p className="text-xs font-medium text-slate-500">Free Tier Plan</p>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex justify-between text-xs font-bold text-slate-700">
          <span>{remaining} / {limit} generations</span>
          <span>{Math.round(percentage)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={cn(
              "h-full transition-all duration-1000 ease-out",
              isLow ? "bg-red-500" : "bg-indigo-600"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs font-medium text-slate-600">
        <Clock className="h-3.5 w-3.5" />
        <span>Resets at midnight</span>
      </div>

      <button className="mt-2 w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-indigo-100 active:scale-95">
        Upgrade to Pro
      </button>
    </div>
  );
}
