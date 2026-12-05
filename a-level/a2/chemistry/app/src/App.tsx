import React, { Suspense, lazy, startTransition, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { StorageProvider } from './context/StorageContext';
import { I18nProvider, useI18n } from './context/I18nContext';
import { GlossaryProvider, useGlossaryActions } from './context/GlossaryContext';
import {
  getCachedChapter,
  getChapterManifest,
  isChapterId,
  loadChapter,
  preloadChapter,
} from './data/chapterRegistry';
import type { ChapterData, ChapterId } from './types/chemistry';
import { TopNav, type RouteState } from './components/layout/TopNav';
import { HomeView } from './components/layout/HomeView';
import { TermPopover } from './components/common/TermPopover';
import { LiquidGlassRuntime } from './components/common/LiquidGlassRuntime';

gsap.registerPlugin(useGSAP);

const ChapterView = lazy(() =>
  import('./components/layout/ChapterView').then((m) => ({ default: m.ChapterView }))
);
const LabsHubView = lazy(() =>
  import('./components/layout/LabsHubView').then((m) => ({ default: m.LabsHubView }))
);
const GlossaryView = lazy(() =>
  import('./components/layout/GlossaryView').then((m) => ({ default: m.GlossaryView }))
);
const SettingsPanel = lazy(() =>
  import('./components/layout/SettingsPanel').then((m) => ({ default: m.SettingsPanel }))
);

function parseHash(rawHash: string): RouteState {
  const clean = rawHash.replace(/^#/, '') || '/';
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'chapter' && parts[1] && isChapterId(parts[1])) {
    return { view: 'chapter', chapterId: parts[1] };
  }
  if (parts[0] === 'labs') {
    return { view: 'labs', labId: parts[1] };
  }
  if (parts[0] === 'glossary') {
    return { view: 'glossary' };
  }
  if (parts[0] === 'settings') {
    return { view: 'settings' };
  }
  return { view: 'home' };
}

const ChapterRouteLoader: React.FC<{
  chapterId: ChapterId;
  navigate: (hash: string) => void;
}> = ({ chapterId, navigate }) => {
  const [loadedChapter, setLoadedChapter] = useState<ChapterData | undefined>(() =>
    getCachedChapter(chapterId)
  );
  // Read module cache synchronously during render so switching between prefetched
  // CH.13/14/15 never flashes a skeleton frame or double-commits.
  const cachedChapter = getCachedChapter(chapterId);
  const chapter =
    cachedChapter ?? (loadedChapter?.id === chapterId ? loadedChapter : undefined);

  useEffect(() => {
    if (cachedChapter) return;
    let active = true;
    loadChapter(chapterId).then((data) => {
      if (active) setLoadedChapter(data);
    });
    return () => {
      active = false;
    };
  }, [chapterId, cachedChapter]);

  // Idle-prefetch sibling chapter data modules so subsequent CH.13–15 switches never wait on network.
  useEffect(() => {
    const others = (['13', '14', '15'] as const).filter((id) => id !== chapterId);
    const run = () => others.forEach((id) => preloadChapter(id));
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(run, { timeout: 1800 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(run, 1200);
    return () => window.clearTimeout(timer);
  }, [chapterId]);

  if (!chapter) {
    return (
      <div className="page-shell" aria-busy="true" style={{ minHeight: '60vh' }}>
        <div className="chapter-header" style={{ opacity: 0.45 }}>
          <div className="chapter-breadcrumb">CH.{chapterId}…</div>
        </div>
      </div>
    );
  }

  return <ChapterView key={chapter.id} chapter={chapter} navigate={navigate} />;
};

const AppInner: React.FC = () => {
  const { t, pick, lang } = useI18n();
  const { closeTerm, ensureGlossaryLoaded } = useGlossaryActions();
  // Decouple urgent navbar state from concurrent content transitions so TopNav's
  // Liquid Glass pill glides on Frame 0 before heavy chapter DOM commits.
  const [navRoute, setNavRoute] = useState<RouteState>(() => parseHash(window.location.hash));
  const [contentRoute, setContentRoute] = useState<RouteState>(() =>
    parseHash(window.location.hash)
  );
  const mainRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const routeRafRef = useRef<number>(0);
  const lastCommittedHashRef = useRef<string>(window.location.hash || '#/');
  const isFirstFocus = useRef(true);
  const isFirstAnim = useRef(true);

  const contentRouteKey =
    contentRoute.view === 'chapter' ? `chapter-${contentRoute.chapterId}` : contentRoute.view;

  const commitRoute = useCallback((next: RouteState, normalizedHash: string) => {
    lastCommittedHashRef.current = normalizedHash;
    setNavRoute(next);
    if (routeRafRef.current) cancelAnimationFrame(routeRafRef.current);
    // Yield 1 paint frame so TopNav's FLIP glide renders its first frame immediately,
    // then mount the next route inside React's interruptible transition lane.
    routeRafRef.current = requestAnimationFrame(() => {
      routeRafRef.current = 0;
      startTransition(() => {
        setContentRoute(next);
      });
    });
  }, []);

  useEffect(() => {
    return () => {
      if (routeRafRef.current) cancelAnimationFrame(routeRafRef.current);
    };
  }, []);

  // Load glossary chunk on demand for chapters/glossary; prefetch on idle on home
  useEffect(() => {
    if (navRoute.view === 'chapter' || navRoute.view === 'glossary') {
      ensureGlossaryLoaded();
      return;
    }
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(() => ensureGlossaryLoaded(), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => ensureGlossaryLoaded(), 1000);
    return () => window.clearTimeout(timer);
  }, [navRoute.view, ensureGlossaryLoaded]);

  useLayoutEffect(() => {
    if (isFirstFocus.current) {
      isFirstFocus.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    mainRef.current?.focus({ preventScroll: true });
  }, [contentRouteKey]);

  // Opacity-only route crossfade: avoids putting `transform` on an ancestor of
  // `position: sticky` sidebars/toolbars so sticky positioning never detaches.
  useGSAP(
    () => {
      if (isFirstAnim.current) {
        isFirstAnim.current = false;
        return;
      }
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          stageEl,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.22,
            ease: 'power2.out',
            clearProps: 'opacity',
          }
        );
      });
    },
    { dependencies: [contentRouteKey], revertOnUpdate: true }
  );

  useEffect(() => {
    if (navRoute.view === 'chapter') {
      const ch = getChapterManifest(navRoute.chapterId);
      if (ch) {
        document.title = t('title.chapter', { num: ch.numberLabel, title: pick(ch.title) });
      }
    } else if (navRoute.view === 'labs') {
      document.title = t('title.labs');
    } else if (navRoute.view === 'glossary') {
      document.title = t('title.glossary');
    } else if (navRoute.view === 'settings') {
      document.title = t('title.settings');
    } else {
      document.title = t('title.home');
    }
  }, [navRoute, lang, t, pick]);

  const navigate = useCallback(
    (hash: string) => {
      closeTerm();
      const next = parseHash(hash);
      if (window.location.hash !== hash) {
        commitRoute(next, hash);
        window.location.hash = hash;
      } else {
        commitRoute(next, hash);
      }
    },
    [closeTerm, commitRoute]
  );

  useEffect(() => {
    const onHash = () => {
      const currentHash = window.location.hash || '#/';
      if (currentHash === lastCommittedHashRef.current) return;
      closeTerm();
      commitRoute(parseHash(currentHash), currentHash);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [closeTerm, commitRoute]);

  return (
    <>
      <LiquidGlassRuntime />
      <a className="skip-link" href="#main-content">
        {t('nav.skipMain')}
      </a>
      <TopNav route={navRoute} navigate={navigate} />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <div ref={stageRef} className="route-stage">
          {contentRoute.view === 'home' && <HomeView navigate={navigate} />}
          {contentRoute.view === 'chapter' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <ChapterRouteLoader chapterId={contentRoute.chapterId} navigate={navigate} />
            </Suspense>
          )}
          {contentRoute.view === 'labs' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <LabsHubView initialLabId={contentRoute.labId} navigate={navigate} />
            </Suspense>
          )}
          {contentRoute.view === 'glossary' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <GlossaryView navigate={navigate} />
            </Suspense>
          )}
          {contentRoute.view === 'settings' && (
            <div className="page-shell">
              <header className="chapter-header">
                <div className="chapter-breadcrumb">
                  <button type="button" onClick={() => navigate('#/')}>
                    {t('chapter.backHome')}
                  </button>
                  <span>/</span>
                  <span>{t('nav.settings')}</span>
                </div>
                <h1>{t('home.settingsTitle')}</h1>
              </header>
              <Suspense fallback={<div className="settings-list" style={{ minHeight: 240 }} />}>
                <SettingsPanel defaultExpanded />
              </Suspense>
            </div>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <a className="footer-portal-link" href="../../../" title={t('nav.portalTitle')}>
              <ArrowLeft size={13} aria-hidden="true" />
              <span>{t('nav.portal')}</span>
            </a>
            <span>{t('footer.left')}</span>
          </div>
          <span className="mono">{t('footer.right')}</span>
        </div>
      </footer>

      <TermPopover />
    </>
  );
};

export const App: React.FC = () => (
  <StorageProvider>
    <I18nProvider>
      <GlossaryProvider>
        <AppInner />
      </GlossaryProvider>
    </I18nProvider>
  </StorageProvider>
);
