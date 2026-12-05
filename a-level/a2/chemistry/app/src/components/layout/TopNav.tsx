import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Globe, Moon, Settings, Sun } from 'lucide-react';
import gsap from 'gsap';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import { useI18n } from '../../context/I18nContext';
import { usePrefsStorage } from '../../context/StorageContext';
import { isChapterId, preloadChapter } from '../../data/chapterRegistry';
import { animateLiquidSelector, bindLiquidPress, observeLiquidContainer } from '../common/liquidSelector';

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

export const TopNav: React.FC<TopNavProps> = React.memo(({ route, navigate }) => {
  const { t, lang, setLang } = useI18n();
  const { resolvedTheme, setTheme } = usePrefsStorage();
  const [isIsland, setIsIsland] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const hasMeasuredRef = useRef(false);
  const prevXRef = useRef<number | null>(null);
  const prevLangRef = useRef(lang);
  const themeGlyphRef = useRef<HTMLSpanElement | null>(null);
  const langGlyphRef = useRef<HTMLSpanElement | null>(null);
  const animateThemeRef = useRef(false);
  const animateLangRef = useRef(false);

  const toggleQuickTheme = () => {
    animateThemeRef.current = true;
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const toggleQuickLang = () => {
    animateLangRef.current = true;
    setLang(lang === 'zh' ? 'en' : 'zh');
  };

  // Tactile pop-spin when the user toggles Light/Dark theme
  useLayoutEffect(() => {
    if (!animateThemeRef.current) return;
    animateThemeRef.current = false;
    const el = themeGlyphRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { rotation: -45, scale: 0.72, opacity: 0.4 },
      {
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 0.26,
        ease: 'back.out(1.45)',
        clearProps: 'transform,opacity',
      }
    );
    return () => {
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform,opacity' });
    };
  }, [resolvedTheme]);

  // Crisp twist-pop when the user switches ZH/EN
  useLayoutEffect(() => {
    if (!animateLangRef.current) return;
    animateLangRef.current = false;
    const el = langGlyphRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { rotation: -50, scale: 0.78 },
      {
        rotation: 0,
        scale: 1,
        duration: 0.25,
        ease: 'back.out(1.45)',
        clearProps: 'transform',
      }
    );
    return () => {
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform,opacity' });
    };
  }, [lang]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(hash);
    }
  };

  // Hysteresis scroll threshold throttled to rAF prevents flicker and redundant state checks
  useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsIsland((prev) => (prev ? y > 16 : y > 44));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    syncScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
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

  const activeNavKey =
    route.view === 'chapter'
      ? `chapter-${route.chapterId}`
      : route.view === 'settings'
        ? 'none'
        : route.view;

  // Mount-only press feedback & genuine container-resize relayout (never kills active glides)
  useEffect(() => {
    const navEl = navRef.current;
    const pillEl = pillRef.current;
    if (!navEl || !pillEl) return;

    const unbindPress = bindLiquidPress(navEl, pillEl);
    const unobserve = observeLiquidContainer(navEl, () => {
      const activeLink = navEl.querySelector<HTMLAnchorElement>('.nav-link.is-active');
      if (!activeLink) return;
      const x = activeLink.offsetLeft;
      const width = activeLink.offsetWidth;
      prevXRef.current = x;
      animateLiquidSelector(
        pillEl,
        { x, width },
        { axis: 'x', distance: 0, direction: 1, immediate: true, contained: true }
      );
    });

    return () => {
      unbindPress();
      unobserve();
      gsap.killTweensOf(pillEl);
    };
  }, []);

  // Fluid FLIP liquid-glass droplet glide when active nav item changes
  useLayoutEffect(() => {
    const navEl = navRef.current;
    const pillEl = pillRef.current;
    if (!navEl || !pillEl) return;

    const langChanged = prevLangRef.current !== lang;
    prevLangRef.current = lang;

    const activeLink = navEl.querySelector<HTMLAnchorElement>('.nav-link.is-active');
    if (!activeLink) {
      pillEl.classList.remove('is-gliding');
      gsap.to(pillEl, { opacity: 0, duration: 0.16, overwrite: 'auto' });
      prevXRef.current = null;
      return;
    }

    const x = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;
    const prevX = prevXRef.current;
    const delta = prevX !== null ? x - prevX : 0;
    prevXRef.current = x;

    animateLiquidSelector(
      pillEl,
      { x, width },
      {
        axis: 'x',
        distance: Math.abs(delta),
        direction: delta >= 0 ? 1 : -1,
        immediate: !hasMeasuredRef.current || prevX === null || langChanged,
        contained: true,
      }
    );
    hasMeasuredRef.current = true;
  }, [activeNavKey, lang]);

  const themeActionLabel = resolvedTheme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark');

  return (
    <>
      <div className={`topbar-shell${isIsland ? ' is-island' : ''}`}>
        <div className="topbar-cluster">
          <LiquidGlass
            interactive
            variant="clear"
            className="topbar-pill topbar-brand-pill"
            contentClassName="topbar-pill-inner"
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
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="4.1" stroke="var(--accent-primary)" strokeWidth="1.7" />
              </svg>
              <span className="brand-text">{t('nav.brand')}</span>
            </a>
          </LiquidGlass>

          <LiquidGlass
            variant="clear"
            className="topbar-pill topbar-nav-pill"
            contentClassName="topbar-nav-inner"
          >
            <nav ref={navRef} className="topbar-nav" aria-label={t('nav.primaryAria')}>
              <span ref={pillRef} className="nav-glass-pill" aria-hidden="true" />
              {navItems.map((item) => {
                const chMatch = item.hash.match(/^#\/chapter\/(\d+)$/);
                const prefetchId = chMatch && isChapterId(chMatch[1]) ? chMatch[1] : null;
                return (
                  <a
                    key={item.hash}
                    href={item.hash}
                    title={item.title}
                    className={`nav-link${item.active ? ' is-active' : ''}`}
                    aria-current={item.active ? 'page' : undefined}
                    onPointerEnter={prefetchId ? () => preloadChapter(prefetchId) : undefined}
                    onFocus={prefetchId ? () => preloadChapter(prefetchId) : undefined}
                    onClick={(e) => handleLinkClick(e, item.hash)}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </LiquidGlass>

          <LiquidGlass
            interactive
            variant="clear"
            className="topbar-pill topbar-actions-pill"
            contentClassName="topbar-actions"
          >
            <button
              type="button"
              className="icon-btn"
              onClick={toggleQuickLang}
              title={t('nav.switchLang')}
              aria-label={t('nav.switchLang')}
            >
              <span ref={langGlyphRef} className="icon-btn-glyph" aria-hidden="true">
                <Globe size={13} />
              </span>
              <span>{lang === 'zh' ? '中' : 'EN'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleQuickTheme}
              title={themeActionLabel}
              aria-label={themeActionLabel}
            >
              <span ref={themeGlyphRef} className="icon-btn-glyph" aria-hidden="true">
                {resolvedTheme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </span>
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
          </LiquidGlass>
        </div>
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
});
