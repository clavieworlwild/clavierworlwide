import { Mic, MicOff } from 'lucide-react';
import { LANGUAGE_META, SUPPORTED_LANGUAGES, Translations, UiLanguage } from '../data/translations';
import { SpeechLang } from '../hooks/useVoiceDictation';

interface VoiceMicControlProps {
  t: Translations;
  uiLang: UiLanguage;
  listening: boolean;
  speechLang: SpeechLang;
  onToggle: () => void;
  onLangChange: (lang: SpeechLang) => void;
}

export function VoiceMicControl({
  t,
  uiLang,
  listening,
  speechLang,
  onToggle,
  onLangChange,
}: VoiceMicControlProps) {
  const speechLangs = SUPPORTED_LANGUAGES.filter((code) => uiLang === 'ar' || code !== 'ar').map(
    (code) => ({
      value: LANGUAGE_META[code].speechCode,
      label: LANGUAGE_META[code].speechLabel,
    }),
  );

  return (
    <div className="inline-flex items-center gap-1">
      {/* Main visible Mic button in editor bar */}
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={onToggle}
        aria-pressed={listening}
        title={t.micTipTitle}
        className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          listening
            ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30 hover:bg-rose-700 focus-visible:outline-rose-600'
            : 'border border-teal-700/40 bg-teal-50 text-teal-800 hover:bg-teal-100 focus-visible:outline-teal-700 dark:border-teal-500/50 dark:bg-teal-950/70 dark:text-teal-200 dark:hover:bg-teal-900/70'
        }`}
      >
        {listening ? (
          <>
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
            <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.micStop}</span>
          </>
        ) : (
          <>
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.micStart}</span>
          </>
        )}
      </button>

      {/* Compact voice language selector */}
      <select
        value={speechLang}
        onChange={(e) => onLangChange(e.target.value as SpeechLang)}
        aria-label={t.micLangLabel}
        title={t.micLangLabel}
        className="h-8 rounded-lg border border-teal-200/80 bg-teal-50/75 px-2 text-[11px] font-medium text-teal-900 focus:border-teal-600 focus:outline-none dark:border-teal-800/60 dark:bg-teal-950/45 dark:text-teal-200"
      >
        {speechLangs.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
