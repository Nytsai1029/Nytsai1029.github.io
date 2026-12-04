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

interface StorageContextValue {
  storageAllowed: boolean;
  setStorageAllowed: (allow: boolean) => void;
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  lang: Locale;
  setLang: (lang: Locale) => void;
  completedSections: Record<string, boolean>;
  toggleSectionComplete: (sectionKey: string) => void;
  examCheckedPoints: Record<string, boolean>;
  toggleExamPoint: (pointKey: string) => void;
  examDrafts: Record<string, string>;
  setExamDraft: (partKey: string, text: string) => void;
  bookmarks: string[];
  toggleBookmark: (termId: string) => void;
  isBookmarked: (termId: string) => boolean;
  categoryStats: StorageCategoryStat[];
  totalBytes: number;
  originEstimate: OriginEstimate | null;
  refreshOriginEstimate: () => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
  clearStudyData: () => void;
}

const StorageContext = createContext<StorageContextValue | null>(null);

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
  const [examCheckedPoints, setExamCheckedPoints] = useState<Record<string, boolean>>(initialExam.checkedPoints);
  const [examDrafts, setExamDrafts] = useState<Record<string, string>>(initialExam.drafts);

  const [bookmarks, setBookmarks] = useState<string[]>(() => safeReadJson<string[]>(STORAGE_KEYS.bookmarks, []));
  const [storageTick, setStorageTick] = useState(0);
  const [originEstimate, setOriginEstimate] = useState<OriginEstimate | null>(null);

  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme : theme;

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
  const latestExamRef = useRef({ checkedPoints: examCheckedPoints, drafts: examDrafts });
  latestExamRef.current = { checkedPoints: examCheckedPoints, drafts: examDrafts };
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
      persistKey(STORAGE_KEYS.exam, latestExamRef.current);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [examCheckedPoints, examDrafts, storageAllowed, persistKey]);

  // Flush any pending debounced draft before tab hide/unload
  useEffect(() => {
    const flush = () => {
      if (!examDirtyRef.current || !storageAllowed) return;
      examDirtyRef.current = false;
      try {
        window.localStorage.setItem(STORAGE_KEYS.exam, JSON.stringify(latestExamRef.current));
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

  const setStorageAllowed = useCallback(
    (allow: boolean) => {
      setStorageAllowedState(allow);
      try {
        if (!allow) {
          Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
        } else {
          window.localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify({ theme, lang }));
          window.localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(completedSections));
          window.localStorage.setItem(
            STORAGE_KEYS.exam,
            JSON.stringify({ checkedPoints: examCheckedPoints, drafts: examDrafts })
          );
          window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
        }
      } catch {
        // Ignore browser restriction errors
      }
      setStorageTick((t) => t + 1);
    },
    [theme, lang, completedSections, examCheckedPoints, examDrafts, bookmarks]
  );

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
    setBookmarks((prev) => (prev.includes(termId) ? prev.filter((id) => id !== termId) : [...prev, termId]));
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
    return JSON.stringify(
      {
        schema: 'a2chem.backup.v1',
        exportedAt: new Date().toISOString(),
        prefs: { theme, lang },
        completedSections,
        exam: { checkedPoints: examCheckedPoints, drafts: examDrafts },
        bookmarks,
      },
      null,
      2
    );
  }, [theme, lang, completedSections, examCheckedPoints, examDrafts, bookmarks]);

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

  const categoryStats: StorageCategoryStat[] = useMemo(() => {
    void storageTick;
    const readBytes = (k: string) => {
      if (!storageAllowed) return 0;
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
        itemCount: Object.keys(completedSections).length,
      },
      {
        key: STORAGE_KEYS.exam,
        labelKey: 'settings.catExam',
        bytes: readBytes(STORAGE_KEYS.exam),
        itemCount: Object.keys(examCheckedPoints).length + Object.keys(examDrafts).length,
      },
      {
        key: STORAGE_KEYS.bookmarks,
        labelKey: 'settings.catBookmarks',
        bytes: readBytes(STORAGE_KEYS.bookmarks),
        itemCount: bookmarks.length,
      },
    ];
  }, [storageAllowed, storageTick, completedSections, examCheckedPoints, examDrafts, bookmarks]);

  const totalBytes = useMemo(
    () => categoryStats.reduce((sum, item) => sum + item.bytes, 0),
    [categoryStats]
  );

  const value = useMemo<StorageContextValue>(
    () => ({
      storageAllowed,
      setStorageAllowed,
      theme,
      resolvedTheme,
      setTheme: setThemeState,
      lang,
      setLang: setLangState,
      completedSections,
      toggleSectionComplete,
      examCheckedPoints,
      toggleExamPoint,
      examDrafts,
      setExamDraft,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      categoryStats,
      totalBytes,
      originEstimate,
      refreshOriginEstimate,
      exportBackupJson,
      importBackupJson,
      clearStudyData,
    }),
    [
      storageAllowed,
      setStorageAllowed,
      theme,
      resolvedTheme,
      lang,
      completedSections,
      toggleSectionComplete,
      examCheckedPoints,
      toggleExamPoint,
      examDrafts,
      setExamDraft,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      categoryStats,
      totalBytes,
      originEstimate,
      refreshOriginEstimate,
      exportBackupJson,
      importBackupJson,
      clearStudyData,
    ]
  );

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
};

export function useStorage(): StorageContextValue {
  const ctx = useContext(StorageContext);
  if (!ctx) throw new Error('useStorage must be used inside StorageProvider');
  return ctx;
}
