import React, { useState } from 'react';
import { translateMapName } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { MinimapMarker } from '../types/shaiya';

interface MinimapWidgetProps {
  playerPos: { x: number; z: number; yaw: number };
  markers: MinimapMarker[];
  minimapUrl?: string;
  hHalf?: number;
  mapName?: string;
  onExpandMap?: () => void;
}

export const MinimapWidget: React.FC<MinimapWidgetProps> = ({
  playerPos,
  markers,
  minimapUrl,
  hHalf = 1024,
  mapName = 'Erina (Bosque Ráfaga)',
  onExpandMap,
}) => {
  const { lang, t } = useI18n();
  // Authentic Shaiya PC zoom scale: shows ~260m radius by default so real roads/towns read crisply.
  const [zoom, setZoom] = useState(1.0);
  const localizedMapName = translateMapName(mapName, lang);

  // World units mapped to SVG viewBox [-50..50]
  // Adaptive base scale so both huge 2048m outdoor maps and compact dungeons look crisp.
  const baseViewSpan = Math.min(2 * hHalf, Math.max(160, hHalf * 0.48));
  const scale = (100 / baseViewSpan) * zoom;
  const clampCoord = (v: number) => Math.max(-44, Math.min(44, v));

  const worldSpanPx = 2 * hHalf * scale;
  const imgX = -((playerPos.x + hHalf) / (2 * hHalf)) * worldSpanPx;
  const imgY = -(((playerPos.z + hHalf) / (2 * hHalf)) * worldSpanPx);

  return (
    <div className="pointer-events-auto flex flex-col items-center select-none">
      {/* Original Shaiya Top Map Title Ribbon (minimap_name_bg.png 166x23) */}
      <div
        className="relative mb-0.5 w-[132px] h-[20px] lg:w-[162px] lg:h-[23px] flex items-center justify-center px-3"
        title={localizedMapName}
        style={{
          backgroundImage: "url('/shaiya/ui/hud/sprites/minimap_name_bg.png')",
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <span className="text-[8.5px] lg:text-[9.5px] font-shaiya-title font-semibold text-[#f7dca0] truncate drop-shadow-[0_1px_1px_#000]">
          {localizedMapName}
        </span>
      </div>

      {/* Original Shaiya Circular Compass Ring (minimap_ring.png 148x148) + Radar */}
      <div className="relative w-[102px] h-[102px] min-[420px]:w-[116px] min-[420px]:h-[116px] lg:w-[148px] lg:h-[148px] flex items-center justify-center">
        <div
          onClick={() => onExpandMap?.()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onExpandMap?.();
            }
          }}
          title={t('minimap.worldMapTitle')}
          className="relative w-[84%] h-[84%] rounded-full bg-[#1e2817] overflow-hidden cursor-pointer"
        >
          <svg viewBox="-50 -50 100 100" className="w-full h-full">
            <defs>
              <radialGradient id="shaiyaMapBg" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#6a5e42" />
                <stop offset="65%" stopColor="#4c4a2e" />
                <stop offset="100%" stopColor="#262b1b" />
              </radialGradient>
              <radialGradient id="shaiyaMapVignette" cx="50%" cy="50%" r="50%">
                <stop offset="72%" stopColor="rgba(0,0,0,0)" />
                <stop offset="100%" stopColor="rgba(10,8,5,0.62)" />
              </radialGradient>
              <clipPath id="minimapCircleClip">
                <circle cx="0" cy="0" r="50" />
              </clipPath>
            </defs>

            <circle cx="0" cy="0" r="50" fill="url(#shaiyaMapBg)" />

            {minimapUrl ? (
              <g clipPath="url(#minimapCircleClip)">
                <image
                  href={minimapUrl}
                  x={imgX}
                  y={imgY}
                  width={worldSpanPx}
                  height={worldSpanPx}
                  preserveAspectRatio="none"
                />
              </g>
            ) : (
              <path
                d="M 8 -50 Q -12 -10 5 50"
                fill="none"
                stroke="#9a825b"
                strokeWidth="7"
                strokeOpacity="0.65"
              />
            )}

            {/* Subtle Radar Crosshair Rings */}
            <circle cx="0" cy="0" r="24" fill="none" stroke="rgba(255,225,130,0.16)" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="49" fill="url(#shaiyaMapVignette)" />

            {/* World Markers (mobs red, NPCs cyan, portals purple, party green, ally blue, enemy crimson) */}
            {markers.map((m) => {
              const dx = clampCoord((m.x - playerPos.x) * scale);
              const dz = clampCoord((m.z - playerPos.z) * scale);
              const fill =
                m.kind === 'party'
                  ? '#4ade80'
                  : m.kind === 'ally'
                    ? '#60a5fa'
                    : m.kind === 'enemy'
                      ? '#f43f5e'
                      : m.kind === 'npc'
                        ? '#38bdf8'
                        : m.kind === 'portal'
                          ? '#c084fc'
                          : '#ef4444';
              const stroke = m.kind === 'enemy' ? '#fef08a' : m.kind === 'ally' ? '#082f49' : '#0f0a06';
              const radius =
                m.kind === 'portal' || m.kind === 'party' || m.kind === 'enemy'
                  ? 3.0
                  : m.kind === 'ally'
                    ? 2.6
                    : m.kind === 'npc'
                      ? 2.3
                      : 1.9;
              return (
                <circle
                  key={`${m.kind}-${m.id}`}
                  cx={dx}
                  cy={dz}
                  r={radius}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={m.kind === 'enemy' ? '0.9' : '0.6'}
                />
              );
            })}

            {/* Player Glow + Classic Shaiya Directional Arrow */}
            <circle cx="0" cy="0" r="6.8" fill="rgba(250,204,21,0.22)" />
            <g transform={`rotate(${180 - (playerPos.yaw * 180) / Math.PI})`}>
              <polygon
                points="0,-6.5 4.2,4.5 0,2.2 -4.2,4.5"
                fill="#ffe17d"
                stroke="#241808"
                strokeWidth="0.9"
              />
            </g>
          </svg>

          {/* Inner Compass Letters (N is baked into minimap_ring.png top bezel) */}
          <span className="pointer-events-none absolute bottom-[2px] left-1/2 -translate-x-1/2 text-[7px] lg:text-[8px] font-shaiya-title font-bold text-[#d4bd88] drop-shadow-[0_1px_2px_#000]">
            S
          </span>
          <span className="pointer-events-none absolute left-[3px] top-1/2 -translate-y-1/2 text-[7px] lg:text-[8px] font-shaiya-title font-bold text-[#d4bd88] drop-shadow-[0_1px_2px_#000]">
            {lang === 'en' ? 'W' : 'O'}
          </span>
          <span className="pointer-events-none absolute right-[3px] top-1/2 -translate-y-1/2 text-[7px] lg:text-[8px] font-shaiya-title font-bold text-[#d4bd88] drop-shadow-[0_1px_2px_#000]">
            E
          </span>
        </div>

        {/* Original Shaiya Bezel Ring Overlay */}
        <img
          src="/shaiya/ui/hud/sprites/minimap_ring.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 w-full h-full object-contain z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
        />

        {/* Original Shaiya Rim Buttons: Expand World Map + Zoom In / Out */}
        {onExpandMap && (
          <button
            type="button"
            data-no-drag="1"
            onClick={(e) => {
              e.stopPropagation();
              onExpandMap();
            }}
            className="absolute -left-1 top-3 z-20 w-5 h-5 lg:w-[22px] lg:h-[22px] rounded-full flex items-center justify-center hover:brightness-115 active:scale-95"
            title={t('minimap.worldMapTitle')}
          >
            <img
              src="/shaiya/ui/hud/sprites/map_btn_world.png"
              alt="M"
              draggable={false}
              className="w-full h-full object-contain"
            />
          </button>
        )}
        <button
          type="button"
          data-no-drag="1"
          onClick={(e) => {
            e.stopPropagation();
            setZoom((z) => Math.min(3.0, Number((z + 0.35).toFixed(2))));
          }}
          className="absolute -right-1 top-3 z-20 w-5 h-5 lg:w-[22px] lg:h-[22px] rounded-full flex items-center justify-center hover:brightness-115 active:scale-95"
          title="+"
        >
          <img
            src="/shaiya/ui/hud/sprites/map_btn_plus.png"
            alt="+"
            draggable={false}
            className="w-full h-full object-contain"
          />
        </button>
        <button
          type="button"
          data-no-drag="1"
          onClick={(e) => {
            e.stopPropagation();
            setZoom((z) => Math.max(0.32, Number((z - 0.35).toFixed(2))));
          }}
          className="absolute -right-1 bottom-3 z-20 w-5 h-5 lg:w-[22px] lg:h-[22px] rounded-full flex items-center justify-center hover:brightness-115 active:scale-95"
          title="-"
        >
          <img
            src="/shaiya/ui/hud/sprites/map_btn_minus.png"
            alt="-"
            draggable={false}
            className="w-full h-full object-contain"
          />
        </button>
      </div>

      {/* Bottom Coordinates Badge */}
      <button
        type="button"
        onClick={() => onExpandMap?.()}
        className="mt-0.5 shaiya-pc-frame text-[8.5px] lg:text-[9.5px] font-shaiya-num text-[#f2e2be] hover:text-[#ffe17d] px-2 py-[1px] rounded-[2px] leading-tight cursor-pointer"
        title={t('minimap.worldMapTitle')}
      >
        {Math.round(playerPos.x + hHalf)}, {Math.round(playerPos.z + hHalf)}
      </button>
    </div>
  );
};
