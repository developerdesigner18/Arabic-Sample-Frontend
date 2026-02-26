'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useAuthStore } from '@/store/auth.store';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { LogOut, LayoutDashboard, History, User } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function Navbar() {
  const t = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const { isAuthenticated, logout, user } = useAuthStore();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <span className="text-xl font-bold">AI</span>
            </div>
            <span className="hidden text-xl font-extrabold tracking-tight text-slate-900 sm:block">
              {t('title')}
            </span>
          </Link>

          {isAuthenticated && (
            <div className="hidden gap-1 md:flex">
              <Link
                href="/"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive('/') 
                    ? "bg-slate-100 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                {t('dashboard')}
              </Link>
              <Link
                href="/history"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive('/history') 
                    ? "bg-slate-100 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <History className="h-4 w-4" />
                {t('history')}
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          
          {isAuthenticated ? (
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
              <div className="hidden items-center gap-2 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  <User className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-slate-700 max-w-[100px] truncate">
                  {user?.name}
                </span>
              </div>
              <button
                onClick={() => logout()}
                className="flex items-center gap-2 rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                title={t('logout')}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                {t('login')}
              </Link>
              <Link
                href="/auth/register"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 shadow-indigo-200"
              >
                {t('register')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
