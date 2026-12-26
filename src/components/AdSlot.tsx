import { Translations } from '../data/translations';

interface AdSlotProps {
  variant: 'skyscraper' | 'banner';
  positionLabel?: string;
  dimensions: string;
  t: Translations;
}

/**
 * Clean, responsive ad placement frame designed to be replaced directly
 * with Google AdSense (<ins class="adsbygoogle">) or custom banner HTML.
 */
export function AdSlot({ variant, positionLabel, dimensions, t }: AdSlotProps) {
  if (variant === 'banner') {
    return (
      <aside
        aria-label={t.adLabel}
        className="flex min-h-[96px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 px-4 py-3 text-center dark:border-slate-700 dark:bg-slate-900/60"
      >
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {t.adLabel}
          <span className="mx-2 text-slate-400" aria-hidden="true">
            ·
          </span>
          <span className="font-mono-nums font-medium text-slate-500 dark:text-slate-400">{dimensions}</span>
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.adBannerSub}</p>
      </aside>
    );
  }

  return (
    <aside
      aria-label={`${t.adLabel} ${positionLabel ?? ''}`}
      className="flex h-[500px] w-full flex-col items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-center dark:border-slate-700 dark:bg-slate-900/60"
    >
      <div className="w-full border-b border-slate-200 pb-3 dark:border-slate-800">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{t.adLabel}</p>
        {positionLabel && (
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{positionLabel}</p>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 px-1">
        <span className="font-mono-nums text-sm font-medium text-slate-500 dark:text-slate-400">
          {dimensions}
        </span>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {t.adSideSub}
        </p>
      </div>

      <p className="w-full border-t border-slate-200 pt-3 text-[11px] leading-relaxed text-slate-400 dark:border-slate-800 dark:text-slate-500">
        {t.adTipTitle}
      </p>
    </aside>
  );
}
