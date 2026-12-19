import React, { useState, useEffect } from 'react';
import { Lock, RotateCcw, Unlock } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FactionId } from '../types/shaiya';
import { shaiyaClient } from '../net/shaiyaClient';
import { loadHudLocked, resetAllHudPositions, saveHudLocked } from './DraggableHudWidget';

interface GoddessBlessingBarProps {
  luzPoints: number;
  furiaPoints: number;
  playerFaction: FactionId;
}

export const GoddessBlessingBar: React.FC<GoddessBlessingBarProps> = ({
  luzPoints,
  furiaPoints,
  playerFaction,
}) => {
  const { lang, t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const total = Math.max(1, luzPoints + furiaPoints);
  const luzPct = Math.round((luzPoints / total) * 100);
  const furiaPct = 100 - luzPct;
  const leader: FactionId = luzPoints >= furiaPoints ? 'luz' : 'furia';
  const playerHasBuff = leader === playerFaction;

  const lightShort = lang === 'en' ? 'Light' : lang === 'ro' ? 'Lumină' : 'Luz';
  const furyShort = lang === 'en' ? 'Fury' : lang === 'ro' ? 'Furie' : 'Furia';

  return (
    <div className="pointer-events-auto relative flex flex-col items-center select-none">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        title={t('hud.blessingTitle', { luz: luzPct, furia: furiaPct })}
        className="relative flex items-center gap-1 group focus:outline-none cursor-pointer"
      >
        {/* Original Shaiya Goddess of Light Orb (-40%) */}
        <div
          className={`relative z-10 w-5 h-5 lg:w-6 lg:h-6 shrink-0 rounded-full transition-transform group-hover:scale-105 ${
            leader === 'luz' ? 'drop-shadow-[0_0_6px_rgba(96,165,250,0.75)]' : ''
          }`}
        >
          <img
            src="/shaiya/ui/hud/sprites/bless_orb_light.png"
            alt={lightShort}
            draggable={false}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Center Shaiya Twin-Dragon Blessing Gauge (-40%) */}
        <div className="relative flex flex-col items-center -mx-1.5 px-1.5">
          <div className="w-[94px] min-[480px]:w-[122px] lg:w-[155px] flex items-center justify-between gap-1 px-1 pb-[1px] text-[6.5px] lg:text-[7.5px] leading-none font-bold">
            <span className="font-shaiya-num text-[#93c5fd] drop-shadow-[0_1px_2px_#000] shrink-0">
              {lightShort} {luzPct}%
            </span>
            <span className="hidden min-[480px]:inline text-[#ffe28a] tracking-wide uppercase text-[6px] lg:text-[6.5px] truncate drop-shadow-[0_1px_2px_#000]">
              {t('hud.blessingLabel')}
            </span>
            <span className="font-shaiya-num text-[#fca5a5] drop-shadow-[0_1px_2px_#000] shrink-0">
              {furiaPct}% {furyShort}
            </span>
          </div>

          <div className="relative w-[94px] min-[480px]:w-[122px] lg:w-[155px] h-[10px] lg:h-[12px] flex items-center">
            {/* Dark Shaiya Metallic Frame Track */}
            <div className="relative w-full h-[7px] lg:h-[8px] rounded-[2px] bg-[#0e0b09] border border-[#7c653e] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_5px_rgba(0,0,0,0.8)] overflow-hidden flex">
              <div
                className="h-full overflow-hidden transition-[width] duration-300"
                style={{ width: `${luzPct}%` }}
              >
                <img
                  src="/shaiya/ui/hud/sprites/bless_fill_light.png"
                  alt=""
                  draggable={false}
                  className="w-full h-full object-fill"
                />
              </div>
              <div
                className="h-full overflow-hidden transition-[width] duration-300"
                style={{ width: `${furiaPct}%` }}
              >
                <img
                  src="/shaiya/ui/hud/sprites/bless_fill_fury.png"
                  alt=""
                  draggable={false}
                  className="w-full h-full object-fill"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 flex">
                {Array.from({ length: 10 }, (_, i) => (
                  <div key={i} className="flex-1 border-r border-black/35 last:border-r-0" />
                ))}
              </div>
            </div>

            {/* Original Shaiya Twin-Dragon Center Crest (-40%) */}
            <img
              src="/shaiya/ui/hud/sprites/bless_dragon_center.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[13px] lg:h-[16px] w-auto object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
            />
          </div>
        </div>

        {/* Original Shaiya Goddess of Fury Orb (-40%) */}
        <div
          className={`relative z-10 w-5 h-5 lg:w-6 lg:h-6 shrink-0 rounded-full transition-transform group-hover:scale-105 ${
            leader === 'furia' ? 'drop-shadow-[0_0_6px_rgba(248,113,113,0.75)]' : ''
          }`}
        >
          <img
            src="/shaiya/ui/hud/sprites/bless_orb_fury.png"
            alt={furyShort}
            draggable={false}
            className="w-full h-full object-contain"
          />
        </div>
      </button>

      {expanded && (
        <div className="absolute top-full mt-1 w-[250px] p-2 rounded shaiya-pc-frame text-[10.5px] space-y-1 z-50 shadow-xl">
          <div className="font-semibold text-[#fde68a] flex items-center justify-between border-b border-[#4f3e22] pb-0.5">
            <span>{t('hud.blessingLabel')}</span>
            <span className={playerHasBuff ? 'text-[#4ade80]' : 'text-[#fca5a5]'}>
              {playerHasBuff ? t('common.on') : t('common.off')}
            </span>
          </div>
          <div className="flex justify-between text-[#bae6fd]">
            <span>{t('map.faction.luz')}:</span>
            <span className="font-shaiya-num">{luzPoints.toLocaleString()} {t('common.pointsShort')} ({luzPct}%)</span>
          </div>
          <div className="flex justify-between text-[#fecaca]">
            <span>{t('map.faction.furia')}:</span>
            <span className="font-shaiya-num">{furiaPoints.toLocaleString()} {t('common.pointsShort')} ({furiaPct}%)</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface ExpProgressBarProps {
  exp: number;
  maxExp: number;
  level: number;
}

export const ExpProgressBar: React.FC<ExpProgressBarProps> = ({ exp, maxExp, level }) => {
  const { t } = useI18n();
  const safeMax = Math.max(1, maxExp);
  const pct = Math.max(0, Math.min(100, (exp / safeMax) * 100));

  return (
    <div className="pointer-events-auto w-full select-none">
      {/* Original Shaiya 3-Piece Dragon Frame (keeps caps & central dragons unstretched!) */}
      <div className="relative w-full h-[26px] lg:h-[30px] flex items-end">
        {/* Seamless horizontal track tile */}
        <div
          className="absolute inset-y-0 left-[22px] right-[22px] bg-repeat-x"
          style={{
            backgroundImage: "url('/shaiya/ui/hud/sprites/exp_track_tile.png')",
            backgroundSize: 'auto 100%',
          }}
        />

        {/* EXP Gold Texture Fill inside track bounds (bottom 15..28px) */}
        <div
          className="absolute left-[26px] right-[26px] bottom-[2px] h-[11px] lg:h-[13px] overflow-hidden rounded-[2px]"
        >
          <div
            className="h-full overflow-hidden transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          >
            <img
              src="/shaiya/ui/hud/sprites/exp_fill_gold.png"
              alt=""
              draggable={false}
              className="w-full h-full object-fill"
            />
          </div>
          {/* Classic 10 Shaiya segments */}
          <div className="pointer-events-none absolute inset-0 flex">
            {Array.from({ length: 10 }, (_, idx) => (
              <div
                key={idx}
                className="flex-1 border-r border-[#d4af59]/45 last:border-r-0 relative"
              >
                <div className="absolute inset-y-0 left-1/2 w-[1px] bg-black/35" />
              </div>
            ))}
          </div>
        </div>

        {/* Left Amber Gem Dragon Cap */}
        <img
          src="/shaiya/ui/hud/sprites/exp_left_cap.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute left-0 bottom-0 h-full w-auto object-contain z-10"
        />

        {/* Center Twin Dragon Ornament */}
        <img
          src="/shaiya/ui/hud/sprites/exp_center_dragon.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 h-full w-auto object-contain z-10 opacity-90"
        />

        {/* Right Amber Gem Dragon Cap */}
        <img
          src="/shaiya/ui/hud/sprites/exp_right_cap.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute right-0 bottom-0 h-full w-auto object-contain z-10"
        />

        {/* Crisp Centered EXP Readout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[2px] h-[11px] lg:h-[13px] z-20 flex items-center justify-center px-8 text-[8.5px] lg:text-[9.5px] font-shaiya-num font-bold text-[#fff9e6] drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
          {t('hud.expLabel')} {exp.toLocaleString()} / {safeMax.toLocaleString()} ({pct.toFixed(2)}%) · {t('common.levelShort')}{level}
        </div>
      </div>
    </div>
  );
};

export const HudLayoutToolbar: React.FC<{ onResetAll?: () => void }> = ({ onResetAll }) => {
  const { lang } = useI18n();
  const [locked, setLocked] = useState<boolean>(() => loadHudLocked());

  useEffect(() => {
    const onSync = () => setLocked(loadHudLocked());
    window.addEventListener('shaiya:hud-sync', onSync);
    return () => window.removeEventListener('shaiya:hud-sync', onSync);
  }, []);

  const toggleLock = () => {
    const next = !locked;
    setLocked(next);
    saveHudLocked(next);
  };

  return (
    <div className="pointer-events-auto flex items-center gap-0.5 shaiya-pc-frame rounded px-1 py-0.5 shadow-md">
      <button
        type="button"
        onClick={toggleLock}
        title={
          locked
            ? lang === 'en'
              ? 'Unlock all HUD bars to move them'
              : 'Desbloquear todas las barras del HUD para moverlas'
            : lang === 'en'
              ? 'Lock all HUD bar positions'
              : 'Bloquear posición de todas las barras del HUD'
        }
        className={`h-5 px-1.5 flex items-center gap-1 rounded-sm text-[9.5px] font-semibold transition-colors ${
          locked
            ? 'bg-[#422006]/85 text-[#fbbf24] hover:bg-[#5c2d09]'
            : 'bg-[#143321]/85 text-[#86efac] hover:bg-[#1a452c]'
        }`}
      >
        {locked ? <Lock className="w-2.5 h-2.5 shrink-0" /> : <Unlock className="w-2.5 h-2.5 shrink-0" />}
        <span className="hidden sm:inline whitespace-nowrap">
          {locked
            ? lang === 'en'
              ? 'Locked'
              : 'Bloqueado'
            : lang === 'en'
              ? 'Move HUD'
              : 'Mover HUD'}
        </span>
      </button>
      <button
        type="button"
        onClick={() => {
          resetAllHudPositions();
          onResetAll?.();
        }}
        title={lang === 'en' ? 'Reset all HUD bar positions' : 'Restaurar posición original de todas las barras'}
        className="w-5 h-5 flex items-center justify-center rounded-sm text-[#e5cfa0] hover:bg-[#3a2d19] hover:text-white"
      >
        <RotateCcw className="w-2.5 h-2.5" />
      </button>
    </div>
  );
};

export const ServerStatusButton: React.FC = () => {
  const { lang } = useI18n();
  const [online, setOnline] = useState(shaiyaClient.online);
  useEffect(() => {
    const timer = window.setInterval(() => {
      setOnline(shaiyaClient.online);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        if (!shaiyaClient.online && shaiyaClient.hasActiveSession) {
          shaiyaClient.enterWorld('srv-1').catch(() => {});
        }
      }}
      title={online ? (lang === 'en' ? 'Server Connected (Online)' : lang === 'ro' ? 'Server Conectat (Online)' : 'Servidor Conectado (Online)') : (lang === 'en' ? 'Server Disconnected (Server Off) - Click to reconnect' : lang === 'ro' ? 'Server Deconectat (Server Off) - Apasă pentru reconectare' : 'Servidor Desconectado (Server Off) - Haz clic para reconectar')}
      className={`flex items-center gap-1 px-1.5 py-[1px] rounded-[2px] border text-[7px] lg:text-[7.5px] font-semibold leading-tight transition-all shadow pointer-events-auto whitespace-nowrap ${
        online
          ? 'bg-[#0f291e]/92 border-[#10b981] text-[#34d399] hover:border-[#34d399]'
          : 'bg-[#2b1111]/92 border-[#ef4444] text-[#f87171] hover:border-[#f87171]'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${online ? 'bg-[#10b981] shadow-[0_0_5px_#10b981]' : 'bg-[#ef4444] shadow-[0_0_5px_#ef4444]'}`} />
      <span>{online ? 'Server On' : 'Server Off'}</span>
    </button>
  );
};
