import React, { useRef, useState } from 'react';
import { Armchair, Crosshair, Settings, Swords } from 'lucide-react';
import { translateItemName } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';

export const TouchJoystickPad: React.FC<{
  joystickRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ joystickRef }) => {
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const padRef = useRef<HTMLDivElement | null>(null);
  const pointerIdRef = useRef<number | null>(null);

  const updateStick = (clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const r = rect.width * 0.42;
    let dx = (clientX - cx) / r;
    let dy = (clientY - cy) / r;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    joystickRef.current.x = dx;
    // Screen Y grows downward; forward movement expects +1 when pushing UP
    joystickRef.current.y = -dy;
    setKnob({ x: dx, y: dy });
  };

  const resetStick = () => {
    pointerIdRef.current = null;
    joystickRef.current.x = 0;
    joystickRef.current.y = 0;
    setKnob({ x: 0, y: 0 });
  };

  return (
    <div
      ref={padRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        pointerIdRef.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateStick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        updateStick(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (pointerIdRef.current === e.pointerId) resetStick();
      }}
      onPointerCancel={resetStick}
      className="pointer-events-auto relative w-[74px] h-[74px] min-[420px]:w-20 min-[420px]:h-20 lg:w-24 lg:h-24 rounded-full border-2 border-[#e6be69]/70 bg-[#e6be69]/18 touch-none flex items-center justify-center shrink-0"
    >
      <span className="absolute top-1 text-[7.5px] lg:text-[9px] text-[#e6be69]/85">▲</span>
      <span className="absolute bottom-1 text-[7.5px] lg:text-[9px] text-[#e6be69]/85">▼</span>
      <span className="absolute left-1 text-[7.5px] lg:text-[9px] text-[#e6be69]/85">◀</span>
      <span className="absolute right-1 text-[7.5px] lg:text-[9px] text-[#e6be69]/85">▶</span>
      <div
        className="w-[40%] h-[40%] rounded-full bg-[#e6be69]/75 border border-[#fff1c2]/80 shadow-md"
        style={{
          transform: `translate(${knob.x * 65}%, ${knob.y * 65}%)`,
        }}
      />
    </div>
  );
};

export interface FloatingJoystickState {
  active: boolean;
  centerX: number;
  centerY: number;
  knobX: number;
  knobY: number;
}

export const FloatingJoystickWheel: React.FC<{ state: FloatingJoystickState }> = ({ state }) => {
  if (!state.active) return null;
  return (
    <div
      style={{
        left: `${state.centerX}px`,
        top: `${state.centerY}px`,
        transform: 'translate(-50%, -50%)',
      }}
      className="pointer-events-none fixed z-30 flex items-center justify-center"
    >
      <div
        className="w-11 h-11 rounded-full bg-[#f6d57a]/22 border border-[#fff3c4]/45 shadow-[0_0_14px_rgba(244,197,83,0.18)]"
        style={{
          transform: `translate(${state.knobX * 36}px, ${state.knobY * 36}px)`,
        }}
      />
    </div>
  );
};

export const TouchActionCluster: React.FC<{
  onAttack: () => void;
  onAutoCombatToggle: () => void;
  onOpenAutoCombatConfig: () => void;
  autoCombatActive: boolean;
  autoCombatDisabled?: boolean;
  autoSkillCount?: number;
  autoHealCount?: number;
  onSit: () => void;
  onNextTarget: () => void;
}> = ({
  onAttack,
  onAutoCombatToggle,
  onOpenAutoCombatConfig,
  autoCombatActive,
  autoCombatDisabled = false,
  autoSkillCount = 0,
  autoHealCount = 0,
  onSit,
  onNextTarget,
}) => {
  const { t } = useI18n();
  return (
    <div className="pointer-events-auto relative w-[96px] h-[94px] min-[420px]:w-[104px] min-[420px]:h-[102px] lg:w-[116px] lg:h-[114px] shrink-0">
      {/* Round Green Auto-Attack button (placed in the upper-right slot next to Atacar) */}
      <button
        type="button"
        onClick={onAutoCombatToggle}
        disabled={autoCombatDisabled}
        aria-pressed={autoCombatActive}
        title={
          autoCombatActive
            ? t('touch.autoOnTitle')
            : `${t('touch.autoOffTitle')} (${autoSkillCount}⚔ · ${autoHealCount}✚)`
        }
        className={`absolute right-0.5 bottom-[46px] min-[420px]:bottom-[50px] lg:bottom-[58px] w-[36px] h-[36px] min-[420px]:w-[38px] min-[420px]:h-[38px] lg:w-[42px] lg:h-[42px] rounded-full flex flex-col items-center justify-center shadow-lg transition-all active:scale-95 ${
          autoCombatDisabled
            ? 'opacity-55 cursor-not-allowed bg-[#163823]/85 border border-[#2f6e45] text-[#9ec4ac]'
            : autoCombatActive
              ? 'bg-gradient-to-b from-[#22c55e] to-[#15803d] border-2 border-[#bbf7d0] text-white shadow-[0_0_16px_rgba(74,222,128,0.75)]'
              : 'bg-gradient-to-b from-[#1f6d3a] to-[#114222] border border-[#4ade80]/85 text-[#dcfce7] hover:border-[#86efac] shadow-[0_2px_10px_rgba(22,163,74,0.35)]'
        }`}
      >
        <span className="relative flex items-center justify-center">
          <Swords className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
          {autoCombatActive && (
            <span className="absolute -top-0.5 -right-1 w-1.5 h-1.5 rounded-full bg-[#fef08a] animate-ping" />
          )}
        </span>
        <span className="text-[6.5px] lg:text-[7.5px] leading-none font-bold mt-[1px]">{t('touch.autoBtn')}</span>
      </button>

      {/* Compact Auto-Attack Config Gear tucked on upper-right rim */}
      <button
        type="button"
        onClick={onOpenAutoCombatConfig}
        title={t('touch.autoConfigTitle')}
        className="absolute right-0 bottom-[76px] min-[420px]:bottom-[82px] lg:bottom-[94px] w-[16px] h-[16px] lg:w-[18px] lg:h-[18px] rounded-full bg-[#1b1610]/95 border border-[#8e6f38] text-[#f2ca68] hover:border-[#fde047] flex items-center justify-center shadow active:scale-95 z-10"
      >
        <Settings className="w-2.5 h-2.5" />
      </button>

      {/* Round compact Atacar button (raised upper-left diagonal position) */}
      <button
        type="button"
        onClick={onAttack}
        title={t('touch.attackTitle')}
        className="absolute right-[44px] min-[420px]:right-[48px] lg:right-[54px] bottom-[44px] min-[420px]:bottom-[48px] lg:bottom-[56px] w-[46px] h-[46px] min-[420px]:w-[50px] min-[420px]:h-[50px] lg:w-[56px] lg:h-[56px] rounded-full bg-gradient-to-b from-[#9c2b22] to-[#5d1510] border-2 border-[#e8b85b] text-[#fff3d6] flex flex-col items-center justify-center shadow-lg active:scale-95"
      >
        <Swords className="w-4 h-4 lg:w-5 lg:h-5" />
        <span className="text-[7.5px] lg:text-[8.5px] leading-none font-bold mt-0.5">{t('touch.attack')}</span>
      </button>

      {/* Objetivo (bottom-left of Sentar) */}
      <button
        type="button"
        onClick={onNextTarget}
        title={t('touch.interactTitle')}
        className="absolute bottom-0.5 right-[48px] min-[420px]:right-[52px] lg:right-[60px] w-[34px] h-[34px] min-[420px]:w-[36px] min-[420px]:h-[36px] lg:w-[40px] lg:h-[40px] rounded-full bg-[#1b1610]/88 border border-[#8e6f38] text-[#f5df9c] flex flex-col items-center justify-center shadow active:scale-95"
      >
        <Crosshair className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
        <span className="text-[6.5px] lg:text-[7.5px] leading-none font-medium">{t('touch.interact')}</span>
      </button>

      {/* Sentar (bottom-right corner) */}
      <button
        type="button"
        onClick={onSit}
        title={t('touch.sitTitle')}
        className="absolute bottom-0.5 right-0.5 w-[36px] h-[36px] min-[420px]:w-[38px] min-[420px]:h-[38px] lg:w-[42px] lg:h-[42px] rounded-full bg-[#1b1610]/88 border border-[#8e6f38] text-[#f5df9c] flex flex-col items-center justify-center shadow active:scale-95"
      >
        <Armchair className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
        <span className="text-[6.5px] lg:text-[7.5px] leading-none font-medium">{t('touch.sit')}</span>
      </button>
    </div>
  );
};

export const MountToggleButton: React.FC<{
  mounted: boolean;
  hasMount: boolean;
  mountName?: string;
  disabled?: boolean;
  onToggle: () => void;
}> = ({ mounted, hasMount, mountName, disabled, onToggle }) => {
  const { lang, t } = useI18n();
  const locMount = mountName ? translateItemName(mountName, lang) : '';
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      title={
        locMount
          ? `${locMount} · ${mounted ? t('touch.mountOnTitle') : t('touch.mountOffTitle')}`
          : hasMount
            ? (mounted ? t('touch.mountOnTitle') : t('touch.mountOffTitle'))
            : t('msg.noMountEquipped')
      }
      className={`pointer-events-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full border shadow-lg transition-all active:scale-95 ${
        disabled
          ? 'opacity-50 cursor-not-allowed bg-[#181410]/85 border-[#4b3e28] text-[#9b8c6e]'
          : mounted
            ? 'bg-gradient-to-b from-[#3f2c12] to-[#23180a] border-[#fde047] text-[#fef08a] shadow-[0_0_12px_rgba(253,224,71,0.45)]'
            : 'bg-[#191510]/90 border-[#8e6f38] text-[#e7d4a6] hover:border-[#e6be69]'
      }`}
    >
      {/* Stylized Mount Crest SVG */}
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 17c1-4 3-7 6-9l3-3 3 2-1.5 2.5 2.5 2.5-2 2-3.5-1.5L11 16v3H7v-2H5Z" />
        <path d="M16 14v5" />
      </svg>
      <div className="flex items-center gap-1 text-[9.5px] lg:text-[10.5px] leading-none font-semibold">
        <span>{t('touch.mountBtn')}</span>
        <span
          className={`px-1 py-0.5 rounded text-[8px] font-bold tracking-wide ${
            mounted
              ? 'bg-[#22c55e]/25 text-[#4ade80] border border-[#4ade80]/60'
              : hasMount
                ? 'bg-[#33291b] text-[#d6c294] border border-[#6e562b]'
                : 'bg-[#2a1717] text-[#fca5a5] border border-[#7f1d1d]'
          }`}
        >
          {mounted ? t('common.on') : t('common.off')}
        </span>
      </div>
    </button>
  );
};

export const AutoCombatToggleControl: React.FC<{
  active: boolean;
  statusLabel?: string;
  skillCount: number;
  healCount: number;
  disabled?: boolean;
  onToggle: () => void;
  onOpenConfig: () => void;
}> = ({ active, statusLabel, skillCount, healCount, disabled, onToggle, onOpenConfig }) => {
  const { t } = useI18n();
  return (
    <div className="pointer-events-auto flex items-center gap-0.5">
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        title={
          active
            ? t('touch.autoOnTitle')
            : `${t('touch.autoOffTitle')} (${skillCount}⚔ · ${healCount}✚)`
        }
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-l-full border shadow-lg transition-all active:scale-95 ${
          disabled
            ? 'opacity-50 cursor-not-allowed bg-[#181410]/85 border-[#4b3e28] text-[#9b8c6e]'
            : active
              ? 'bg-gradient-to-b from-[#173f28] to-[#0d2417] border-[#4ade80] text-[#dcfce7] shadow-[0_0_14px_rgba(74,222,128,0.45)]'
              : 'bg-[#191510]/90 border-[#8e6f38] text-[#e7d4a6] hover:border-[#e6be69]'
        }`}
      >
        <span className="relative flex items-center justify-center shrink-0">
          <Swords className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          {active && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#4ade80] animate-ping" />
          )}
        </span>
        <div className="flex items-center gap-1 text-[9.5px] lg:text-[10.5px] leading-none font-semibold">
          <span>{active && statusLabel ? statusLabel : t('touch.autoBtn')}</span>
          <span
            className={`px-1 py-0.5 rounded text-[8px] font-bold tracking-wide ${
              active
                ? 'bg-[#22c55e]/25 text-[#4ade80] border border-[#4ade80]/60'
                : 'bg-[#33291b] text-[#d6c294] border border-[#6e562b]'
            }`}
          >
            {active ? t('common.on') : t('common.off')}
          </span>
        </div>
      </button>
      <button
        type="button"
        onClick={onOpenConfig}
        title={t('touch.autoConfigTitle')}
        className="flex items-center justify-center px-2 py-1 min-h-[26px] lg:min-h-[28px] rounded-r-full border border-l-0 border-[#8e6f38] bg-[#211a11]/92 text-[#f2ca68] hover:bg-[#312618] hover:border-[#e6be69] shadow-lg active:scale-95"
      >
        <Settings className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
