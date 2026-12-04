import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Globe, Moon, Settings, Sun } from 'lucide-react';
import gsap from 'gsap';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import { useI18n } from '../../context/I18nContext';
import { useStorage } from '../../context/StorageContext';

export type RouteState =
  | { view: 'home' }
  | { view: 'chapter'; chapterId: '13' | '14' | '15' }
  | { view: 'labs'; labId?: string }
  | { view: 'glossary' }
  | { view: 'settings' };

interface TopNavProps {
  route: RouteState;
  navigate: (hash: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ route, navigate }) => {
  const { t, lang, setLang } = useI18n();
  const { resolvedTheme, setTheme } = useStorage();
  const [isIsland, setIsIsland] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const hasMeasuredRef = useRef(false);

  const toggleQuickTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(hash);
    }
  };

  // Hysteresis scroll threshold prevents flicker during Island morph
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsIsland((prev) => (prev ? y > 16 : y > 44));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { label: string; title?: string; hash: string; active: boolean }[] = [
    { label: t('nav.home'), hash: '#/', active: route.view === 'home' },
    {
      label: t('nav.ch13'),
      title: t('nav.ch13Title'),
      hash: '#/chapter/13',
      active: route.view === 'chapter' && route.chapterId === '13',
    },
    {
      label: t('nav.ch14'),
      title: t('nav.ch14Title'),
      hash: '#/chapter/14',
      active: route.view === 'chapter' && route.chapterId === '14',
    },
    {
      label: t('nav.ch15'),
      title: t('nav.ch15Title'),
      hash: '#/chapter/15',
      active: route.view === 'chapter' && route.chapterId === '15',
    },
    { label: t('nav.labs'), hash: '#/labs', active: route.view === 'labs' },
    { label: t('nav.glossary'), hash: '#/glossary', active: route.view === 'glossary' },
  ];

  useLayoutEffect(() => {
    const navEl = navRef.current;
    const pillEl = pillRef.current;
    if (!navEl || !pillEl) return;

    const syncPill = (animate: boolean) => {
      const activeLink = navEl.querySelector<HTMLAnchorElement>('.nav-link.is-active');
      if (!activeLink) {
        gsap.to(pillEl, { opacity: 0, duration: 0.16, overwrite: 'auto' });
        return;
      }
      const x = activeLink.offsetLeft;
      const width = activeLink.offsetWidth;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!animate || reduce) {
        gsap.set(pillEl, { x, width, opacity: 1 });
      } else {
        gsap.to(pillEl, {
          x,
          width,
          opacity: 1,
          duration: 0.34,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    };

    syncPill(hasMeasuredRef.current);
    hasMeasuredRef.current = true;

    const ro = new ResizeObserver(() => syncPill(false));
    ro.observe(navEl);
    navEl.querySelectorAll('.nav-link').forEach((el) => ro.observe(el));

    const onResize = () => syncPill(false);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [route, lang, isIsland]);

  const themeActionLabel = resolvedTheme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark');

  return (
    <>
      <div className={`topbar-shell${isIsland ? ' is-island' : ''}`}>
        <LiquidGlass
          variant="regular"
          lens={isIsland}
          lensOptions={{ bezel: 14, refraction: 0.85, dispersion: 4, radius: 999 }}
          className="topbar-island"
          contentClassName="topbar-inner"
        >
          <a
            href="#/"
            className="brand-link"
            onClick={(e) => handleLinkClick(e, '#/')}
          >
            <svg className="brand-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polygon
                points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="4.1" stroke="var(--accent-primary)" strokeWidth="1.6" />
            </svg>
            <span className="brand-text">{t('nav.brand')}</span>
          </a>

          <nav ref={navRef} className="topbar-nav" aria-label={t('nav.primaryAria')}>
            <span ref={pillRef} className="nav-glass-pill" aria-hidden="true" />
            {navItems.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                title={item.title}
                className={`nav-link${item.active ? ' is-active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.hash)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              title={t('nav.switchLang')}
              aria-label={t('nav.switchLang')}
            >
              <Globe size={13} aria-hidden="true" />
              <span>{lang === 'zh' ? '中' : 'EN'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleQuickTheme}
              title={themeActionLabel}
              aria-label={themeActionLabel}
            >
              {resolvedTheme === 'dark' ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )}
            </button>
            <a
              href="#/settings"
              className={`icon-btn${route.view === 'settings' ? ' is-active' : ''}`}
              aria-current={route.view === 'settings' ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '#/settings')}
              title={t('nav.settings')}
              aria-label={t('nav.settings')}
            >
              <Settings size={15} aria-hidden="true" />
            </a>
          </div>
        </LiquidGlass>
      </div>

      <nav className="mobile-nav-strip" aria-label={t('nav.mobileAria')}>
        {navItems.map((item) => (
          <a
            key={item.hash}
            href={item.hash}
            className={`nav-link${item.active ? ' is-active' : ''}`}
            aria-current={item.active ? 'page' : undefined}
            onClick={(e) => handleLinkClick(e, item.hash)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
};
