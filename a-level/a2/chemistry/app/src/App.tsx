import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { StorageProvider } from './context/StorageContext';
import { I18nProvider, useI18n } from './context/I18nContext';
import { GlossaryProvider, useGlossary } from './context/GlossaryContext';
import { ACTIVE_CHAPTERS, isChapterId } from './data/chapterRegistry';
import { TopNav, type RouteState } from './components/layout/TopNav';
import { HomeView } from './components/layout/HomeView';
import { ChapterView } from './components/layout/ChapterView';
import { LabsHubView } from './components/layout/LabsHubView';
import { GlossaryView } from './components/layout/GlossaryView';
import { SettingsPanel } from './components/layout/SettingsPanel';
import { TermPopover } from './components/common/TermPopover';
import { LiquidGlassRuntime } from './components/common/LiquidGlassRuntime';

gsap.registerPlugin(useGSAP);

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

const AppInner: React.FC = () => {
  const { t, pick, lang } = useI18n();
  const { closeTerm } = useGlossary();
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));
  const mainRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isFirstFocus = useRef(true);
  const isFirstAnim = useRef(true);

  const routeKey =
    route.view === 'chapter' ? `chapter-${route.chapterId}` : route.view;

  useEffect(() => {
    if (isFirstFocus.current) {
      isFirstFocus.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [routeKey]);

  // Subtle GPU-only route transition lift (never delays interaction)
  useGSAP(
    () => {
      if (isFirstAnim.current) {
        isFirstAnim.current = false;
        return;
      }
      if (!stageRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    },
    { dependencies: [routeKey] }
  );

  useEffect(() => {
    if (route.view === 'chapter') {
      const ch = ACTIVE_CHAPTERS[route.chapterId];
      document.title = t('title.chapter', { num: ch.numberLabel, title: pick(ch.title) });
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
      <LiquidGlassRuntime routeKey={routeKey} />
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--1" />
        <div className="ambient-orb ambient-orb--2" />
        <div className="ambient-orb ambient-orb--3" />
      </div>
      <a className="skip-link" href="#main-content">
        {t('nav.skipMain')}
      </a>
      <TopNav route={route} navigate={navigate} />

      <main id="main-content" ref={mainRef} tabIndex={-1} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div ref={stageRef} className="route-stage">
          {route.view === 'home' && <HomeView navigate={navigate} />}
          {route.view === 'chapter' && (
            <ChapterView chapter={ACTIVE_CHAPTERS[route.chapterId]} navigate={navigate} />
          )}
          {route.view === 'labs' && <LabsHubView initialLabId={route.labId} navigate={navigate} />}
          {route.view === 'glossary' && <GlossaryView navigate={navigate} />}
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
              <SettingsPanel defaultExpanded />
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
