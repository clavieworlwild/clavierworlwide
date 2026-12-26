import { SHORTCUT_CHEATSHEET } from '../data/keyboardLayouts';
import { Translations, UiLanguage } from '../data/translations';

interface ShortcutsSectionProps {
  t: Translations;
  lang: UiLanguage;
}

export function ShortcutsSection({ t, lang }: ShortcutsSectionProps) {
  const showArabicShortcuts = lang === 'ar';

  return (
    <div className="mt-14 space-y-14">
      {/* Shortcut reference table (Arabic page only) */}
      {showArabicShortcuts && (
        <section id="shortcuts" className="scroll-mt-20">
          <div className="mb-5">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {t.shortcutsTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.shortcutsSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[460px] text-start text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                  <th className="px-4 py-3 text-start">{t.colLatin}</th>
                  <th className="px-4 py-3 text-start">{t.colArabic}</th>
                  <th className="px-4 py-3 text-start">{t.colShift}</th>
                  <th className="px-4 py-3 text-start">{t.colNote}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {SHORTCUT_CHEATSHEET.map((item, idx) => (
                  <tr
                    key={item.latin}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="font-mono-nums px-4 py-2.5 font-medium text-slate-800 dark:text-slate-200">
                      {item.latin}
                    </td>
                    <td className="px-4 py-2.5 text-lg font-semibold text-teal-800 dark:text-teal-400">
                      {item.arabic}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                      {item.shiftLatin && (
                        <span className="inline-flex items-center gap-2">
                          <span className="font-mono-nums text-xs text-slate-500 dark:text-slate-400">
                            {item.shiftLatin}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            /
                          </span>
                          <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
                            {item.shiftArabic}
                          </span>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">
                      {t.shortcutNotes[idx] ?? item.noteAr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 3-step quick guide */}
      <section
        id="guide"
        className={`scroll-mt-20 ${showArabicShortcuts ? 'border-t border-slate-200 pt-10 dark:border-slate-800' : ''}`}
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {t.guideTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.guideSubtitle}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {t.guideSteps.map((step) => (
            <div key={step.title}>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About & privacy note */}
      <section id="about" className="scroll-mt-20 border-t border-slate-200 pt-10 dark:border-slate-800">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          {t.aboutTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {t.aboutBody}
        </p>
      </section>
    </div>
  );
}
