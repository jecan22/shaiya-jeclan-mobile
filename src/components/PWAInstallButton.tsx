import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { useI18n } from '../i18n/I18nContext';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { t } = useI18n();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        title={t('hud.pwaInstallTitle')}
        className={`shaiya-btn rounded font-semibold flex items-center gap-1.5 ${
          compact ? 'min-h-[36px] px-2.5 text-[11px]' : 'min-h-[42px] px-4 text-xs'
        }`}
      >
        <span>⬇</span>
        <span>{t('hud.pwaInstall')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          title={t('hud.pwaInstallTitle')}
          className={`shaiya-btn rounded font-semibold ${
            compact ? 'min-h-[36px] px-2.5 text-[11px]' : 'min-h-[42px] px-3.5 text-xs'
          }`}
        >
          {t('hud.pwaInstall')}
        </button>

        {showGuide && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-sm shaiya-panel rounded-md p-4 space-y-3">
              <h3 className="font-shaiya-title text-sm font-bold text-[#f6d57a]">
                {t('hud.pwaModalTitle')}
              </h3>
              <p className="text-xs text-[#ded2b6] leading-relaxed">
                1. {t('hud.pwaStep1')}<br />
                2. {t('hud.pwaStep2')}<br />
                3. {t('hud.pwaStep3')}
              </p>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[40px] rounded shaiya-btn text-xs font-semibold"
              >
                {t('hud.pwaGotIt')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const { t } = useI18n();
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-[60] pointer-events-none px-3 py-1 rounded bg-[#78350f]/95 border border-[#f59e0b] text-[11px] font-medium text-[#fef3c7] shadow">
      {t('hud.offlineTitle')}
    </div>
  );
};
