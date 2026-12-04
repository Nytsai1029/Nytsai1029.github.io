import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Download, HardDrive, Monitor, Moon, Sun, Trash2, Upload } from 'lucide-react';
import gsap from 'gsap';
import {
  formatBytes,
  LOCAL_STORAGE_QUOTA_BYTES,
  useStorage,
} from '../../context/StorageContext';
import { useI18n } from '../../context/I18nContext';
import type { Locale, ThemeMode } from '../../types/chemistry';
import { animateLiquidSelector, bindLiquidPress, observeLiquidContainer } from '../common/liquidSelector';

interface FluidSegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

function FluidSegmentedControl<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
  layoutKey,
}: {
  ariaLabel: string;
  value: T;
  options: FluidSegmentedOption<T>[];
  onChange: (next: T) => void;
  layoutKey: string;
}) {
  const groupRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const readyRef = useRef(false);
  const prevXRef = useRef<number | null>(null);
  const prevLayoutKeyRef = useRef(layoutKey);

  useEffect(() => {
    const groupEl = groupRef.current;
    const indEl = indicatorRef.current;
    if (!groupEl || !indEl) return;

    const unbindPress = bindLiquidPress(groupEl, indEl);
    const unobserve = observeLiquidContainer(groupEl, () => {
      const activeBtn = groupEl.querySelector<HTMLButtonElement>('.segmented-btn.is-active');
      if (!activeBtn) return;
      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop;
      const width = activeBtn.offsetWidth;
      const height = activeBtn.offsetHeight;
      prevXRef.current = x;
      animateLiquidSelector(
        indEl,
        { x, y, width, height },
        { axis: 'x', distance: 0, direction: 1, immediate: true }
      );
    });

    return () => {
      unbindPress();
      unobserve();
      gsap.killTweensOf(indEl);
    };
  }, []);

  useLayoutEffect(() => {
    const groupEl = groupRef.current;
    const indEl = indicatorRef.current;
    if (!groupEl || !indEl) return;

    const layoutChanged = prevLayoutKeyRef.current !== layoutKey;
    prevLayoutKeyRef.current = layoutKey;

    const activeBtn = groupEl.querySelector<HTMLButtonElement>('.segmented-btn.is-active');
    if (!activeBtn) {
      gsap.set(indEl, { opacity: 0 });
      prevXRef.current = null;
      return;
    }

    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const width = activeBtn.offsetWidth;
    const height = activeBtn.offsetHeight;
    const prevX = prevXRef.current;
    const delta = prevX !== null ? x - prevX : 0;
    prevXRef.current = x;

    animateLiquidSelector(
      indEl,
      { x, y, width, height },
      {
        axis: 'x',
        distance: Math.abs(delta),
        direction: delta >= 0 ? 1 : -1,
        immediate: !readyRef.current || prevX === null || layoutChanged,
      }
    );
    readyRef.current = true;
  }, [value, layoutKey]);

  return (
    <div ref={groupRef} className="segmented-control has-indicator" role="group" aria-label={ariaLabel}>
      <span ref={indicatorRef} className="segmented-indicator" aria-hidden="true" />
      {options.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={value === item.value}
          className={`segmented-btn${value === item.value ? ' is-active' : ''}`}
          onClick={() => onChange(item.value)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

const CAT_COLORS = [
  'var(--accent-energetics)',
  'var(--accent-equilibrium)',
  'var(--accent-organic)',
  'var(--accent-energetics-cool)',
];

interface SettingsPanelProps {
  defaultExpanded?: boolean;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ defaultExpanded = true }) => {
  const { t } = useI18n();
  const {
    storageAllowed,
    setStorageAllowed,
    theme,
    setTheme,
    lang,
    setLang,
    categoryStats,
    totalBytes,
    originEstimate,
    refreshOriginEstimate,
    exportBackupJson,
    importBackupJson,
    clearStudyData,
  } = useStorage();

  useEffect(() => {
    refreshOriginEstimate();
  }, [refreshOriginEstimate, storageAllowed, totalBytes]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const statusTimerRef = useRef<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(defaultExpanded);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const pct = Math.min(100, (totalBytes / LOCAL_STORAGE_QUOTA_BYTES) * 100);
  const pctStr = pct < 0.01 && totalBytes > 0 ? '<0.01' : pct.toFixed(2);

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `a2-chemistry-9701-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importBackupJson(String(reader.result ?? ''));
      setStatusMsg(ok ? t('settings.importOk') : t('settings.importErr'));
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      statusTimerRef.current = window.setTimeout(() => setStatusMsg(null), 3200);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmClear = () => {
    clearStudyData();
    setConfirmingClear(false);
  };

  const themes: { value: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: t('settings.themeLight'), icon: <Sun size={14} aria-hidden="true" /> },
    { value: 'dark', label: t('settings.themeDark'), icon: <Moon size={14} aria-hidden="true" /> },
    { value: 'system', label: t('settings.themeSystem'), icon: <Monitor size={14} aria-hidden="true" /> },
  ];

  const langs: { value: Locale; label: string }[] = [
    { value: 'zh', label: t('settings.langZh') },
    { value: 'en', label: t('settings.langEn') },
  ];

  return (
    <div className="settings-list">
      {/* Appearance */}
      <div className="settings-row">
        <div className="settings-row-info">
          <h3 className="settings-row-title">{t('settings.themeTitle')}</h3>
          <p className="settings-row-desc">{t('settings.themeDesc')}</p>
        </div>
        <FluidSegmentedControl
          ariaLabel={t('settings.themeTitle')}
          value={theme}
          options={themes}
          onChange={setTheme}
          layoutKey={lang}
        />
      </div>

      {/* Language */}
      <div className="settings-row">
        <div className="settings-row-info">
          <h3 className="settings-row-title">{t('settings.langTitle')}</h3>
          <p className="settings-row-desc">{t('settings.langDesc')}</p>
        </div>
        <FluidSegmentedControl
          ariaLabel={t('settings.langTitle')}
          value={lang}
          options={langs}
          onChange={setLang}
          layoutKey={lang}
        />
      </div>

      {/* Browser Storage & Detailed Breakdown */}
      <div className="settings-row is-column">
        <div className="settings-row-top">
          <div className="settings-row-info">
            <h3 className="settings-row-title">
              <HardDrive size={16} aria-hidden="true" />
              <span>{t('settings.storageTitle')}</span>
            </h3>
            <p className="settings-row-desc">{t('settings.storageDesc')}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink-secondary)' }}>
              {t('settings.storageAllow')}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={storageAllowed}
              aria-label={t('settings.storageAllow')}
              className={`switch-btn${storageAllowed ? ' is-on' : ''}`}
              onClick={() => setStorageAllowed(!storageAllowed)}
            />
          </div>
        </div>

        <div className="storage-bar-wrap">
          <div className="storage-bar-meta">
            <span>
              {storageAllowed
                ? t('settings.storageTotal', { used: formatBytes(totalBytes), pct: pctStr })
                : t('settings.storageDisabledHint')}
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '4px 8px', fontSize: '12px' }}
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((o) => !o)}
            >
              <span>{detailsOpen ? t('settings.hideDetails') : t('settings.showDetails')}</span>
              {detailsOpen ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
            </button>
          </div>

          <div className="storage-bar-track" aria-hidden="true">
            {categoryStats.map((cat, idx) => {
              const widthPct = totalBytes > 0 ? Math.max((cat.bytes / totalBytes) * Math.max(pct, 6), 0) : 0;
              return (
                <div
                  key={cat.key}
                  className="storage-seg"
                  style={{
                    width: storageAllowed ? `${widthPct}%` : '0%',
                    backgroundColor: CAT_COLORS[idx % CAT_COLORS.length],
                  }}
                />
              );
            })}
          </div>
        </div>

        {detailsOpen && (
          <div className="storage-details-block">
            <div style={{ overflowX: 'auto' }}>
              <table className="storage-table">
                <thead>
                  <tr>
                    <th>{t('settings.storageColCat')}</th>
                    <th>{t('settings.storageColKey')}</th>
                    <th style={{ textAlign: 'right' }}>{t('settings.storageColItems')}</th>
                    <th style={{ textAlign: 'right' }}>{t('settings.storageColSize')}</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryStats.map((cat, idx) => (
                    <tr key={cat.key}>
                      <td>
                        <span
                          className="storage-dot"
                          style={{ backgroundColor: CAT_COLORS[idx % CAT_COLORS.length] }}
                        />
                        {t(cat.labelKey)}
                      </td>
                      <td className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                        {cat.key}
                      </td>
                      <td className="num">{cat.itemCount}</td>
                      <td className="num">{formatBytes(cat.bytes)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {originEstimate && originEstimate.quota && (
              <div className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                {t('settings.originEstimate', {
                  usage: formatBytes(originEstimate.usage ?? 0),
                  quota: formatBytes(originEstimate.quota),
                })}
              </div>
            )}

            <div className="settings-actions">
              <button type="button" className="btn" onClick={handleExport}>
                <Download size={14} aria-hidden="true" />
                <span>{t('settings.export')}</span>
              </button>
              <button type="button" className="btn" onClick={() => fileInputRef.current?.click()}>
                <Upload size={14} aria-hidden="true" />
                <span>{t('settings.import')}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
              {!confirmingClear ? (
                <button type="button" className="btn btn-danger" onClick={() => setConfirmingClear(true)}>
                  <Trash2 size={14} aria-hidden="true" />
                  <span>{t('settings.clear')}</span>
                </button>
              ) : (
                <div
                  role="alertdialog"
                  aria-label={t('settings.clearConfirm')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                    padding: '6px 10px',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--accent-err)',
                    background: 'var(--accent-err-soft)',
                  }}
                >
                  <span style={{ fontSize: '12.5px', color: 'var(--ink)' }}>{t('settings.clearConfirm')}</span>
                  <button type="button" className="btn btn-danger" onClick={handleConfirmClear}>
                    {t('settings.confirmClearBtn')}
                  </button>
                  <button type="button" className="btn" onClick={() => setConfirmingClear(false)}>
                    {t('settings.cancel')}
                  </button>
                </div>
              )}
              {statusMsg && (
                <span
                  role="status"
                  aria-live="polite"
                  style={{ fontSize: '13px', color: 'var(--accent-primary)', alignSelf: 'center', marginLeft: 4 }}
                >
                  {statusMsg}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
