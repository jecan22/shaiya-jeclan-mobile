import React from 'react';
import { translateClassName, translateRaceLabel } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { getPvpRankInfo } from '../shaiya/pvpRanks';
import { CharacterPrefix, PlayerStats } from '../types/shaiya';

interface PlayerHudFrameProps {
  player: PlayerStats;
  prefix?: CharacterPrefix;
  onClickPortrait: () => void;
}

function normalizeClassKey(className: string): string {
  return className
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function resolveRaceAndFaction(prefix?: CharacterPrefix, classKey?: string): {
  raceLabel: string;
  isFury: boolean;
} {
  if (prefix) {
    if (prefix.startsWith('el')) return { raceLabel: prefix[2] === 'w' ? 'Elfa' : 'Elfo', isFury: false };
    if (prefix.startsWith('hu')) return { raceLabel: prefix[2] === 'w' ? 'Humana' : 'Humano', isFury: false };
    if (prefix.startsWith('de')) return { raceLabel: 'Deatheater', isFury: true };
    if (prefix.startsWith('vi')) return { raceLabel: 'Vail', isFury: true };
  }
  const furyClasses = ['guerrero', 'guardian', 'asesino', 'cazador', 'pagano', 'oraculo'];
  if (classKey && furyClasses.some((c) => classKey.includes(c))) {
    const vail =
      classKey.includes('pagano') ||
      classKey.includes('oraculo') ||
      classKey.includes('asesino') ||
      classKey.includes('assassin');
    return { raceLabel: vail ? 'Vail' : 'Deatheater', isFury: true };
  }
  const elf = classKey ? classKey.includes('mago') || classKey.includes('ranger') || classKey.includes('arquero') : true;
  return { raceLabel: elf ? 'Elfo' : 'Humano', isFury: false };
}

function resolveClassOrbSprite(classKey: string): string {
  if (classKey.includes('mago') || classKey.includes('mage') || classKey.includes('pagano') || classKey.includes('pagan')) {
    return '/shaiya/ui/hud/sprites/class_orb_mage.png';
  }
  if (classKey.includes('defensor') || classKey.includes('defender') || classKey.includes('guardian')) {
    return '/shaiya/ui/hud/sprites/class_orb_defender.png';
  }
  if (classKey.includes('curandero') || classKey.includes('priest') || classKey.includes('oraculo') || classKey.includes('oracle')) {
    return '/shaiya/ui/hud/sprites/class_orb_priest.png';
  }
  if (classKey.includes('ranger') || classKey.includes('asesino') || classKey.includes('assassin')) {
    return '/shaiya/ui/hud/sprites/class_orb_ranger.png';
  }
  if (classKey.includes('arquero') || classKey.includes('archer') || classKey.includes('cazador') || classKey.includes('hunter')) {
    return '/shaiya/ui/hud/sprites/class_orb_archer.png';
  }
  return '/shaiya/ui/hud/sprites/class_orb_fighter.png';
}

export const PlayerHudFrame: React.FC<PlayerHudFrameProps> = ({
  player,
  prefix,
  onClickPortrait,
}) => {
  const { lang, t } = useI18n();
  const hpPct = Math.max(0, Math.min(100, (player.hp / Math.max(1, player.maxHp)) * 100));
  const mpPct = Math.max(0, Math.min(100, (player.mp / Math.max(1, player.maxMp)) * 100));
  const spPct = Math.max(0, Math.min(100, (player.sp / Math.max(1, player.maxSp)) * 100));

  const classKey = normalizeClassKey(player.className);
  const { raceLabel, isFury } = resolveRaceAndFaction(prefix, classKey);
  const locClass = translateClassName(player.className, lang);
  const locRace = translateRaceLabel(raceLabel, lang);
  const classOrbSrc = resolveClassOrbSprite(classKey);
  const rankInfo = player.kill > 0 ? getPvpRankInfo(player.kill, player.death) : null;

  return (
    <button
      type="button"
      onClick={onClickPortrait}
      title={t('hud.playerFrameTitle', {
        name: player.name,
        level: player.level,
        className: locClass,
        raceLabel: locRace,
      })}
      className="pointer-events-auto group flex flex-col items-start text-left shrink-0 select-none focus:outline-none cursor-pointer"
    >
      {/* Top Character Name, Level & Class/Race Description Ribbon */}
      <div className="flex items-center gap-1 px-1.5 py-[1px] ml-3 rounded-t-[3px] bg-gradient-to-b from-[#2b2217]/95 to-[#15100b]/95 border border-b-0 border-[#96743c] shadow-[0_2px_6px_rgba(0,0,0,0.8)] max-w-[170px] lg:max-w-[196px]">
        <img
          src={isFury ? '/shaiya/faction_furia.png' : '/shaiya/faction_luz.png'}
          alt={isFury ? 'Furia' : 'Luz'}
          className="w-2.5 h-2.5 lg:w-3 lg:h-3 object-contain shrink-0 drop-shadow"
        />
        {rankInfo?.badgeUrl && (
          <img
            src={rankInfo.badgeUrl}
            alt={rankInfo.title}
            title={`Rango PvP: ${rankInfo.title} (${player.kill} kills)`}
            className="h-2.5 w-auto object-contain shrink-0 drop-shadow"
          />
        )}
        <span className="text-[8.5px] lg:text-[9.5px] font-bold text-[#fff5dc] truncate drop-shadow-[0_1px_2px_#000]">
          {player.name}
        </span>
        <span className="text-[7.5px] lg:text-[8.5px] font-shaiya-num font-bold px-1 py-[0.5px] rounded-[2px] bg-[#2a1d0c] border border-[#b58a3c] text-[#ffe17d] shrink-0 leading-none">
          {t('common.levelShort')}{player.level}
        </span>
        <span className="text-[7.5px] lg:text-[8px] text-[#e5cfa0] truncate leading-none">
          {locClass} · {locRace}
        </span>
      </div>

      {/* Original Shaiya PC 3-Bar + Class Orb Frame (~30% more compact) */}
      <div className="relative flex items-center pl-3.5 lg:pl-4">
        {/* Left Authentic Shaiya Glass Orb + Class Emblem + Level Badge */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-[36px] h-[38px] lg:w-[44px] lg:h-[45px] shrink-0 pointer-events-none">
          <img
            src="/shaiya/ui/hud/sprites/player_orb_bg.png"
            alt=""
            draggable={false}
            className="w-full h-full object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)]"
          />
          <img
            src={classOrbSrc}
            alt={locClass}
            draggable={false}
            className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[21px] h-[21px] lg:w-[25px] lg:h-[25px] rounded-full object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] group-hover:brightness-110 transition-all"
          />
          <span
            className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 px-1 py-[0.5px] rounded-sm text-[7.5px] lg:text-[8.5px] font-shaiya-num font-bold leading-none shadow-md border ${
              isFury
                ? 'bg-[#2a0c0e]/95 border-[#c94b45] text-[#ffd770]'
                : 'bg-[#121926]/95 border-[#d3a74c] text-[#ffe17d]'
            }`}
          >
            {player.level}
          </span>
        </div>

        {/* Original main_stats_bar_bg (170x62) + Authentic HP / MP / SP Tube Fills */}
        <div className="relative w-[126px] h-[46px] min-[420px]:w-[136px] min-[420px]:h-[50px] lg:w-[156px] lg:h-[57px]">
          <img
            src="/shaiya/ui/hud/sprites/player_bars_bg.png"
            alt=""
            draggable={false}
            className="w-full h-full object-fill select-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          />

          {/* Slot 1: HP Fill */}
          <div
            className="absolute overflow-hidden rounded-[2px]"
            style={{ left: '21.5%', top: '11.3%', width: '73.2%', height: '17.7%' }}
          >
            <div
              className="h-full overflow-hidden transition-[width] duration-150"
              style={{ width: `${hpPct}%` }}
            >
              <img
                src="/shaiya/ui/hud/sprites/bar_hp_fill.png"
                alt=""
                draggable={false}
                className="h-full object-fill max-w-none w-[92px] min-[420px]:w-[100px] lg:w-[114px]"
              />
            </div>
            <span className="absolute inset-0 flex items-center justify-between px-1 text-[6.5px] lg:text-[7.5px] font-shaiya-num font-bold text-white drop-shadow-[0_1px_1px_#000] leading-none">
              <span className="text-[#fecaca]">HP</span>
              <span>
                {player.hp.toLocaleString()}/{player.maxHp.toLocaleString()}
              </span>
            </span>
          </div>

          {/* Slot 2: MP Fill */}
          <div
            className="absolute overflow-hidden rounded-[2px]"
            style={{ left: '21.5%', top: '37.1%', width: '73.2%', height: '17.7%' }}
          >
            <div
              className="h-full overflow-hidden transition-[width] duration-150"
              style={{ width: `${mpPct}%` }}
            >
              <img
                src="/shaiya/ui/hud/sprites/bar_mp_fill.png"
                alt=""
                draggable={false}
                className="h-full object-fill max-w-none w-[92px] min-[420px]:w-[100px] lg:w-[114px]"
              />
            </div>
            <span className="absolute inset-0 flex items-center justify-between px-1 text-[6.5px] lg:text-[7.5px] font-shaiya-num font-bold text-white drop-shadow-[0_1px_1px_#000] leading-none">
              <span className="text-[#bfdbfe]">MP</span>
              <span>
                {player.mp.toLocaleString()}/{player.maxMp.toLocaleString()}
              </span>
            </span>
          </div>

          {/* Slot 3: SP Fill */}
          <div
            className="absolute overflow-hidden rounded-[2px]"
            style={{ left: '21.5%', top: '62.9%', width: '73.2%', height: '17.7%' }}
          >
            <div
              className="h-full overflow-hidden transition-[width] duration-150"
              style={{ width: `${spPct}%` }}
            >
              <img
                src="/shaiya/ui/hud/sprites/bar_sp_fill.png"
                alt=""
                draggable={false}
                className="h-full object-fill max-w-none w-[92px] min-[420px]:w-[100px] lg:w-[114px]"
              />
            </div>
            <span className="absolute inset-0 flex items-center justify-between px-1 text-[6.5px] lg:text-[7.5px] font-shaiya-num font-bold text-white drop-shadow-[0_1px_1px_#000] leading-none">
              <span className="text-[#fef08a]">SP</span>
              <span>
                {player.sp.toLocaleString()}/{player.maxSp.toLocaleString()}
              </span>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};
