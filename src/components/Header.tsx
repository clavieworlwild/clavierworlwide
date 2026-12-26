import { Check, Copy } from 'lucide-react';
import { Translations } from '../data/translations';

interface HeaderProps {
  t: Translations;
  copied: boolean;
  hasText: boolean;
  showShortcuts: boolean;
  onCopy: () => void;
}

export function Header({ t, copied, hasText, showShortcuts, onCopy }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#keyboard"
          className="font-latin text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white"
        >
          {t.brand}
        </a>

        {/* Zone 2: Concise single-line text links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          <a
            href="#keyboard"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 hover:underline underline-offset-4 dark:hover:text-teal-400"
          >
            {t.navKeyboard}
          </a>
          {showShortcuts && (
            <a
              href="#shortcuts"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 hover:underline underline-offset-4 dark:hover:text-teal-400"
            >
              {t.navShortcuts}
            </a>
          )}
          <a
            href="#guide"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 hover:underline underline-offset-4 dark:hover:text-teal-400"
          >
            {t.navGuide}
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 hover:underline underline-offset-4 dark:hover:text-teal-400"
          >
            {t.navAbout}
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={onCopy}
          disabled={!hasText}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            copied
              ? 'bg-emerald-700 text-white'
              : hasText
                ? 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500'
                : 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{copied ? t.copiedBtn : t.copyBtn}</span>
        </button>
      </div>
    </header>
  );
}
