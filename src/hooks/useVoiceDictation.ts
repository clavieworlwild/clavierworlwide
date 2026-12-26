import { useCallback, useEffect, useRef, useState } from 'react';
import { Translations } from '../data/translations';

export type SpeechLang = string;

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

interface UseVoiceDictationOptions {
  t: Translations;
  initialLang?: SpeechLang;
  onFinalTranscript: (text: string) => void;
}

export function useVoiceDictation({ t, initialLang = 'ar-SA', onFinalTranscript }: UseVoiceDictationOptions) {
  const [listening, setListening] = useState(false);
  const [speechLang, setSpeechLangState] = useState<SpeechLang>(initialLang);
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const shouldKeepListeningRef = useRef(false);

  const stop = useCallback(() => {
    shouldKeepListeningRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    setListening(false);
    setInterim('');
  }, []);

  const start = useCallback(() => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setError(t.micUnsupported);
      return;
    }

    setError(null);

    const recognition = new SpeechRec();
    recognition.lang = speechLang;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interimChunk = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0]?.transcript ?? '';
        if (result.isFinal) {
          finalChunk += transcript;
        } else {
          interimChunk += transcript;
        }
      }

      if (finalChunk.trim()) {
        onFinalTranscript(finalChunk.trim());
      }
      setInterim(interimChunk.trim());
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError(t.micPermissionDenied);
        shouldKeepListeningRef.current = false;
      } else if (event.error === 'network') {
        setError(t.micErrorNetwork);
        shouldKeepListeningRef.current = false;
      } else if (event.error === 'no-speech' || event.error === 'aborted') {
        return;
      } else {
        setError(t.micErrorGeneric);
        shouldKeepListeningRef.current = false;
      }
    };

    recognition.onend = () => {
      if (shouldKeepListeningRef.current) {
        try {
          recognition.start();
          return;
        } catch {
          // fall through to clean stop
        }
      }
      recognitionRef.current = null;
      setListening(false);
      setInterim('');
    };

    try {
      shouldKeepListeningRef.current = true;
      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
    } catch {
      shouldKeepListeningRef.current = false;
      recognitionRef.current = null;
      setError(t.micErrorGeneric);
    }
  }, [onFinalTranscript, speechLang, t]);

  const toggle = useCallback(() => {
    if (listening) {
      stop();
    } else {
      start();
    }
  }, [listening, start, stop]);

  const setSpeechLang = useCallback(
    (nextLang: SpeechLang) => {
      setSpeechLangState(nextLang);
      if (listening) {
        stop();
      }
    },
    [listening, stop],
  );

  useEffect(() => {
    return () => {
      shouldKeepListeningRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return {
    listening,
    speechLang,
    interim,
    error,
    toggle,
    setSpeechLang,
  };
}
