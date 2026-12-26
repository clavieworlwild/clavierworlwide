export type KeyboardLayoutMode = 'azerty' | 'qwerty' | 'alphabetical';

export interface KeyDef {
  id: string;
  ar: string;
  shiftAr?: string;
  hint?: string;
  shiftHint?: string;
  /** Physical event.key lowercase match for visual press highlight */
  codeKey?: string;
  wide?: boolean;
  label?: string;
}

export const TASHKEEL_KEYS: KeyDef[] = [
  { id: 'fatha', ar: '\u064e', label: 'فَتْحَة', hint: 'َ' },
  { id: 'fathatan', ar: '\u064b', label: 'تَنْوِين', hint: 'ً' },
  { id: 'damma', ar: '\u064f', label: 'ضَمَّة', hint: 'ُ' },
  { id: 'dammatan', ar: '\u064c', label: 'تَنْوِين', hint: 'ٌ' },
  { id: 'kasra', ar: '\u0650', label: 'كَسْرَة', hint: 'ِ' },
  { id: 'kasratan', ar: '\u064d', label: 'تَنْوِين', hint: 'ٍ' },
  { id: 'sukun', ar: '\u0652', label: 'سُكُون', hint: 'ْ' },
  { id: 'shadda', ar: '\u0651', label: 'شَدَّة', hint: 'ّ' },
  { id: 'tatweel', ar: '\u0640', label: 'تَطْوِيل', hint: 'ـ' },
  { id: 'hamza-above', ar: 'أ', label: 'أ', hint: 'A' },
  { id: 'hamza-below', ar: 'إ', label: 'إ', hint: 'I' },
  { id: 'madda', ar: 'آ', label: 'آ', hint: 'aa' },
];

export const EXTRA_DARJIA_KEYS: KeyDef[] = [
  { id: 'ex-ga', ar: 'گ', label: 'گ (g)' },
  { id: 'ex-va', ar: 'ڤ', label: 'ڤ (v)' },
  { id: 'ex-pa', ar: 'پ', label: 'پ (p)' },
  { id: 'ex-ch', ar: 'چ', label: 'چ' },
  { id: 'ex-hamza-w', ar: 'ؤ', label: 'ؤ' },
  { id: 'ex-hamza-y', ar: 'ئ', label: 'ئ' },
  { id: 'ex-hamza', ar: 'ء', label: 'ء' },
  { id: 'ex-lam-alif', ar: 'لا', label: 'لا' },
  { id: 'ex-alif-maq', ar: 'ى', label: 'ى' },
  { id: 'ex-ta-mar', ar: 'ة', label: 'ة' },
  { id: 'ex-guillemet-r', ar: '»', label: '»' },
  { id: 'ex-guillemet-l', ar: '«', label: '«' },
];

export const NUMBERS_WESTERN: KeyDef[] = [
  { id: 'n1', ar: '1', shiftAr: '!', codeKey: '1' },
  { id: 'n2', ar: '2', shiftAr: '@', codeKey: '2' },
  { id: 'n3', ar: '3', shiftAr: 'ع', hint: 'ع', codeKey: '3' },
  { id: 'n4', ar: '4', shiftAr: '?', codeKey: '4' },
  { id: 'n5', ar: '5', shiftAr: 'خ', hint: 'خ', codeKey: '5' },
  { id: 'n6', ar: '6', shiftAr: '(', codeKey: '6' },
  { id: 'n7', ar: '7', shiftAr: 'ح', hint: 'ح', codeKey: '7' },
  { id: 'n8', ar: '8', shiftAr: ')', codeKey: '8' },
  { id: 'n9', ar: '9', shiftAr: 'ق', hint: 'ق', codeKey: '9' },
  { id: 'n0', ar: '0', shiftAr: 'ـ', codeKey: '0' },
  { id: 'n-dash', ar: '-', shiftAr: '_', codeKey: '-' },
];

export const NUMBERS_EASTERN: KeyDef[] = [
  { id: 'ne1', ar: '١', shiftAr: '!', hint: '1', codeKey: '1' },
  { id: 'ne2', ar: '٢', shiftAr: '@', hint: '2', codeKey: '2' },
  { id: 'ne3', ar: '٣', shiftAr: 'ع', hint: '3', codeKey: '3' },
  { id: 'ne4', ar: '٤', shiftAr: '?', hint: '4', codeKey: '4' },
  { id: 'ne5', ar: '٥', shiftAr: 'خ', hint: '5', codeKey: '5' },
  { id: 'ne6', ar: '٦', shiftAr: '(', hint: '6', codeKey: '6' },
  { id: 'ne7', ar: '٧', shiftAr: 'ح', hint: '7', codeKey: '7' },
  { id: 'ne8', ar: '٨', shiftAr: ')', hint: '8', codeKey: '8' },
  { id: 'ne9', ar: '٩', shiftAr: 'ق', hint: '9', codeKey: '9' },
  { id: 'ne0', ar: '٠', shiftAr: 'ـ', hint: '0', codeKey: '0' },
  { id: 'ne-dash', ar: '-', shiftAr: '_', codeKey: '-' },
];

export const NUMBERS_LATIN: KeyDef[] = [
  { id: 'nl1', ar: '1', shiftAr: '!', codeKey: '1' },
  { id: 'nl2', ar: '2', shiftAr: '@', codeKey: '2' },
  { id: 'nl3', ar: '3', shiftAr: '#', codeKey: '3' },
  { id: 'nl4', ar: '4', shiftAr: '$', codeKey: '4' },
  { id: 'nl5', ar: '5', shiftAr: '%', codeKey: '5' },
  { id: 'nl6', ar: '6', shiftAr: '^', codeKey: '6' },
  { id: 'nl7', ar: '7', shiftAr: '&', codeKey: '7' },
  { id: 'nl8', ar: '8', shiftAr: '*', codeKey: '8' },
  { id: 'nl9', ar: '9', shiftAr: '(', codeKey: '9' },
  { id: 'nl0', ar: '0', shiftAr: ')', codeKey: '0' },
  { id: 'nl-dash', ar: '-', shiftAr: '_', codeKey: '-' },
];

export interface NativeKeyboardConfig {
  badge: string;
  rows: KeyDef[][];
  specialKeys?: KeyDef[];
}

function makeKeyRow(prefix: string, keys: string[], locale?: string): KeyDef[] {
  return keys.map((ch, idx) => ({
    id: `${prefix}-${idx}-${ch}`,
    ar: ch,
    shiftAr: locale ? ch.toLocaleUpperCase(locale) : ch.toUpperCase(),
    codeKey: ch,
  }));
}

function makeSpecialKeys(prefix: string, chars: string[], locale?: string): KeyDef[] {
  return chars.map((ch, idx) => {
    const upper = locale ? ch.toLocaleUpperCase(locale) : ch.toUpperCase();
    return {
      id: `${prefix}-sp-${idx}-${ch}`,
      ar: ch,
      shiftAr: upper !== ch ? upper : ch,
      label: ch,
    };
  });
}

export const NATIVE_KEYBOARDS: Record<
  'en' | 'fr' | 'es' | 'de' | 'it' | 'pt' | 'tr' | 'nl' | 'ru',
  NativeKeyboardConfig
> = {
  fr: {
    badge: 'AZERTY · FR',
    specialKeys: makeSpecialKeys('fr', ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ']),
    rows: [
      makeKeyRow('fr-1', ['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('fr-2', ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm']),
      [
        ...makeKeyRow('fr-3', ['w', 'x', 'c', 'v', 'b', 'n']),
        { id: 'fr-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'fr-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'fr-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
        { id: 'fr-apos', ar: "'", shiftAr: '"', codeKey: "'" },
      ],
    ],
  },
  en: {
    badge: 'QWERTY · EN',
    rows: [
      makeKeyRow('en-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('en-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']),
      [
        ...makeKeyRow('en-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'en-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'en-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'en-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
      ],
    ],
  },
  es: {
    badge: 'QWERTY · ES',
    specialKeys: makeSpecialKeys('es', ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡', '«', '»', '€']),
    rows: [
      makeKeyRow('es-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('es-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ']),
      [
        ...makeKeyRow('es-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'es-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'es-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'es-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
      ],
    ],
  },
  de: {
    badge: 'QWERTZ · DE',
    specialKeys: makeSpecialKeys('de', ['ä', 'ö', 'ü', 'ß', '€', '„', '“', '«', '»']),
    rows: [
      makeKeyRow('de-1', ['q', 'w', 'e', 'r', 't', 'z', 'u', 'i', 'o', 'p', 'ü']),
      makeKeyRow('de-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ö', 'ä']),
      [
        ...makeKeyRow('de-3', ['y', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'de-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'de-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'de-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
      ],
    ],
  },
  it: {
    badge: 'QWERTY · IT',
    specialKeys: makeSpecialKeys('it', ['à', 'è', 'é', 'ì', 'ò', 'ù', '«', '»', '€']),
    rows: [
      makeKeyRow('it-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('it-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ò']),
      [
        ...makeKeyRow('it-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'it-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'it-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'it-apos', ar: "'", shiftAr: '?', codeKey: "'" },
      ],
    ],
  },
  pt: {
    badge: 'QWERTY · PT',
    specialKeys: makeSpecialKeys('pt', ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ç']),
    rows: [
      makeKeyRow('pt-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('pt-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ç']),
      [
        ...makeKeyRow('pt-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'pt-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'pt-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'pt-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
      ],
    ],
  },
  tr: {
    badge: 'QWERTY · TR',
    specialKeys: makeSpecialKeys('tr', ['ç', 'ğ', 'ı', 'i', 'ö', 'ş', 'ü', 'â', '€'], 'tr'),
    rows: [
      makeKeyRow('tr-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'ı', 'o', 'p', 'ğ', 'ü'], 'tr'),
      makeKeyRow('tr-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ş', 'i'], 'tr'),
      [
        ...makeKeyRow('tr-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'ö', 'ç'], 'tr'),
        { id: 'tr-dot', ar: '.', shiftAr: ':', codeKey: '.' },
      ],
    ],
  },
  nl: {
    badge: 'QWERTY · NL',
    specialKeys: makeSpecialKeys('nl', ['é', 'è', 'ë', 'ê', 'ï', 'î', 'ö', 'ô', 'ü', 'ù', '€']),
    rows: [
      makeKeyRow('nl-1', ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']),
      makeKeyRow('nl-2', ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']),
      [
        ...makeKeyRow('nl-3', ['z', 'x', 'c', 'v', 'b', 'n', 'm']),
        { id: 'nl-comma', ar: ',', shiftAr: ';', codeKey: ',' },
        { id: 'nl-dot', ar: '.', shiftAr: ':', codeKey: '.' },
        { id: 'nl-qmark', ar: '?', shiftAr: '!', codeKey: '?' },
      ],
    ],
  },
  ru: {
    badge: 'ЙЦУКЕН · RU',
    specialKeys: makeSpecialKeys('ru', ['ё', '№', '«', '»', '—', '€', '₽', ',', '.', '!', '?']),
    rows: [
      makeKeyRow('ru-1', ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х']),
      makeKeyRow('ru-2', ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э']),
      makeKeyRow('ru-3', ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю', 'ъ']),
    ],
  },
};

/** AZERTY Moroccan/French phonetic Arabic rows */
export const AZERTY_ROWS: KeyDef[][] = [
  [
    { id: 'az-a', ar: 'ا', shiftAr: 'أ', hint: 'a', shiftHint: 'A', codeKey: 'a' },
    { id: 'az-z', ar: 'ز', shiftAr: 'ذ', hint: 'z', shiftHint: 'Z', codeKey: 'z' },
    { id: 'az-e', ar: 'ع', shiftAr: 'ء', hint: 'e', shiftHint: 'E', codeKey: 'e' },
    { id: 'az-r', ar: 'ر', shiftAr: 'غ', hint: 'r', shiftHint: 'R', codeKey: 'r' },
    { id: 'az-t', ar: 'ت', shiftAr: 'ط', hint: 't', shiftHint: 'T', codeKey: 't' },
    { id: 'az-y', ar: 'ي', shiftAr: 'ى', hint: 'y', shiftHint: 'Y', codeKey: 'y' },
    { id: 'az-u', ar: 'و', shiftAr: 'ؤ', hint: 'u', shiftHint: 'U', codeKey: 'u' },
    { id: 'az-i', ar: 'إ', shiftAr: 'ئ', hint: 'i', shiftHint: 'I', codeKey: 'i' },
    { id: 'az-o', ar: 'ة', shiftAr: 'ؤ', hint: 'o', shiftHint: 'O', codeKey: 'o' },
    { id: 'az-p', ar: 'پ', shiftAr: 'ث', hint: 'p', shiftHint: 'P', codeKey: 'p' },
  ],
  [
    { id: 'az-q', ar: 'ق', shiftAr: 'ث', hint: 'q', shiftHint: 'Q', codeKey: 'q' },
    { id: 'az-s', ar: 'س', shiftAr: 'ص', hint: 's', shiftHint: 'S', codeKey: 's' },
    { id: 'az-d', ar: 'د', shiftAr: 'ض', hint: 'd', shiftHint: 'D', codeKey: 'd' },
    { id: 'az-f', ar: 'ف', shiftAr: 'ڤ', hint: 'f', shiftHint: 'F', codeKey: 'f' },
    { id: 'az-g', ar: 'غ', shiftAr: 'گ', hint: 'g', shiftHint: 'G', codeKey: 'g' },
    { id: 'az-h', ar: 'ه', shiftAr: 'ح', hint: 'h', shiftHint: 'H', codeKey: 'h' },
    { id: 'az-j', ar: 'ج', shiftAr: 'خ', hint: 'j', shiftHint: 'J', codeKey: 'j' },
    { id: 'az-k', ar: 'ك', shiftAr: 'خ', hint: 'k', shiftHint: 'K', codeKey: 'k' },
    { id: 'az-l', ar: 'ل', shiftAr: 'لا', hint: 'l', shiftHint: 'L', codeKey: 'l' },
    { id: 'az-m', ar: 'م', shiftAr: '،', hint: 'm', shiftHint: 'M', codeKey: 'm' },
  ],
  [
    { id: 'az-w', ar: 'و', shiftAr: 'ؤ', hint: 'w', shiftHint: 'W', codeKey: 'w' },
    { id: 'az-x', ar: 'خ', shiftAr: 'ظ', hint: 'x', shiftHint: 'X', codeKey: 'x' },
    { id: 'az-c', ar: 'ش', shiftAr: 'ث', hint: 'c', shiftHint: 'C', codeKey: 'c' },
    { id: 'az-v', ar: 'ڤ', shiftAr: 'ذ', hint: 'v', shiftHint: 'V', codeKey: 'v' },
    { id: 'az-b', ar: 'ب', shiftAr: 'ة', hint: 'b', shiftHint: 'B', codeKey: 'b' },
    { id: 'az-n', ar: 'ن', shiftAr: 'آ', hint: 'n', shiftHint: 'N', codeKey: 'n' },
    { id: 'az-comma', ar: '،', shiftAr: '؛', hint: ',', codeKey: ',' },
    { id: 'az-qmark', ar: '؟', shiftAr: '!', hint: '?', codeKey: '?' },
    { id: 'az-dot', ar: '.', shiftAr: ':', hint: '.', codeKey: '.' },
  ],
];

/** QWERTY phonetic Arabic rows */
export const QWERTY_ROWS: KeyDef[][] = [
  [
    { id: 'qw-q', ar: 'ق', shiftAr: 'ث', hint: 'q', shiftHint: 'Q', codeKey: 'q' },
    { id: 'qw-w', ar: 'و', shiftAr: 'ؤ', hint: 'w', shiftHint: 'W', codeKey: 'w' },
    { id: 'qw-e', ar: 'ع', shiftAr: 'ء', hint: 'e', shiftHint: 'E', codeKey: 'e' },
    { id: 'qw-r', ar: 'ر', shiftAr: 'غ', hint: 'r', shiftHint: 'R', codeKey: 'r' },
    { id: 'qw-t', ar: 'ت', shiftAr: 'ط', hint: 't', shiftHint: 'T', codeKey: 't' },
    { id: 'qw-y', ar: 'ي', shiftAr: 'ى', hint: 'y', shiftHint: 'Y', codeKey: 'y' },
    { id: 'qw-u', ar: 'و', shiftAr: 'ؤ', hint: 'u', shiftHint: 'U', codeKey: 'u' },
    { id: 'qw-i', ar: 'إ', shiftAr: 'ئ', hint: 'i', shiftHint: 'I', codeKey: 'i' },
    { id: 'qw-o', ar: 'ة', shiftAr: 'ؤ', hint: 'o', shiftHint: 'O', codeKey: 'o' },
    { id: 'qw-p', ar: 'پ', shiftAr: 'ث', hint: 'p', shiftHint: 'P', codeKey: 'p' },
  ],
  [
    { id: 'qw-a', ar: 'ا', shiftAr: 'أ', hint: 'a', shiftHint: 'A', codeKey: 'a' },
    { id: 'qw-s', ar: 'س', shiftAr: 'ص', hint: 's', shiftHint: 'S', codeKey: 's' },
    { id: 'qw-d', ar: 'د', shiftAr: 'ض', hint: 'd', shiftHint: 'D', codeKey: 'd' },
    { id: 'qw-f', ar: 'ف', shiftAr: 'ڤ', hint: 'f', shiftHint: 'F', codeKey: 'f' },
    { id: 'qw-g', ar: 'غ', shiftAr: 'گ', hint: 'g', shiftHint: 'G', codeKey: 'g' },
    { id: 'qw-h', ar: 'ه', shiftAr: 'ح', hint: 'h', shiftHint: 'H', codeKey: 'h' },
    { id: 'qw-j', ar: 'ج', shiftAr: 'خ', hint: 'j', shiftHint: 'J', codeKey: 'j' },
    { id: 'qw-k', ar: 'ك', shiftAr: 'خ', hint: 'k', shiftHint: 'K', codeKey: 'k' },
    { id: 'qw-l', ar: 'ل', shiftAr: 'لا', hint: 'l', shiftHint: 'L', codeKey: 'l' },
  ],
  [
    { id: 'qw-z', ar: 'ز', shiftAr: 'ذ', hint: 'z', shiftHint: 'Z', codeKey: 'z' },
    { id: 'qw-x', ar: 'خ', shiftAr: 'ظ', hint: 'x', shiftHint: 'X', codeKey: 'x' },
    { id: 'qw-c', ar: 'ش', shiftAr: 'ث', hint: 'c', shiftHint: 'C', codeKey: 'c' },
    { id: 'qw-v', ar: 'ڤ', shiftAr: 'ذ', hint: 'v', shiftHint: 'V', codeKey: 'v' },
    { id: 'qw-b', ar: 'ب', shiftAr: 'ة', hint: 'b', shiftHint: 'B', codeKey: 'b' },
    { id: 'qw-n', ar: 'ن', shiftAr: 'آ', hint: 'n', shiftHint: 'N', codeKey: 'n' },
    { id: 'qw-m', ar: 'م', shiftAr: '،', hint: 'm', shiftHint: 'M', codeKey: 'm' },
    { id: 'qw-comma', ar: '،', shiftAr: '؛', hint: ',', codeKey: ',' },
    { id: 'qw-qmark', ar: '؟', shiftAr: '!', hint: '?', codeKey: '?' },
    { id: 'qw-dot', ar: '.', shiftAr: ':', hint: '.', codeKey: '.' },
  ],
];

/** Alphabetical Arabic order for beginners & fast visual scanning */
export const ALPHABETICAL_ROWS: KeyDef[][] = [
  [
    { id: 'ab-1', ar: 'أ', shiftAr: 'آ' },
    { id: 'ab-2', ar: 'ا', shiftAr: 'إ' },
    { id: 'ab-3', ar: 'ب' },
    { id: 'ab-4', ar: 'ت', shiftAr: 'ة' },
    { id: 'ab-5', ar: 'ث' },
    { id: 'ab-6', ar: 'ج' },
    { id: 'ab-7', ar: 'ح' },
    { id: 'ab-8', ar: 'خ' },
    { id: 'ab-9', ar: 'د' },
    { id: 'ab-10', ar: 'ذ' },
  ],
  [
    { id: 'ab-11', ar: 'ر' },
    { id: 'ab-12', ar: 'ز' },
    { id: 'ab-13', ar: 'س' },
    { id: 'ab-14', ar: 'ش' },
    { id: 'ab-15', ar: 'ص' },
    { id: 'ab-16', ar: 'ض' },
    { id: 'ab-17', ar: 'ط' },
    { id: 'ab-18', ar: 'ظ' },
    { id: 'ab-19', ar: 'ع' },
    { id: 'ab-20', ar: 'غ' },
  ],
  [
    { id: 'ab-21', ar: 'ف' },
    { id: 'ab-22', ar: 'ق' },
    { id: 'ab-23', ar: 'ك' },
    { id: 'ab-24', ar: 'ل', shiftAr: 'لا' },
    { id: 'ab-25', ar: 'م' },
    { id: 'ab-26', ar: 'ن' },
    { id: 'ab-27', ar: 'ه', shiftAr: 'ة' },
    { id: 'ab-28', ar: 'و', shiftAr: 'ؤ' },
    { id: 'ab-29', ar: 'ي', shiftAr: 'ى' },
    { id: 'ab-30', ar: '؟', shiftAr: '،' },
  ],
];

/** Direct physical Latin key -> Arabic character conversion map (when enabled) */
export const PHYSICAL_KEY_MAP: Record<string, string> = {
  a: 'ا',
  A: 'أ',
  b: 'ب',
  B: 'ة',
  c: 'ش',
  C: 'ث',
  d: 'د',
  D: 'ض',
  e: 'ع',
  E: 'ء',
  f: 'ف',
  F: 'ڤ',
  g: 'غ',
  G: 'گ',
  h: 'ه',
  H: 'ح',
  i: 'إ',
  I: 'ئ',
  j: 'ج',
  J: 'خ',
  k: 'ك',
  K: 'خ',
  l: 'ل',
  L: 'لا',
  m: 'م',
  M: '،',
  n: 'ن',
  N: 'آ',
  o: 'ة',
  O: 'ؤ',
  p: 'پ',
  P: 'ث',
  q: 'ق',
  Q: 'ث',
  r: 'ر',
  R: 'غ',
  s: 'س',
  S: 'ص',
  t: 'ت',
  T: 'ط',
  u: 'و',
  U: 'ؤ',
  v: 'ڤ',
  V: 'ذ',
  w: 'و',
  W: 'ؤ',
  x: 'خ',
  X: 'ظ',
  y: 'ي',
  Y: 'ى',
  z: 'ز',
  Z: 'ذ',
  ',': '،',
  ';': '؛',
  '?': '؟',
};

/** Shortcut cheat-sheet entries for the reference table */
export interface ShortcutEntry {
  latin: string;
  arabic: string;
  shiftLatin?: string;
  shiftArabic?: string;
  noteAr: string;
  noteFr: string;
}

export const SHORTCUT_CHEATSHEET: ShortcutEntry[] = [
  { latin: 'a', arabic: 'ا', shiftLatin: 'A', shiftArabic: 'أ', noteAr: 'ألف وهمزة', noteFr: 'Alif et Hamza' },
  { latin: 's', arabic: 'س', shiftLatin: 'S', shiftArabic: 'ص', noteAr: 'سين / صاد', noteFr: 'Sin / Sad' },
  { latin: 'd', arabic: 'د', shiftLatin: 'D', shiftArabic: 'ض', noteAr: 'دال / ضاد', noteFr: 'Dal / Dad' },
  { latin: 't', arabic: 'ت', shiftLatin: 'T', shiftArabic: 'ط', noteAr: 'تاء / طاء', noteFr: 'Ta / Ta emphatique' },
  { latin: 'h', arabic: 'ه', shiftLatin: 'H', shiftArabic: 'ح', noteAr: 'هاء / حاء', noteFr: 'Ha / Ha dur' },
  { latin: 'z', arabic: 'ز', shiftLatin: 'Z', shiftArabic: 'ذ', noteAr: 'زاي / ذال', noteFr: 'Zay / Dhal' },
  { latin: 'x', arabic: 'خ', shiftLatin: 'X', shiftArabic: 'ظ', noteAr: 'خاء / ظاء', noteFr: 'Kha / Za emphatique' },
  { latin: 'g', arabic: 'غ', shiftLatin: 'G', shiftArabic: 'گ', noteAr: 'غين / حرف گ', noteFr: 'Ghayn / Ga' },
  { latin: '3', arabic: '٣', shiftLatin: 'Shift+3', shiftArabic: 'ع', noteAr: 'حرف العين', noteFr: 'Lettre Ayn' },
  { latin: '7', arabic: '٧', shiftLatin: 'Shift+7', shiftArabic: 'ح', noteAr: 'حرف الحاء', noteFr: 'Lettre Ha' },
  { latin: '5', arabic: '٥', shiftLatin: 'Shift+5', shiftArabic: 'خ', noteAr: 'حرف الخاء', noteFr: 'Lettre Kha' },
  { latin: '9', arabic: '٩', shiftLatin: 'Shift+9', shiftArabic: 'ق', noteAr: 'حرف القاف', noteFr: 'Lettre Qaf' },
];
