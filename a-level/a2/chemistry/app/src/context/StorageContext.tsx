import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Locale, ResolvedTheme, StorageCategoryStat, ThemeMode } from '../types/chemistry';

export const STORAGE_KEYS = {
  prefs: 'a2chem.prefs.v1',
  progress: 'a2chem.progress.v1',
  exam: 'a2chem.exam.v1',
  bookmarks: 'a2chem.bookmarks.v1',
} as const;

export const LOCAL_STORAGE_QUOTA_BYTES = 5 * 1024 * 1024; // Standard ~5 MB localStorage budget

interface StoredPrefs {
  theme: ThemeMode;
  lang: Locale;
}

interface StoredExamState {
  checkedPoints: Record<string, boolean>;
  drafts: Record<string, string>;
}

interface OriginEstimate {
  usage?: number;
  quota?: number;
}

interface PrefsContextValue {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  lang: Locale;
  setLang: (lang: Locale) => void;
  storageAllowed: boolean;
  setStorageAllowed: (allow: boolean) => void;
}

interface ProgressContextValue {
  completedSections: Record<string, boolean>;
  toggleSectionComplete: (sectionKey: string) => void;
}

interface ExamContextValue {
  examCheckedPoints: Record<string, boolean>;
  toggleExamPoint: (pointKey: string) => void;
  examDrafts: Record<string, string>;
  setExamDraft: (partKey: string, text: string) => void;
  storageAllowed: boolean;
}

interface BookmarksContextValue {
  bookmarks: string[];
  toggleBookmark: (termId: string) => void;
  isBookmarked: (termId: string) => boolean;
}

interface DiagnosticsContextValue {
  storageTick: number;
  originEstimate: OriginEstimate | null;
  refreshOriginEstimate: () => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
  clearStudyData: () => void;
}

interface StorageContextValue
  extends PrefsContextValue,
    ProgressContextValue,
    ExamContextValue,
    BookmarksContextValue {
  categoryStats: StorageCategoryStat[];
  totalBytes: number;
  originEstimate: OriginEstimate | null;
  refreshOriginEstimate: () => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
  clearStudyData: () => void;
}

const PrefsContext = createContext<PrefsContextValue | null>(null);
const ProgressContext = createContext<ProgressContextValue | null>(null);
const ExamContext = createContext<ExamContextValue | null>(null);
const BookmarksContext = createContext<BookmarksContextValue | null>(null);
const DiagnosticsContext = createContext<DiagnosticsContextValue | null>(null);

const textEncoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function byteLength(str: string | null): number {
  if (!str) return 0;
  return textEncoder ? textEncoder.encode(str).length : str.length;
}

function resolveSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const StorageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storageAllowed, setStorageAllowedState] = useState<boolean>(() => {
    try {
      const testKey = '__a2chem_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  });

  const initialPrefs = useMemo(
    () => safeReadJson<StoredPrefs>(STORAGE_KEYS.prefs, { theme: 'system', lang: 'zh' }),
    []
  );

  const [theme, setThemeState] = useState<ThemeMode>(initialPrefs.theme);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(resolveSystemTheme);
  const [lang, setLangState] = useState<Locale>(initialPrefs.lang);

  const [completedSections, setCompletedSections] = useState<Record<string, boolean>>(() =>
    safeReadJson<Record<string, boolean>>(STORAGE_KEYS.progress, {})
  );

  const initialExam = useMemo(
    () => safeReadJson<StoredExamState>(STORAGE_KEYS.exam, { checkedPoints: {}, drafts: {} }),
    []
  );
  const [examCheckedPoints, setExamCheckedPoints] = useState<Record<string, boolean>>(
    initialExam.checkedPoints
  );
  const [examDrafts, setExamDrafts] = useState<Record<string, string>>(initialExam.drafts);

  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    safeReadJson<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [storageTick, setStorageTick] = useState(0);
  const [originEstimate, setOriginEstimate] = useState<OriginEstimate | null>(null);

  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme : theme;

  // Keep refs to latest snapshots so callbacks stay referentially stable across keystrokes
  const latestRef = useRef({
    theme,
    lang,
    completedSections,
    examCheckedPoints,
    examDrafts,
    bookmarks,
  });
  latestRef.current = {
    theme,
    lang,
    completedSections,
    examCheckedPoints,
    examDrafts,
    bookmarks,
  };

  // Listen to OS color-scheme changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Apply theme & language to document element (sync both data-theme and .dark for Liquid Glass)
  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [resolvedTheme, lang]);

  const persistKey = useCallback(
    (key: string, value: unknown) => {
      if (!storageAllowed) return;
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        setStorageTick((t) => t + 1);
      } catch {
        // Quota exceeded or storage blocked — remain functional in memory
      }
    },
    [storageAllowed]
  );

  useEffect(() => {
    persistKey(STORAGE_KEYS.prefs, { theme, lang });
  }, [theme, lang, persistKey]);

  useEffect(() => {
    persistKey(STORAGE_KEYS.progress, completedSections);
  }, [completedSections, persistKey]);

  useEffect(() => {
    persistKey(STORAGE_KEYS.bookmarks, bookmarks);
  }, [bookmarks, persistKey]);

  // Debounce exam persistence so typing in Paper 4 textareas never stalls main thread
  const examDirtyRef = useRef(false);
  const examFirstMountRef = useRef(true);

  useEffect(() => {
    if (examFirstMountRef.current) {
      examFirstMountRef.current = false;
      return;
    }
    if (!storageAllowed) return;
    examDirtyRef.current = true;
    const timer = window.setTimeout(() => {
      examDirtyRef.current = false;
      const cur = latestRef.current;
      persistKey(STORAGE_KEYS.exam, {
        checkedPoints: cur.examCheckedPoints,
        drafts: cur.examDrafts,
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [examCheckedPoints, examDrafts, storageAllowed, persistKey]);

  // Flush any pending debounced draft before tab hide/unload
  useEffect(() => {
    const flush = () => {
      if (!examDirtyRef.current || !storageAllowed) return;
      examDirtyRef.current = false;
      try {
        const cur = latestRef.current;
        window.localStorage.setItem(
          STORAGE_KEYS.exam,
          JSON.stringify({ checkedPoints: cur.examCheckedPoints, drafts: cur.examDrafts })
        );
      } catch {
        // Ignore
      }
    };
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, [storageAllowed]);

  const refreshOriginEstimate = useCallback(() => {
    if (navigator.storage && typeof navigator.storage.estimate === 'function') {
      navigator.storage
        .estimate()
        .then((est) => setOriginEstimate({ usage: est.usage, quota: est.quota }))
        .catch(() => setOriginEstimate(null));
    }
  }, []);

  const setStorageAllowed = useCallback((allow: boolean) => {
    setStorageAllowedState(allow);
    const cur = latestRef.current;
    try {
      if (!allow) {
        Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
      } else {
        window.localStorage.setItem(
          STORAGE_KEYS.prefs,
          JSON.stringify({ theme: cur.theme, lang: cur.lang })
        );
        window.localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(cur.completedSections));
        window.localStorage.setItem(
          STORAGE_KEYS.exam,
          JSON.stringify({ checkedPoints: cur.examCheckedPoints, drafts: cur.examDrafts })
        );
        window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(cur.bookmarks));
      }
    } catch {
      // Ignore browser restriction errors
    }
    setStorageTick((t) => t + 1);
  }, []);

  const toggleSectionComplete = useCallback((sectionKey: string) => {
    setCompletedSections((prev) => {
      const next = { ...prev };
      if (next[sectionKey]) delete next[sectionKey];
      else next[sectionKey] = true;
      return next;
    });
  }, []);

  const toggleExamPoint = useCallback((pointKey: string) => {
    setExamCheckedPoints((prev) => {
      const next = { ...prev };
      if (next[pointKey]) delete next[pointKey];
      else next[pointKey] = true;
      return next;
    });
  }, []);

  const setExamDraft = useCallback((partKey: string, text: string) => {
    setExamDrafts((prev) => {
      if (!text.trim()) {
        if (!(partKey in prev)) return prev;
        const next = { ...prev };
        delete next[partKey];
        return next;
      }
      if (prev[partKey] === text) return prev;
      return { ...prev, [partKey]: text };
    });
  }, []);

  const toggleBookmark = useCallback((termId: string) => {
    setBookmarks((prev) =>
      prev.includes(termId) ? prev.filter((id) => id !== termId) : [...prev, termId]
    );
  }, []);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);
  const isBookmarked = useCallback((termId: string) => bookmarkSet.has(termId), [bookmarkSet]);

  const clearStudyData = useCallback(() => {
    examDirtyRef.current = false;
    setCompletedSections({});
    setExamCheckedPoints({});
    setExamDrafts({});
    setBookmarks([]);
    if (storageAllowed) {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.progress);
        window.localStorage.removeItem(STORAGE_KEYS.exam);
        window.localStorage.removeItem(STORAGE_KEYS.bookmarks);
      } catch {
        // Ignore
      }
      setStorageTick((t) => t + 1);
    }
  }, [storageAllowed]);

  const exportBackupJson = useCallback(() => {
    const cur = latestRef.current;
    return JSON.stringify(
      {
        schema: 'a2chem.backup.v1',
        exportedAt: new Date().toISOString(),
        prefs: { theme: cur.theme, lang: cur.lang },
        completedSections: cur.completedSections,
        exam: { checkedPoints: cur.examCheckedPoints, drafts: cur.examDrafts },
        bookmarks: cur.bookmarks,
      },
      null,
      2
    );
  }, []);

  const importBackupJson = useCallback((raw: string): boolean => {
    try {
      const data = JSON.parse(raw);
      if (!data || data.schema !== 'a2chem.backup.v1') return false;
      if (data.prefs?.theme) setThemeState(data.prefs.theme);
      if (data.prefs?.lang) setLangState(data.prefs.lang);
      if (data.completedSections && typeof data.completedSections === 'object') {
        setCompletedSections(data.completedSections);
      }
      if (data.exam?.checkedPoints && typeof data.exam.checkedPoints === 'object') {
        setExamCheckedPoints(data.exam.checkedPoints);
      }
      if (data.exam?.drafts && typeof data.exam.drafts === 'object') {
        setExamDrafts(data.exam.drafts);
      }
      if (Array.isArray(data.bookmarks)) {
        setBookmarks(data.bookmarks.filter((x: unknown) => typeof x === 'string'));
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const prefsValue = useMemo<PrefsContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: setThemeState,
      lang,
      setLang: setLangState,
      storageAllowed,
      setStorageAllowed,
    }),
    [theme, resolvedTheme, lang, storageAllowed, setStorageAllowed]
  );

  const progressValue = useMemo<ProgressContextValue>(
    () => ({ completedSections, toggleSectionComplete }),
    [completedSections, toggleSectionComplete]
  );

  const examValue = useMemo<ExamContextValue>(
    () => ({
      examCheckedPoints,
      toggleExamPoint,
      examDrafts,
      setExamDraft,
      storageAllowed,
    }),
    [examCheckedPoints, toggleExamPoint, examDrafts, setExamDraft, storageAllowed]
  );

  const bookmarksValue = useMemo<BookmarksContextValue>(
    () => ({ bookmarks, toggleBookmark, isBookmarked }),
    [bookmarks, toggleBookmark, isBookmarked]
  );

  const diagnosticsValue = useMemo<DiagnosticsContextValue>(
    () => ({
      storageTick,
      originEstimate,
      refreshOriginEstimate,
      exportBackupJson,
      importBackupJson,
      clearStudyData,
    }),
    [
      storageTick,
      originEstimate,
      refreshOriginEstimate,
      exportBackupJson,
      importBackupJson,
      clearStudyData,
    ]
  );

  return (
    <PrefsContext.Provider value={prefsValue}>
      <ProgressContext.Provider value={progressValue}>
        <BookmarksContext.Provider value={bookmarksValue}>
          <ExamContext.Provider value={examValue}>
            <DiagnosticsContext.Provider value={diagnosticsValue}>
              {children}
            </DiagnosticsContext.Provider>
          </ExamContext.Provider>
        </BookmarksContext.Provider>
      </ProgressContext.Provider>
    </PrefsContext.Provider>
  );
};

export function usePrefsStorage(): PrefsContextValue {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefsStorage must be used inside StorageProvider');
  return ctx;
}

export function useProgressStorage(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgressStorage must be used inside StorageProvider');
  return ctx;
}

export function useExamStorage(): ExamContextValue {
  const ctx = useContext(ExamContext);
  if (!ctx) throw new Error('useExamStorage must be used inside StorageProvider');
  return ctx;
}

export function useBookmarksStorage(): BookmarksContextValue {
  const ctx = useContext(BookmarksContext);
  if (!ctx) throw new Error('useBookmarksStorage must be used inside StorageProvider');
  return ctx;
}

/**
 * Full storage hook (including lazy byte diagnostics) — used by SettingsPanel & HomeView.
 * Granular views should prefer usePrefsStorage / useProgressStorage / useExamStorage / useBookmarksStorage
 * so typing in Paper 4 textareas or toggling bookmarks never triggers unrelated subtree re-renders.
 */
export function useStorage(): StorageContextValue {
  const prefs = usePrefsStorage();
  const progress = useProgressStorage();
  const bookmarksCtx = useBookmarksStorage();
  const exam = useExamStorage();
  const diag = useContext(DiagnosticsContext);
  if (!diag) throw new Error('useStorage must be used inside StorageProvider');

  const categoryStats: StorageCategoryStat[] = useMemo(() => {
    void diag.storageTick;
    const readBytes = (k: string) => {
      if (!prefs.storageAllowed) return 0;
      try {
        const val = window.localStorage.getItem(k);
        return val ? byteLength(k) + byteLength(val) : 0;
      } catch {
        return 0;
      }
    };

    return [
      {
        key: STORAGE_KEYS.prefs,
        labelKey: 'settings.catPrefs',
        bytes: readBytes(STORAGE_KEYS.prefs),
        itemCount: 2,
      },
      {
        key: STORAGE_KEYS.progress,
        labelKey: 'settings.catProgress',
        bytes: readBytes(STORAGE_KEYS.progress),
        itemCount: Object.keys(progress.completedSections).length,
      },
      {
        key: STORAGE_KEYS.exam,
        labelKey: 'settings.catExam',
        bytes: readBytes(STORAGE_KEYS.exam),
        itemCount:
          Object.keys(exam.examCheckedPoints).length + Object.keys(exam.examDrafts).length,
      },
      {
        key: STORAGE_KEYS.bookmarks,
        labelKey: 'settings.catBookmarks',
        bytes: readBytes(STORAGE_KEYS.bookmarks),
        itemCount: bookmarksCtx.bookmarks.length,
      },
    ];
  }, [
    prefs.storageAllowed,
    diag.storageTick,
    progress.completedSections,
    exam.examCheckedPoints,
    exam.examDrafts,
    bookmarksCtx.bookmarks,
  ]);

  const totalBytes = useMemo(
    () => categoryStats.reduce((sum, item) => sum + item.bytes, 0),
    [categoryStats]
  );

  return useMemo(
    () => ({
      ...prefs,
      ...progress,
      ...bookmarksCtx,
      ...exam,
      categoryStats,
      totalBytes,
      originEstimate: diag.originEstimate,
      refreshOriginEstimate: diag.refreshOriginEstimate,
      exportBackupJson: diag.exportBackupJson,
      importBackupJson: diag.importBackupJson,
      clearStudyData: diag.clearStudyData,
    }),
    [prefs, progress, bookmarksCtx, exam, categoryStats, totalBytes, diag]
  );
}
