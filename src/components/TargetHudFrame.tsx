import React from 'react';
import { Crown, Skull, X } from 'lucide-react';
import { translateMobName } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { levelColorHex, ProjectedMobTag } from '../types/shaiya';

interface TargetMobFrameProps {
  mob: ProjectedMobTag;
  playerLevel: number;
  onAttack?: () => void;
  onClose: () => void;
}

export const TargetMobFrame: React.FC<TargetMobFrameProps> = ({
  mob,
  playerLevel,
  onAttack,
  onClose,
}) => {
  const { lang, t } = useI18n();
  const safeMax = Math.max(1, mob.maxHp);
  const hpPct = Math.max(0, Math.min(100, (mob.hp / safeMax) * 100));
  const lvlColor = mob.isBoss
    ? '#fbbf24'
    : mob.passive
      ? '#86efac'
      : levelColorHex(mob.level, playerLevel);
  const locName = translateMobName(mob.name, lang);

  return (
    <div className="pointer-events-auto relative w-[146px] h-[32px] lg:w-[166px] lg:h-[36px] select-none group">
      <img
        src="/shaiya/ui/hud/sprites/enemy_frame_bg.png"
        alt=""
        draggable={false}
        className="w-full h-full object-fill drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)]"
      />

      {/* Left Circular Orb Target Emblem */}
      <button
        type="button"
        onClick={onAttack}
        title={t('touch.attack')}
        className="absolute left-[4.2%] top-[10%] w-[19%] h-[78%] rounded-full flex items-center justify-center active:scale-95 transition-transform"
      >
        {mob.isBoss ? (
          <Crown className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#fbbf24] drop-shadow-[0_0_5px_rgba(251,191,36,0.9)]" />
        ) : (
          <Skull
            className="w-3 h-3 lg:w-3.5 lg:h-3.5 drop-shadow-[0_1px_2px_#000]"
            style={{ color: mob.passive ? '#86efac' : '#f87171' }}
          />
        )}
      </button>

      {/* Upper Notch: Clean Floating Mob Name + Tiny Close */}
      <div
        className="absolute flex items-center justify-between gap-1"
        style={{ left: '23.8%', right: '2.5%', top: '3%', height: '38%' }}
      >
        <span
          className="text-[8.5px] lg:text-[9.5px] font-bold truncate leading-none drop-shadow-[0_1px_2px_#000]"
          style={{ color: mob.isBoss ? '#fde68a' : lvlColor }}
          title={`${t('common.levelShort')}${mob.level} ${locName}`}
        >
          {locName}
        </span>
        <button
          type="button"
          data-no-drag="1"
          onClick={onClose}
          aria-label={t('world.targetPlayerClose')}
          className="shrink-0 p-[1px] text-[#cbb88d]/60 hover:text-white leading-none"
        >
          <X className="w-2.5 h-2.5" />
        </button>
      </div>

      {/* Narrow Enemy HP Bar Groove Only */}
      <div
        className="absolute overflow-hidden rounded-[2px]"
        style={{ left: '23.4%', top: '47.5%', width: '72.6%', height: '24.5%' }}
      >
        <div
          className="h-full overflow-hidden transition-[width] duration-150"
          style={{ width: `${hpPct}%` }}
        >
          <img
            src={
              mob.passive
                ? '/shaiya/ui/hud/sprites/exp_fill_green.png'
                : '/shaiya/ui/hud/sprites/enemy_hp_fill.png'
            }
            alt=""
            draggable={false}
            className="h-full object-fill max-w-none w-[106px] lg:w-[121px]"
          />
        </div>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[6px] lg:text-[6.5px] font-shaiya-num font-bold text-white drop-shadow-[0_1px_1px_#000] leading-none">
          {Math.max(0, Math.round(mob.hp)).toLocaleString()}/{Math.round(safeMax).toLocaleString()}
        </span>
      </div>
    </div>
  );
};
