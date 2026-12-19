import React from 'react';
import { getSpriteStyle, resolveSkillSprite } from '../shaiya/iconSheets';
import { SkillDef, WindowId } from '../types/shaiya';

export const ShaiyaSpriteIcon: React.FC<{
  sheet: string;
  cell: number;
  className?: string;
}> = ({ sheet, cell, className = 'w-full h-full block' }) => {
  const style = getSpriteStyle(sheet, cell);
  if (!style) return null;
  return <span aria-hidden="true" className={className} style={style} />;
};

export const ItemSpriteIcon: React.FC<{
  sheet?: string;
  cell?: number;
  accent: string;
  className?: string;
}> = ({ sheet, cell, accent, className = 'w-full h-full max-w-full max-h-full aspect-square' }) => {
  const style = sheet && typeof cell === 'number' ? getSpriteStyle(sheet, cell) : null;
  if (style) {
    return <span aria-hidden="true" className={`block shrink-0 rounded-[2px] ${className}`} style={style} />;
  }
  return (
    <span
      className="w-5 h-5 rounded-full border border-white/30 block"
      style={{ backgroundColor: accent }}
    />
  );
};

const DOCK_PNG_MAP: Record<WindowId | 'chat', string> = {
  mall: '/shaiya/ui/dock_mall.png',
  status: '/shaiya/ui/dock_status.png',
  inventory: '/shaiya/ui/dock_inventory.png',
  skill: '/shaiya/ui/dock_skill.png',
  quest: '/shaiya/ui/dock_quest.png',
  guild: '/shaiya/ui/dock_guild.png',
  chat: '/shaiya/ui/dock_chat.png',
  blacksmith: '/shaiya/ui/dock_blacksmith.png',
  warehouse: '/shaiya/ui/dock_warehouse.png',
  itemmail: '/shaiya/ui/dock_itemmail.png',
  options: '/shaiya/ui/dock_options.png',
};

export const DockButtonIcon: React.FC<{ id: WindowId | 'chat'; active?: boolean }> = ({
  id,
  active,
}) => (
  <img
    src={DOCK_PNG_MAP[id]}
    alt=""
    aria-hidden="true"
    draggable={false}
    className="w-full h-full object-contain object-center pointer-events-none select-none transition-[filter] duration-150"
    style={{
      filter: active
        ? 'brightness(1.18) drop-shadow(0 0 5px rgba(255,216,107,0.85)) drop-shadow(0 2px 4px rgba(0,0,0,0.9))'
        : 'drop-shadow(0 2px 3px rgba(0,0,0,0.85))',
    }}
  />
);

const TileBackdrop: React.FC<{ bg1: string; bg2: string; glow: string }> = ({
  bg1,
  bg2,
  glow,
}) => (
  <>
    <defs>
      <radialGradient id={`g-${bg1.replace('#', '')}-${bg2.replace('#', '')}`} cx="50%" cy="42%" r="65%">
        <stop offset="0%" stopColor={glow} stopOpacity="0.6" />
        <stop offset="55%" stopColor={bg1} stopOpacity="0.95" />
        <stop offset="100%" stopColor={bg2} stopOpacity="1" />
      </radialGradient>
    </defs>
    <rect
      x="0.7"
      y="0.7"
      width="22.6"
      height="22.6"
      rx="2.5"
      fill={`url(#g-${bg1.replace('#', '')}-${bg2.replace('#', '')})`}
      stroke="#8d723c"
      strokeWidth="0.9"
    />
    <rect
      x="1.6"
      y="1.6"
      width="20.8"
      height="20.8"
      rx="1.8"
      fill="none"
      stroke="rgba(255,235,180,0.22)"
      strokeWidth="0.6"
    />
  </>
);

export const SkillArtIcon: React.FC<{
  kind: SkillDef['iconKind'];
  accent: string;
  iconId?: number;
}> = ({ kind, accent, iconId }) => {
  const sprite = resolveSkillSprite(iconId);
  if (sprite) {
    return <ShaiyaSpriteIcon sheet={sprite.sheet} cell={sprite.cell} className="w-full h-full block" />;
  }
  switch (kind) {
    case 'staff':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#192f4a" bg2="#09111d" glow="#38bdf8" />
          <path d="M5 19.5L15.5 9" stroke="#d4a656" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="16.5" cy="7.5" r="4.2" fill="none" stroke="#93c5fd" strokeWidth="1" opacity="0.7" />
          <circle cx="16.5" cy="7.5" r="2.7" fill={accent} stroke="#fffbeb" strokeWidth="1" />
          <path d="M16.5 3.3v1.3M16.5 10.4v1.3M12.3 7.5h1.3M19.4 7.5h1.3" stroke="#fff7d6" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );

    case 'dark_orb':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#2c123c" bg2="#0d0513" glow="#c026d3" />
          <circle cx="12" cy="12" r="6.8" fill="none" stroke="#a855f7" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <circle cx="12" cy="12" r="4.4" fill="#581c87" stroke={accent} strokeWidth="1.3" />
          <circle cx="12" cy="12" r="1.9" fill="#fdf4ff" />
        </svg>
      );

    case 'arrow':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#251d47" bg2="#0d0919" glow="#a855f7" />
          <path d="M4.5 19.5L18.5 5.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13.2 5.3h5.6v5.6" fill="none" stroke="#fffbeb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 15.5l3.5 3.5M7.5 13l3.5 3.5" stroke="#c084fc" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'pierce_arrow':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#123426" bg2="#06140d" glow="#22c55e" />
          <line x1="3.5" y1="12" x2="19.5" y2="12" stroke="#86efac" strokeWidth="2.1" strokeLinecap="round" />
          <polygon points="21,12 15.5,8.5 16.8,12 15.5,15.5" fill="#fef08a" stroke="#fff" strokeWidth="0.6" />
          <circle cx="12.5" cy="12" r="4.5" fill="none" stroke={accent} strokeWidth="1.1" strokeDasharray="3 1.5" />
        </svg>
      );

    case 'arrow_rain':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#3f1e12" bg2="#140905" glow="#f97316" />
          <path d="M7 4.5l-2 11M12.5 5l-2 12M17.5 4.5l-2 11" stroke="#fed7aa" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 14l1 2.2 1.5-1.5M9.5 15l1 2.5 1.5-1.5M14.5 14l1 2.2 1.5-1.5" fill="none" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="11.5" cy="19.2" rx="6.5" ry="1.4" fill="none" stroke="#fb923c" strokeWidth="1" />
        </svg>
      );

    case 'bow':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#16301b" bg2="#071209" glow="#4ade80" />
          <path d="M7.5 4.2c5.8 2.4 8.2 6.2 8.2 7.8s-2.4 5.4-8.2 7.8" fill="none" stroke="#dfb25b" strokeWidth="2" strokeLinecap="round" />
          <line x1="7.5" y1="4.2" x2="7.5" y2="19.8" stroke="#e2e8f0" strokeWidth="0.9" />
          <path d="M5.5 12h13.5m-3-2.5L19.5 12 16 14.5" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'portal':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#2a164a" bg2="#0d061c" glow="#a855f7" />
          <circle cx="12" cy="12" r="7.2" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="3.2 1.4" />
          <circle cx="12" cy="12" r="4.6" fill="#581c87" stroke="#f3e8ff" strokeWidth="1.1" />
          <path d="M12 7.5v9M7.5 12h9" stroke="#e9d5ff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'shield':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#162e4f" bg2="#081220" glow="#60a5fa" />
          <path
            d="M12 4l6.5 2.7v5c0 4.2-2.7 7-6.5 8.5-3.8-1.5-6.5-4.3-6.5-8.5v-5L12 4z"
            fill="#1d4ed8"
            stroke="#fbbf24"
            strokeWidth="1.4"
          />
          <path d="M12 7v9.5M8.5 11h7" stroke="#eff6ff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'shield_bash':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#2c2414" bg2="#110d07" glow="#fbbf24" />
          <path
            d="M10.5 5l5.5 2.4v4.6c0 3.7-2.4 6.2-5.5 7.4-3.1-1.2-5.5-3.7-5.5-7.4V7.4L10.5 5z"
            fill="#475569"
            stroke="#fde68a"
            strokeWidth="1.4"
          />
          <path d="M16 9l3.5-2M17 12h3.5M16 15l3.5 2" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'provoke':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#422211" bg2="#170a04" glow="#f59e0b" />
          <circle cx="12" cy="12" r="6.8" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
          <path d="M12 7v5.5" stroke="#fef08a" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="12" cy="15.8" r="1.4" fill="#fef08a" />
          <path d="M4.5 8.5l2 1.5M19.5 8.5l-2 1.5M4.5 15.5l2-1.5M19.5 15.5l-2-1.5" stroke="#ef4444" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'fire':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#4d180f" bg2="#190704" glow="#ff7b29" />
          <path
            d="M12 3.8c2.2 3.8 5.8 5.9 5.8 10a5.8 5.8 0 1 1-11.6 0c0-2.5 1.4-4.7 3.1-6.2 0 1.8 1.2 2.8 2.1 2.8.9-1.3.9-4.1.6-6.6z"
            fill={accent}
            stroke="#fde68a"
            strokeWidth="0.9"
          />
          <path d="M12 11c1.3 1.7 2.2 2.8 2.2 4.3a2.2 2.2 0 1 1-4.4 0c0-1.1.7-2.2 2.2-4.3z" fill="#fef08a" />
        </svg>
      );

    case 'hellfire':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#5a1010" bg2="#170303" glow="#ef4444" />
          <circle cx="12" cy="13.5" r="6" fill="#dc2626" stroke="#fde047" strokeWidth="1.2" />
          <path d="M7 10l2-5.5 3 3.5 3-4.5 2 6.5" fill="none" stroke="#fb923c" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="13.5" r="2.7" fill="#fef08a" />
        </svg>
      );

    case 'ice':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#0e3b4f" bg2="#05131c" glow="#22d3ee" />
          <path d="M12 4v16M5.2 8l13.6 8M18.8 8L5.2 16" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="12,8.2 15.2,10.1 15.2,13.9 12,15.8 8.8,13.9 8.8,10.1" fill="#cffafe" opacity="0.85" />
        </svg>
      );

    case 'lightning':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#162d50" bg2="#071020" glow="#38bdf8" />
          <path
            d="M13.5 3.6L6.6 13h4.6l-1.2 7.4L17.4 11h-4.6l.7-7.4z"
            fill={accent}
            stroke="#fffbeb"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sword':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#412412" bg2="#160b05" glow="#f59e0b" />
          <path d="M5.5 18.5l3.8-3.8m-1.5-1.5L18 4.8l1.2 1.2-8.4 10.2" fill="none" stroke="#f8fafc" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 11.8l4.7 4.7" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'whirlwind':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#461b12" bg2="#180805" glow="#fb923c" />
          <path d="M5.5 11a6.5 4.2 0 1 1 11.5 2.8M18.5 13a6.5 4.2 0 1 1-11.5-2.8" fill="none" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8 17l8-10" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'frenzy':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#5b1116" bg2="#1a0305" glow="#ef4444" />
          <path d="M5.5 18.5L18.5 5.5M5.5 5.5l13 13" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4" fill="#dc2626" stroke="#fde047" strokeWidth="1.3" />
        </svg>
      );

    case 'dagger':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#12362a" bg2="#05140f" glow="#34d399" />
          <path d="M6 18l4-4m0 0l8-9-1 5-5 5z" fill={accent} stroke="#f1f5f9" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M8 12l4 4" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'poison':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#1b3a11" bg2="#091505" glow="#84cc16" />
          <path d="M12 4.5c3 4 5.5 6.8 5.5 9.8a5.5 5.5 0 1 1-11 0c0-3 2.5-5.8 5.5-9.8z" fill="#65a30d" stroke="#d9f99d" strokeWidth="1.1" />
          <circle cx="10.2" cy="13.5" r="1" fill="#ecfccb" />
          <circle cx="13.8" cy="13.5" r="1" fill="#ecfccb" />
        </svg>
      );

    case 'stealth':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#25173d" bg2="#0b0614" glow="#a78bfa" />
          <path d="M4.5 12c2.2-3.5 4.8-5 7.5-5s5.3 1.5 7.5 5c-2.2 3.5-4.8 5-7.5 5s-5.3-1.5-7.5-5z" fill="#1e1b4b" stroke={accent} strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2.3" fill="#e9d5ff" />
        </svg>
      );

    case 'heal':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#123a27" bg2="#05140d" glow="#4ade80" />
          <rect x="10.2" y="5" width="3.6" height="14" rx="1" fill={accent} stroke="#ecfdf5" strokeWidth="0.7" />
          <rect x="5" y="10.2" width="14" height="3.6" rx="1" fill={accent} stroke="#ecfdf5" strokeWidth="0.7" />
          <circle cx="12" cy="12" r="8" fill="none" stroke="#bbf7d0" strokeWidth="1" opacity="0.7" />
        </svg>
      );

    case 'miracle':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#15374a" bg2="#06121a" glow="#38bdf8" />
          <path d="M4.5 11.5c2.2-3 4.5-3 6.2-.5M19.5 11.5c-2.2-3-4.5-3-6.2-.5" fill="none" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="10.5" y="5.5" width="3" height="13" rx="0.9" fill={accent} />
          <rect x="6" y="10" width="12" height="3" rx="0.9" fill={accent} />
        </svg>
      );

    case 'meditate':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <TileBackdrop bg1="#1b303f" bg2="#091118" glow="#5eead4" />
          <circle cx="12" cy="8" r="2.7" fill={accent} stroke="#fffbeb" strokeWidth="0.8" />
          <path d="M6 18.8c1.5-3.4 3.7-4.8 6-4.8s4.5 1.4 6 4.8" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="7.8" fill="none" stroke="#fef08a" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.65" />
        </svg>
      );
  }
};
