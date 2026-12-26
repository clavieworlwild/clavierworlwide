import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Globe,
  Keyboard,
  Languages,
  Moon,
  RotateCcw,
  Sun,
  Trash2,
} from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { Header } from './components/Header';
import { ShortcutsSection } from './components/ShortcutsSection';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { VoiceMicControl } from './components/VoiceMicControl';
import { KeyboardLayoutMode, PHYSICAL_KEY_MAP } from './data/keyboardLayouts';
import {
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  UiLanguage,
} from './data/translations';
import { useVoiceDictation } from './hooks/useVoiceDictation';
import { applySeoForLanguage, getLanguageFromPath } from './utils/seo';

type FontScale = 'sm' | 'md' | 'lg';

const STORAGE_KEYS = {
  text: 'clavier-arabe-draft',
  lang: 'clavier-arabe-lang',
  layout: 'clavier-arabe-layout',
  dark: 'clavier-arabe-dark',
};

function readStorage(key: string, fallback: string): string {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<UiLanguage>(() => {
    const fromPath = getLanguageFromPath(window.location.pathname);
    if (fromPath) return fromPath;
    const saved = readStorage(STORAGE_KEYS.lang, 'ar');
    return (SUPPORTED_LANGUAGES as string[]).includes(saved) ? (saved as UiLanguage) : 'ar';
  });
  const [keyboardLang, setKeyboardLang] = useState<UiLanguage>(lang);
  const [layout, setLayout] = useState<KeyboardLayoutMode>(() => {
    const saved = readStorage(STORAGE_KEYS.layout, 'azerty');
    return saved === 'qwerty' || saved === 'alphabetical' ? saved : 'azerty';
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => readStorage(STORAGE_KEYS.dark, 'false') === 'true');

  const [text, setText] = useState<string>(() => readStorage(STORAGE_KEYS.text, ''));
  const [undoText, setUndoText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [shiftActive, setShiftActive] = useState(false);
  const [physicalMapEnabled, setPhysicalMapEnabled] = useState(true);
  const [showTashkeel, setShowTashkeel] = useState(false);
  const [showDarija, setShowDarija] = useState(false);
  const [useEasternNumbers, setUseEasternNumbers] = useState(false);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [activePhysicalKey, setActivePhysicalKey] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const pressTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[lang];

  const isArabicKeyboard = keyboardLang === 'ar';

  const navigateToLanguage = useCallback((nextLang: UiLanguage) => {
    setLang(nextLang);
    setKeyboardLang(nextLang);
    const targetPath = `/${nextLang}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ lang: nextLang }, '', targetPath);
    }
  }, []);

  // Support browser back/forward navigation between language URLs
  useEffect(() => {
    const handlePopState = () => {
      const fromPath = getLanguageFromPath(window.location.pathname);
      if (fromPath) {
        setLang(fromPath);
        setKeyboardLang(fromPath);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync HTML lang, dir, title, canonical, hreflang, OpenGraph, and JSON-LD
  useEffect(() => {
    applySeoForLanguage(lang);
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(STORAGE_KEYS.dark, String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.layout, layout);
    } catch {
      // ignore storage errors
    }
  }, [layout]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.text, text);
    } catch {
      // ignore storage errors
    }
  }, [text]);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    };
  }, []);

  const flashPhysicalKey = useCallback((key: string) => {
    setActivePhysicalKey(key);
    if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => {
      setActivePhysicalKey(null);
    }, 150);
  }, []);

  const insertAtCursor = useCallback((value: string) => {
    const el = textareaRef.current;
    if (!el) {
      setText((prev) => prev + value);
      return;
    }
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    setText((prev) => {
      const next = prev.slice(0, start) + value + prev.slice(end);
      return next;
    });
    setUndoText(null);
    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      const nextPos = start + value.length;
      el.setSelectionRange(nextPos, nextPos);
    });
  }, []);

  const handleBackspace = useCallback(() => {
    const el = textareaRef.current;
    if (!el) {
      setText((prev) => prev.slice(0, -1));
      return;
    }
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    if (start === 0 && end === 0) return;

    setText((prev) => {
      if (start !== end) {
        return prev.slice(0, start) + prev.slice(end);
      }
      return prev.slice(0, start - 1) + prev.slice(end);
    });

    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      const nextPos = start !== end ? start : Math.max(0, start - 1);
      el.setSelectionRange(nextPos, nextPos);
    });
  }, []);

  const handleTextareaKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Shift') {
        setShiftActive(true);
        return;
      }

      if (e.key.length !== 1) return;

      // In non-Arabic keyboard mode, keep native typing and only highlight the pressed key
      if (!isArabicKeyboard) {
        flashPhysicalKey(e.key);
        return;
      }

      if (!physicalMapEnabled) return;

      // Map single printable Latin characters present in our Arabic dictionary
      const mapped = PHYSICAL_KEY_MAP[e.key];
      if (mapped) {
        e.preventDefault();
        flashPhysicalKey(e.key);
        insertAtCursor(mapped);
      } else if (e.key >= '0' && e.key <= '9') {
        flashPhysicalKey(e.key);
        if (useEasternNumbers) {
          e.preventDefault();
          const eastern = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'][Number(e.key)];
          insertAtCursor(eastern);
        }
      }
    },
    [isArabicKeyboard, physicalMapEnabled, useEasternNumbers, flashPhysicalKey, insertAtCursor],
  );

  const handleTextareaKeyUp = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Shift') {
      setShiftActive(false);
    }
  }, []);

  const handleCopy = useCallback(async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = textareaRef.current;
      if (el) {
        el.select();
        document.execCommand('copy');
      }
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }, [text]);

  const handleClear = useCallback(() => {
    if (!text) return;
    setUndoText(text);
    setText('');
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = window.setTimeout(() => setUndoText(null), 6000);
    textareaRef.current?.focus({ preventScroll: true });
  }, [text]);

  const handleUndo = useCallback(() => {
    if (undoText === null) return;
    setText(undoText);
    setUndoText(null);
    textareaRef.current?.focus({ preventScroll: true });
  }, [undoText]);

  const handleDownload = useCallback(() => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clavier-arabe-text.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [text]);

  const handleVoiceFinalTranscript = useCallback((chunk: string) => {
    setText((prev) => {
      if (!prev) return chunk;
      const needsSpace = !/\s$/.test(prev);
      return needsSpace ? `${prev} ${chunk}` : `${prev}${chunk}`;
    });
    setUndoText(null);
  }, []);

  const voice = useVoiceDictation({
    t,
    initialLang: LANGUAGE_META[lang].speechCode,
    onFinalTranscript: handleVoiceFinalTranscript,
  });

  // Automatically sync voice dictation language whenever the active keyboard language changes
  const prevKeyboardLangRef = useRef<UiLanguage>(keyboardLang);
  useEffect(() => {
    if (prevKeyboardLangRef.current !== keyboardLang) {
      prevKeyboardLangRef.current = keyboardLang;
      voice.setSpeechLang(LANGUAGE_META[keyboardLang].speechCode);
    }
  }, [keyboardLang, voice.setSpeechLang]);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    return { words, chars };
  }, [text]);

  const encodedQuery = encodeURIComponent(text.trim());
  const fontSizeClass =
    fontScale === 'sm' ? 'text-lg sm:text-xl' : fontScale === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';

  const getLangOptionLabel = (code: UiLanguage) =>
    code === 'ar' && lang !== 'ar' ? 'Arabic' : LANGUAGE_META[code].nativeName;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        t={t}
        copied={copied}
        hasText={text.length > 0}
        showShortcuts={isArabicKeyboard}
        onCopy={handleCopy}
      />

      {/* Main 3-column layout: Left Ad Rail | Center Keyboard Workspace | Right Ad Rail */}
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-5 px-3 py-3 sm:px-6 lg:grid-cols-[164px_minmax(0,1fr)_164px] lg:px-8 xl:grid-cols-[180px_minmax(0,1fr)_180px]">
        {/* Left Sticky Skyscraper Ad Slot (Desktop only) */}
        <div className="hidden lg:block">
          <div className="sticky top-16">
            <AdSlot
              variant="skyscraper"
              positionLabel={t.adSideRight}
              dimensions="160×600"
              t={t}
            />
          </div>
        </div>

        {/* Center Main Workspace */}
        <main id="keyboard" className="mx-auto w-full min-w-0 max-w-[780px] scroll-mt-16">
          {/* Ultra-compact single-row Intro + Utilities */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
            <h1 className="min-w-0 truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
              {t.heroTitle}
            </h1>

            {/* Utility 10-language selector / theme switch */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="relative inline-flex items-center">
                <Globe
                  className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
                  aria-hidden="true"
                />
                <select
                  value={lang}
                  onChange={(e) => navigateToLanguage(e.target.value as UiLanguage)}
                  aria-label={t.languagesLabel}
                  className="h-9 rounded-lg border border-slate-200 bg-white ps-8 pe-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:border-teal-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {SUPPORTED_LANGUAGES.map((code) => (
                    <option key={code} value={code}>
                      {getLangOptionLabel(code)}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? t.lightModeLabel : t.darkModeLabel}
                title={darkMode ? t.lightModeLabel : t.darkModeLabel}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium whitespace-nowrap text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {darkMode ? <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span>{darkMode ? t.lightModeLabel : t.darkModeLabel}</span>
              </button>
            </div>
          </div>

          {/* Keyboard Controls Toolbar (Arabic keyboard modes only; non-Arabic pages stay pure & clean) */}
          {isArabicKeyboard && (
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label={t.layoutLabel}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800/80"
              >
                {(
                  [
                    { id: 'azerty', label: t.layoutAzerty },
                    { id: 'qwerty', label: t.layoutQwerty },
                    { id: 'alphabetical', label: t.layoutAlpha },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLayout(item.id)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                      layout === item.id
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPhysicalMapEnabled((prev) => !prev)}
                  aria-pressed={physicalMapEnabled}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    physicalMapEnabled
                      ? 'border-teal-700/40 bg-teal-50 text-teal-800 dark:border-teal-500/50 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{physicalMapEnabled ? t.physicalMapOn : t.physicalMapOff}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTashkeel((prev) => !prev)}
                  aria-pressed={showTashkeel}
                  className={`h-8 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    showTashkeel
                      ? 'border-teal-700/40 bg-teal-50 text-teal-800 dark:border-teal-500/50 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.tashkeelToggle}
                </button>

                <button
                  type="button"
                  onClick={() => setShowDarija((prev) => !prev)}
                  aria-pressed={showDarija}
                  className={`h-8 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    showDarija
                      ? 'border-teal-700/40 bg-teal-50 text-teal-800 dark:border-teal-500/50 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.darijaToggle}
                </button>

                <button
                  type="button"
                  onClick={() => setUseEasternNumbers((prev) => !prev)}
                  aria-pressed={useEasternNumbers}
                  className={`h-8 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    useEasternNumbers
                      ? 'border-teal-700/40 bg-teal-50 text-teal-800 dark:border-teal-500/50 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.easternNumsToggle}
                </button>
              </div>
            </div>
          )}

          {/* Editor Box (placed right next to the 3D keyboard) */}
          <div className="relative mb-2 overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <textarea
              ref={textareaRef}
              dir={LANGUAGE_META[keyboardLang].dir}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              onKeyUp={handleTextareaKeyUp}
              onBlur={() => setShiftActive(false)}
              placeholder={t.placeholder}
              rows={3}
              className={`block h-[88px] min-h-[76px] max-h-[160px] w-full resize-y rounded-t-xl bg-transparent px-4 py-2.5 leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none sm:h-[96px] ${fontSizeClass} dark:text-slate-50 dark:placeholder:text-slate-500`}
            />

            {/* Live interim speech line or friendly mic error */}
            {(voice.listening || voice.error) && (
              <div
                className={`border-t px-4 py-1.5 text-xs ${
                  voice.error
                    ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300'
                    : 'border-teal-200 bg-teal-50/70 text-teal-900 dark:border-teal-900/50 dark:bg-teal-950/40 dark:text-teal-200'
                }`}
              >
                {voice.error ? (
                  <span>{voice.error}</span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <span className="font-semibold">{t.micListening}</span>
                    {voice.interim && <span className="opacity-85">{voice.interim}</span>}
                  </span>
                )}
              </div>
            )}

            {/* Action & Stats Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-xl border-t border-slate-100 bg-slate-50/80 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex flex-wrap items-center gap-1.5">
                <VoiceMicControl
                  t={t}
                  uiLang={lang}
                  listening={voice.listening}
                  speechLang={voice.speechLang}
                  onToggle={voice.toggle}
                  onLangChange={voice.setSpeechLang}
                />

                <span className="mx-0.5 hidden h-4 w-px bg-slate-200 sm:inline-block dark:bg-slate-700" aria-hidden="true" />

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!text}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-teal-700 ${
                    copied
                      ? 'border-emerald-700 bg-emerald-600 text-white shadow-xs'
                      : text
                        ? 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800 dark:border-teal-500 dark:bg-teal-600 dark:hover:bg-teal-500'
                        : 'cursor-not-allowed border-emerald-200/70 bg-emerald-50/70 text-emerald-700/60 dark:border-emerald-900/50 dark:bg-emerald-950/35 dark:text-emerald-300/50'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!text}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-sky-200/85 bg-sky-50/85 px-2.5 text-xs font-medium whitespace-nowrap text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-55 dark:border-sky-800/60 dark:bg-sky-950/45 dark:text-sky-200 dark:hover:bg-sky-900/60"
                >
                  <Download className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.downloadBtn}</span>
                </button>

                {undoText !== null ? (
                  <button
                    type="button"
                    onClick={handleUndo}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-300/85 bg-amber-50/90 px-2.5 text-xs font-semibold whitespace-nowrap text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-700/70 dark:bg-amber-950/55 dark:text-amber-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.undoBtn}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={!text}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-rose-200/85 bg-rose-50/85 px-2.5 text-xs font-medium whitespace-nowrap text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100/90 disabled:cursor-not-allowed disabled:opacity-55 dark:border-rose-900/60 dark:bg-rose-950/45 dark:text-rose-200 dark:hover:bg-rose-900/60"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-rose-600 dark:text-rose-300" aria-hidden="true" />
                    <span>{t.clearBtn}</span>
                  </button>
                )}

                <span className="mx-0.5 hidden h-4 w-px bg-slate-200 sm:inline-block dark:bg-slate-700" aria-hidden="true" />

                <a
                  href={`https://www.google.com/search?q=${encodedQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-search-google inline-flex h-8 items-center gap-1.5 rounded-lg border border-blue-200/90 bg-blue-50/85 px-2.5 text-xs font-semibold whitespace-nowrap text-blue-800 hover:border-blue-300 hover:bg-blue-100/90 dark:border-blue-800/65 dark:bg-blue-950/45 dark:text-blue-200 dark:hover:bg-blue-900/60 ${
                    encodedQuery ? 'btn-search-ready' : ''
                  }`}
                >
                  <svg
                    className="btn-search-icon h-3.5 w-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.6H1.28a12 12 0 0 0 0 10.8l4-3.11z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.11C6.23 6.87 8.88 4.76 12 4.76z"
                    />
                  </svg>
                  <span>{t.searchGoogle}</span>
                </a>

                <a
                  href={`https://www.youtube.com/results?search_query=${encodedQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-search-youtube inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200/90 bg-red-50/85 px-2.5 text-xs font-semibold whitespace-nowrap text-red-700 hover:border-red-300 hover:bg-red-100/90 dark:border-red-900/65 dark:bg-red-950/45 dark:text-red-200 dark:hover:bg-red-900/60 ${
                    encodedQuery ? 'btn-search-ready' : ''
                  }`}
                >
                  <svg
                    className="btn-search-icon h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#FF0000"
                      d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8z"
                    />
                    <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
                  </svg>
                  <span className="font-latin">{t.searchYouTube}</span>
                </a>

                <a
                  href={`https://translate.google.com/?sl=${lang}&tl=${lang === 'en' ? 'fr' : 'en'}&text=${encodedQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden h-8 items-center gap-1.5 rounded-lg border border-violet-200/85 bg-violet-50/85 px-2.5 text-xs font-medium whitespace-nowrap text-violet-800 transition-colors hover:bg-violet-100 sm:inline-flex dark:border-violet-800/60 dark:bg-violet-950/45 dark:text-violet-200 dark:hover:bg-violet-900/60"
                >
                  <Languages className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                  <span>{t.translateBtn}</span>
                </a>
              </div>

              {/* Clean unboxed metadata stats + font size selector */}
              <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1" role="group" aria-label={t.fontSizeLabel}>
                  {(['sm', 'md', 'lg'] as FontScale[]).map((s, idx) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFontScale(s)}
                      className={`h-6 w-6 rounded-md font-semibold transition-colors ${
                        fontScale === s
                          ? 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      } ${idx === 0 ? 'text-[11px]' : idx === 1 ? 'text-xs' : 'text-sm'}`}
                    >
                      {isArabicKeyboard ? 'ع' : 'A'}
                    </button>
                  ))}
                </div>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">
                  <strong className="font-mono-nums font-medium text-slate-700 dark:text-slate-300">
                    {stats.words}
                  </strong>{' '}
                  {t.wordsLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">
                  <strong className="font-mono-nums font-medium text-slate-700 dark:text-slate-300">
                    {stats.chars}
                  </strong>{' '}
                  {t.charsLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Virtual Keyboard */}
          <VirtualKeyboard
            keyboardLang={keyboardLang}
            layout={layout}
            shiftActive={shiftActive}
            showTashkeel={showTashkeel}
            showDarija={showDarija}
            useEasternNumbers={useEasternNumbers}
            activePhysicalKey={activePhysicalKey}
            micListening={voice.listening}
            t={t}
            onInsert={insertAtCursor}
            onBackspace={handleBackspace}
            onEnter={() => insertAtCursor('\n')}
            onToggleShift={() => setShiftActive((prev) => !prev)}
            onToggleMic={voice.toggle}
          />

          {/* Horizontal Responsive Ad Banner below the keyboard */}
          <div className="mt-6">
            <AdSlot variant="banner" dimensions="728×90 / 320×100" t={t} />
          </div>

          {/* Below-the-fold Shortcuts (Arabic only), Guide & Privacy Sections */}
          <ShortcutsSection t={t} lang={lang} />

          {/* Clean Footer with crawlable 10-language page links for SEO */}
          <footer className="mt-12 border-t border-slate-200 pt-6 pb-8 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <nav aria-label={t.languagesLabel} className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{t.languagesLabel}:</span>
              {SUPPORTED_LANGUAGES.map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                  )}
                  <a
                    href={`/${code}`}
                    hrefLang={LANGUAGE_META[code].hreflang}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToLanguage(code);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`whitespace-nowrap transition-colors hover:text-teal-700 hover:underline underline-offset-4 dark:hover:text-teal-400 ${
                      lang === code ? 'font-semibold text-teal-800 dark:text-teal-300' : ''
                    }`}
                  >
                    {getLangOptionLabel(code)}
                  </a>
                </React.Fragment>
              ))}
            </nav>

            <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/80">
              <p>{t.footerCopyright}</p>
              <p>{t.privacyNote}</p>
            </div>
          </footer>
        </main>

        {/* Right Sticky Skyscraper Ad Slot (Desktop only) */}
        <div className="hidden lg:block">
          <div className="sticky top-16">
            <AdSlot
              variant="skyscraper"
              positionLabel={t.adSideLeft}
              dimensions="160×600"
              t={t}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
