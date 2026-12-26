import React, { useState } from 'react';
import { ArrowBigUp, Box, CornerDownLeft, Delete, Lightbulb, Mic, MicOff, X } from 'lucide-react';
import {
  ALPHABETICAL_ROWS,
  AZERTY_ROWS,
  EXTRA_DARJIA_KEYS,
  KeyDef,
  KeyboardLayoutMode,
  NATIVE_KEYBOARDS,
  NUMBERS_EASTERN,
  NUMBERS_LATIN,
  NUMBERS_WESTERN,
  QWERTY_ROWS,
  TASHKEEL_KEYS,
} from '../data/keyboardLayouts';
import { LANGUAGE_META, Translations, UiLanguage } from '../data/translations';

type LedMode = 'rainbow' | 'wave' | 'ocean' | 'fire' | 'off';

interface VirtualKeyboardProps {
  keyboardLang: UiLanguage;
  layout: KeyboardLayoutMode;
  shiftActive: boolean;
  showTashkeel: boolean;
  showDarija: boolean;
  useEasternNumbers: boolean;
  activePhysicalKey: string | null;
  micListening: boolean;
  t: Translations;
  onInsert: (char: string) => void;
  onBackspace: () => void;
  onEnter: () => void;
  onToggleShift: () => void;
  onToggleMic: () => void;
}

const BED_GRADIENTS: Record<LedMode, string> = {
  rainbow:
    'linear-gradient(90deg, #ff2a2a 0%, #ff7b00 18%, #ffd500 34%, #22e55c 52%, #00e5ff 70%, #3b82f6 85%, #a855f7 100%)',
  wave:
    'linear-gradient(110deg, #ff2a2a 0%, #ff7b00 18%, #ffd500 34%, #22e55c 50%, #00e5ff 68%, #3b82f6 84%, #a855f7 100%)',
  ocean:
    'linear-gradient(90deg, #0ea5e9 0%, #06b6d4 28%, #2dd4bf 55%, #3b82f6 82%, #6366f1 100%)',
  fire:
    'linear-gradient(90deg, #dc2626 0%, #ef4444 25%, #f97316 55%, #f59e0b 80%, #fde047 100%)',
  off: 'linear-gradient(90deg, #0b0d11 0%, #0b0d11 100%)',
};

const LED_PALETTES: Record<Exclude<LedMode, 'off'>, string[]> = {
  rainbow: [
    '#ff4545',
    '#ff6b2b',
    '#ff991a',
    '#ffd133',
    '#c8f033',
    '#52ee6b',
    '#22e5a8',
    '#1ad9f5',
    '#3b9eff',
    '#6c7bff',
    '#a864ff',
  ],
  wave: [
    '#ff4545',
    '#ff6b2b',
    '#ff991a',
    '#ffd133',
    '#c8f033',
    '#52ee6b',
    '#22e5a8',
    '#1ad9f5',
    '#3b9eff',
    '#6c7bff',
    '#a864ff',
  ],
  ocean: [
    '#38bdf8',
    '#22d3ee',
    '#2dd4bf',
    '#34d399',
    '#2dd4bf',
    '#06b6d4',
    '#0ea5e9',
    '#38bdf8',
    '#60a5fa',
    '#818cf8',
    '#a78bfa',
  ],
  fire: [
    '#ff3b3b',
    '#ff5232',
    '#ff6b24',
    '#ff881a',
    '#ffa51a',
    '#ffc124',
    '#ffd633',
    '#ffad1f',
    '#ff7f1a',
    '#ff5524',
    '#ff3838',
  ],
};

function getKeyLedColor(index: number, total: number, mode: LedMode): string | undefined {
  if (mode === 'off') return undefined;
  const palette = LED_PALETTES[mode];
  const ratio = total <= 1 ? 0 : index / (total - 1);
  const pIndex = Math.round(ratio * (palette.length - 1));
  return palette[pIndex];
}

function getKeyLegendColor(ledColor: string | undefined): string {
  if (!ledColor) return '#e2e8f0';
  return `color-mix(in srgb, ${ledColor} 78%, #ffffff)`;
}

function ledVars(ledColor: string | undefined): React.CSSProperties {
  if (!ledColor) return {};
  return {
    '--key-led': ledColor,
    '--key-legend': getKeyLegendColor(ledColor),
  } as React.CSSProperties;
}

const LED_MODES: Array<{ id: LedMode; label: string; dotColor: string }> = [
  { id: 'rainbow', label: 'RGB', dotColor: 'linear-gradient(90deg,#ff3b3b,#ffd500,#22e55c,#00e5ff,#a855f7)' },
  { id: 'wave', label: 'Wave', dotColor: 'linear-gradient(90deg,#00e5ff,#a855f7,#ff3b3b)' },
  { id: 'ocean', label: 'Ice', dotColor: 'linear-gradient(90deg,#06b6d4,#6366f1)' },
  { id: 'fire', label: 'Fire', dotColor: 'linear-gradient(90deg,#ef4444,#facc15)' },
  { id: 'off', label: 'Off', dotColor: '#475569' },
];

export function VirtualKeyboard({
  keyboardLang,
  layout,
  shiftActive,
  showTashkeel,
  showDarija,
  useEasternNumbers,
  activePhysicalKey,
  micListening,
  t,
  onInsert,
  onBackspace,
  onEnter,
  onToggleShift,
  onToggleMic,
}: VirtualKeyboardProps) {
  const [tilted3D, setTilted3D] = useState(true);
  const [ledMode, setLedMode] = useState<LedMode>('rainbow');
  // Always shows on fresh page load/refresh; hides for the rest of the session after any key click
  const [showMicPopup, setShowMicPopup] = useState(true);

  const dismissMicPopup = () => {
    if (showMicPopup) setShowMicPopup(false);
  };

  const handleKeyInsert = (char: string) => {
    dismissMicPopup();
    onInsert(char);
  };

  const handleKeyBackspace = () => {
    dismissMicPopup();
    onBackspace();
  };

  const handleKeyEnter = () => {
    dismissMicPopup();
    onEnter();
  };

  const handleKeyShift = () => {
    dismissMicPopup();
    onToggleShift();
  };

  const handleKeyMic = () => {
    dismissMicPopup();
    onToggleMic();
  };

  const isArabicKeyboard = keyboardLang === 'ar';
  const nativeConfig = isArabicKeyboard ? null : NATIVE_KEYBOARDS[keyboardLang];

  const rows: KeyDef[][] = nativeConfig
    ? nativeConfig.rows
    : layout === 'azerty'
      ? AZERTY_ROWS
      : layout === 'qwerty'
        ? QWERTY_ROWS
        : ALPHABETICAL_ROWS;

  const numberRow = nativeConfig
    ? NUMBERS_LATIN
    : useEasternNumbers
      ? NUMBERS_EASTERN
      : NUMBERS_WESTERN;
  const bezelBadge = nativeConfig
    ? nativeConfig.badge
    : layout === 'azerty'
      ? 'AZERTY · AR'
      : layout === 'qwerty'
        ? 'QWERTY · AR'
        : 'ABC · AR';
  const isLedOn = ledMode !== 'off';
  const isAnimated = ledMode === 'wave';

  const getChar = (key: KeyDef) => (shiftActive && key.shiftAr ? key.shiftAr : key.ar);
  const getHint = (key: KeyDef) => (shiftActive && key.shiftHint ? key.shiftHint : key.hint);

  const isPhysicallyPressed = (key: KeyDef) =>
    Boolean(
      activePhysicalKey &&
        key.codeKey &&
        activePhysicalKey.toLowerCase() === key.codeKey.toLowerCase(),
    );

  const chassisVars = {
    '--kb-bed-gradient': BED_GRADIENTS[ledMode],
    '--kb-led-opacity': isLedOn ? '0.94' : '0',
    '--space-led-color':
      ledMode === 'fire'
        ? '#fde047'
        : ledMode === 'ocean'
          ? '#a5f3fc'
          : ledMode === 'off'
            ? '#334155'
            : '#f1f5f9',
  } as React.CSSProperties;

  const keepFocus = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  return (
    <div className="kb-3d-stage pb-3">
      {/* Subtle tiny USB cable stub */}
      <div aria-hidden="true" className="hidden flex-col items-center sm:flex">
        <div className="kb-usb-cable" />
        <div className="kb-usb-strain" />
      </div>

      <div
        dir="ltr"
        role="group"
        aria-label={`${LANGUAGE_META[keyboardLang].nativeName} 3D RGB LED Mechanical Keyboard`}
        style={chassisVars}
        className={`kb-3d-chassis kb-rgb-frame-glow mx-auto max-w-[780px] select-none px-2 pt-1.5 pb-2 sm:px-3 sm:pt-2 sm:pb-2.5 ${
          tilted3D ? 'kb-3d-chassis-tilted' : ''
        } ${isLedOn ? '' : 'kb-led-off'} ${isAnimated ? 'kb-rgb-animated' : ''}`}
      >
        {/* Slim bezel strip with LED mode selector & 3D tilt toggle */}
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <span className="kb-screw" aria-hidden="true" />
            <span className="font-latin text-[10px] font-semibold tracking-wider text-slate-400">
              {bezelBadge}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Lightbulb
              className={`h-3 w-3 shrink-0 ${isLedOn ? 'text-amber-300' : 'text-slate-500'}`}
              aria-hidden="true"
            />
            <div
              role="group"
              aria-label="LED Mode"
              className="flex items-center gap-0.5 rounded-md border border-slate-700/80 bg-slate-950/90 p-0.5"
            >
              {LED_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onMouseDown={keepFocus}
                  onClick={() => setLedMode(m.id)}
                  aria-pressed={ledMode === m.id}
                  className={`font-latin inline-flex h-5 items-center gap-1 rounded px-1.5 text-[10px] font-semibold whitespace-nowrap transition-colors ${
                    ledMode === m.id
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: m.dotColor }}
                  />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onMouseDown={keepFocus}
              onClick={() => setTilted3D((prev) => !prev)}
              aria-pressed={tilted3D}
              className={`font-latin inline-flex h-5 items-center gap-1 rounded border px-1.5 text-[10px] font-semibold whitespace-nowrap transition-colors ${
                tilted3D
                  ? 'border-teal-500/50 bg-slate-800 text-teal-300'
                  : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Box className="h-2.5 w-2.5" aria-hidden="true" />
              <span>3D</span>
            </button>
            <span className="kb-screw hidden sm:inline-block" aria-hidden="true" />
          </div>
        </div>

        {/* Recessed key well with glowing RGB diffuser plate */}
        <div className="kb-3d-well">
          <div
            aria-hidden="true"
            className={`kb-rgb-led-bed ${isAnimated ? 'kb-rgb-led-bed-animated' : ''}`}
          />

          <div className="relative z-10">
            {/* Native accented/special characters row when a non-Arabic language keyboard is active */}
            {nativeConfig?.specialKeys && nativeConfig.specialKeys.length > 0 && (
              <div className="mb-1.5 flex flex-wrap gap-1 sm:flex-nowrap">
                {nativeConfig.specialKeys.map((k, idx) => {
                  const led = getKeyLedColor(idx, nativeConfig.specialKeys!.length, ledMode);
                  const ch = getChar(k);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onMouseDown={keepFocus}
                      onClick={() => handleKeyInsert(ch)}
                      title={ch}
                      style={ledVars(led)}
                      className="kb-3d-key-mini font-latin flex h-8 min-w-[26px] flex-1 flex-col items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-7"
                    >
                      <span className="text-sm leading-none font-semibold">{ch}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Optional Tashkeel / Harakat row (Arabic keyboard only) */}
            {isArabicKeyboard && showTashkeel && (
              <div className="mb-1.5 grid grid-cols-6 gap-x-1 gap-y-1.5 sm:grid-cols-12">
                {TASHKEEL_KEYS.map((k, idx) => {
                  const led = getKeyLedColor(idx, TASHKEEL_KEYS.length, ledMode);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onMouseDown={keepFocus}
                      onClick={() => handleKeyInsert(k.ar)}
                      title={k.label}
                      style={ledVars(led)}
                      className="kb-3d-key-mini flex h-8 flex-col items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-7"
                    >
                      <span className="text-base leading-none font-semibold">
                        {k.ar.startsWith('\u064b') ||
                        k.ar.startsWith('\u064c') ||
                        k.ar.startsWith('\u064d') ||
                        k.ar.startsWith('\u064e') ||
                        k.ar.startsWith('\u064f') ||
                        k.ar.startsWith('\u0650') ||
                        k.ar.startsWith('\u0651') ||
                        k.ar.startsWith('\u0652')
                          ? `ـ${k.ar}`
                          : k.ar}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Optional Extra Letters & Punctuation row (Arabic keyboard only) */}
            {isArabicKeyboard && showDarija && (
              <div className="mb-1.5 grid grid-cols-6 gap-x-1 gap-y-1.5 sm:grid-cols-12">
                {EXTRA_DARJIA_KEYS.map((k, idx) => {
                  const led = getKeyLedColor(idx, EXTRA_DARJIA_KEYS.length, ledMode);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onMouseDown={keepFocus}
                      onClick={() => handleKeyInsert(k.ar)}
                      title={k.label}
                      style={ledVars(led)}
                      className="kb-3d-key-mini flex h-8 flex-col items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-7"
                    >
                      <span className="text-base leading-none font-semibold">{k.ar}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Compact Numbers row */}
            <div className="mb-1.5 grid grid-cols-11 gap-1 sm:mb-2 sm:gap-1.5">
              {numberRow.map((k, idx) => {
                const pressed = isPhysicallyPressed(k);
                const char = getChar(k);
                const led = getKeyLedColor(idx, numberRow.length, ledMode);
                return (
                  <button
                    key={k.id}
                    type="button"
                    onMouseDown={keepFocus}
                    onClick={() => handleKeyInsert(char)}
                    style={ledVars(led)}
                    className={`kb-3d-key relative flex h-8 flex-col items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-9 ${
                      pressed ? 'kb-3d-key-pressed' : ''
                    }`}
                  >
                    <span className="font-mono-nums text-sm leading-none font-semibold">
                      {char}
                    </span>
                    {k.hint && (
                      <span className="hidden text-[8px] leading-none opacity-80 sm:block">
                        {k.hint}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Compact sculpted 3D RGB letter rows */}
            <div className="space-y-1.5 sm:space-y-2">
              {rows.map((row, rowIndex) => (
                <div
                  key={`${layout}-${rowIndex}`}
                  className={`flex gap-1 sm:gap-1.5 ${
                    rowIndex === 1 ? 'sm:px-3' : rowIndex === 2 ? 'sm:px-6' : ''
                  }`}
                >
                  {row.map((k, idx) => {
                    const char = getChar(k);
                    const hint = getHint(k);
                    const pressed = isPhysicallyPressed(k);
                    const altChar = shiftActive ? k.ar : k.shiftAr;
                    const led = getKeyLedColor(idx, row.length, ledMode);
                    return (
                      <button
                        key={k.id}
                        type="button"
                        onMouseDown={keepFocus}
                        onClick={() => handleKeyInsert(char)}
                        style={ledVars(led)}
                        className={`kb-3d-key relative flex h-9 min-w-0 flex-1 flex-col items-center justify-center rounded-[7px] focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-10 ${
                          pressed ? 'kb-3d-key-pressed' : ''
                        }`}
                      >
                        {hint && (
                          <span className="font-latin absolute top-0.5 left-1 hidden text-[9px] leading-none font-semibold opacity-75 sm:block">
                            {hint}
                          </span>
                        )}
                        {altChar && altChar !== char && isArabicKeyboard && (
                          <span className="absolute top-0.5 right-1 hidden text-[9px] leading-none font-medium opacity-70 sm:block">
                            {altChar}
                          </span>
                        )}
                        <span
                          className={`leading-none font-bold ${
                            isArabicKeyboard
                              ? 'text-base sm:text-lg'
                              : 'font-latin text-sm sm:text-base'
                          }`}
                        >
                          {char}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Compact Bottom 3D RGB control row */}
            <div className="mt-2 flex gap-1 sm:gap-1.5">
              <button
                type="button"
                onMouseDown={keepFocus}
                onClick={handleKeyShift}
                aria-pressed={shiftActive}
                style={ledVars(getKeyLedColor(0, 10, ledMode))}
                className={`kb-3d-key kb-3d-key-mod inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-[7px] px-2.5 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-10 sm:px-4 ${
                  shiftActive ? 'kb-3d-key-active' : ''
                }`}
              >
                <ArrowBigUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-latin">{t.shiftKey}</span>
              </button>

              {/* Dedicated 3D RGB LED Mic Keycap inside the keyboard with page-load popup above it */}
              <div className="relative flex shrink-0 items-center">
                {showMicPopup && !micListening && (
                  <div
                    role="tooltip"
                    className="absolute bottom-full left-0 z-50 mb-3 w-56 rounded-xl border border-teal-400/50 bg-slate-900 p-2.5 text-start text-white shadow-2xl shadow-black/60 sm:left-1/2 sm:w-64 sm:-translate-x-1/2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white">
                          <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-snug text-white">{t.micTipTitle}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-300">{t.micTipSub}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onMouseDown={keepFocus}
                        onClick={dismissMicPopup}
                        aria-label="Close"
                        className="shrink-0 rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 border-r border-b border-teal-400/50 bg-slate-900 sm:left-1/2 sm:-translate-x-1/2"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onMouseDown={keepFocus}
                  onClick={handleKeyMic}
                  aria-pressed={micListening}
                  aria-label={micListening ? t.micStop : t.micStart}
                  title={t.micTipTitle}
                  style={ledVars(getKeyLedColor(2, 10, ledMode))}
                  className={`kb-3d-key kb-3d-key-mod inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-[7px] px-2.5 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-10 sm:px-3.5 ${
                    micListening ? 'kb-3d-key-mic-live' : ''
                  }`}
                >
                  {micListening ? (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
                      <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">{t.micStop}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Mic</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onMouseDown={keepFocus}
                onClick={() => handleKeyInsert(' ')}
                aria-label={t.spaceKey}
                style={ledVars(getKeyLedColor(5, 10, ledMode))}
                className="kb-3d-key inline-flex h-9 min-w-0 flex-1 flex-col items-center justify-center rounded-[7px] px-4 focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-10"
              >
                <span className="kb-space-led-bar" aria-hidden="true" />
              </button>

              <button
                type="button"
                onMouseDown={keepFocus}
                onClick={handleKeyEnter}
                style={ledVars(getKeyLedColor(8, 10, ledMode))}
                className="kb-3d-key kb-3d-key-mod inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-[7px] px-2.5 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-400 sm:h-10 sm:px-4"
              >
                <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t.enterKey}</span>
              </button>

              <button
                type="button"
                onMouseDown={keepFocus}
                onClick={handleKeyBackspace}
                aria-label={t.backspaceKey}
                style={ledVars(getKeyLedColor(10, 11, ledMode))}
                className="kb-3d-key kb-3d-key-mod kb-3d-key-danger inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-[7px] px-2.5 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rose-400 sm:h-10 sm:px-4"
              >
                <Delete className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t.backspaceKey}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
