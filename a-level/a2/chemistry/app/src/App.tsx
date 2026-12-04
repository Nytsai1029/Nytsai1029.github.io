import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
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
  const [chapter, setChapter] = useState<ChapterData | undefined>(() =>
    getCachedChapter(chapterId)
  );

  useEffect(() => {
    const cached = getCachedChapter(chapterId);
    if (cached) {
      setChapter(cached);
      return;
    }
    let active = true;
    loadChapter(chapterId).then((data) => {
      if (active) setChapter(data);
    });
    return () => {
      active = false;
    };
  }, [chapterId]);

  if (!chapter || chapter.id !== chapterId) {
    return (
      <div className="page-shell" aria-busy="true" style={{ minHeight: '60vh' }}>
        <div className="chapter-header" style={{ opacity: 0.45 }}>
          <div className="chapter-breadcrumb">CH.{chapterId}…</div>
        </div>
      </div>
    );
  }

  return <ChapterView chapter={chapter} navigate={navigate} />;
};

const AppInner: React.FC = () => {
  const { t, pick, lang } = useI18n();
  const { closeTerm, ensureGlossaryLoaded } = useGlossaryActions();
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));
  const mainRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isFirstFocus = useRef(true);
  const isFirstAnim = useRef(true);

  const routeKey =
    route.view === 'chapter' ? `chapter-${route.chapterId}` : route.view;

  // Load glossary chunk on demand for chapters/glossary; prefetch on idle on home
  useEffect(() => {
    if (route.view === 'chapter' || route.view === 'glossary') {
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
  }, [route.view, ensureGlossaryLoaded]);

  useEffect(() => {
    if (isFirstFocus.current) {
      isFirstFocus.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [routeKey]);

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
            duration: 0.2,
            ease: 'power2.out',
            clearProps: 'opacity',
          }
        );
      });
    },
    { dependencies: [routeKey], revertOnUpdate: true }
  );

  useEffect(() => {
    if (route.view === 'chapter') {
      const ch = getChapterManifest(route.chapterId);
      if (ch) {
        document.title = t('title.chapter', { num: ch.numberLabel, title: pick(ch.title) });
      }
    } else if (route.view === 'labs') {
      document.title = t('title.labs');
    } else if (route.view === 'glossary') {
      document.title = t('title.glossary');
    } else if (route.view === 'settings') {
      document.title = t('title.settings');
    } else {
      document.title = t('title.home');
    }
  }, [route, lang, t, pick]);

  const navigate = useCallback(
    (hash: string) => {
      closeTerm();
      if (window.location.hash !== hash) {
        window.location.hash = hash;
      } else {
        setRoute(parseHash(hash));
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [closeTerm]
  );

  useEffect(() => {
    const onHash = () => {
      closeTerm();
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [closeTerm]);

  return (
    <>
      <LiquidGlassRuntime />
      <a className="skip-link" href="#main-content">
        {t('nav.skipMain')}
      </a>
      <TopNav route={route} navigate={navigate} />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <div ref={stageRef} className="route-stage">
          {route.view === 'home' && <HomeView navigate={navigate} />}
          {route.view === 'chapter' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <ChapterRouteLoader chapterId={route.chapterId} navigate={navigate} />
            </Suspense>
          )}
          {route.view === 'labs' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <LabsHubView initialLabId={route.labId} navigate={navigate} />
            </Suspense>
          )}
          {route.view === 'glossary' && (
            <Suspense fallback={<div className="page-shell" style={{ minHeight: '60vh' }} />}>
              <GlossaryView navigate={navigate} />
            </Suspense>
          )}
          {route.view === 'settings' && (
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
