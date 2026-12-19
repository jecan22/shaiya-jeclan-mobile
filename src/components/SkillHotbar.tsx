import React, { useEffect, useRef, useState } from 'react';
import { GripHorizontal, GripVertical, Lock, Plus, RotateCcw, Unlock } from 'lucide-react';
import { translateSkill } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { SkillDef } from '../types/shaiya';
import { SkillArtIcon } from './SkillIconSvg';
import { loadHudLocked } from './DraggableHudWidget';
import { BASIC_ACTION_ITEMS, makeBasicActionRef, parseBasicActionRef } from '../shaiya/basicActions';

export interface SkillHotbarLayoutState {
  x: number | null;
  y: number | null;
  orientation: 'horizontal' | 'vertical';
  showAll: boolean;
  locked: boolean;
}

export const HOTBAR_LAYOUT_STORAGE_KEY = 'shaiya_hotbar_layout_v1';

export function loadHotbarLayout(): SkillHotbarLayoutState {
  const defaults: SkillHotbarLayoutState = {
    x: null,
    y: null,
    orientation: 'horizontal',
    showAll: true,
    locked: false,
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(HOTBAR_LAYOUT_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SkillHotbarLayoutState>;
    return {
      x: typeof parsed.x === 'number' && Number.isFinite(parsed.x) ? parsed.x : null,
      y: typeof parsed.y === 'number' && Number.isFinite(parsed.y) ? parsed.y : null,
      orientation: parsed.orientation === 'vertical' ? 'vertical' : 'horizontal',
      showAll: typeof parsed.showAll === 'boolean' ? parsed.showAll : true,
      locked: Boolean(parsed.locked),
    };
  } catch {
    return defaults;
  }
}

export function clampHotbarPos(
  x: number,
  y: number,
  w: number,
  h: number
): { x: number; y: number } {
  if (typeof window === 'undefined') return { x, y };
  const maxX = Math.max(4, window.innerWidth - w - 4);
  const maxY = Math.max(4, window.innerHeight - h - 4);
  return {
    x: Math.max(4, Math.min(maxX, Math.round(x))),
    y: Math.max(4, Math.min(maxY, Math.round(y))),
  };
}

interface SkillHotbarProps {
  skills: SkillDef[];
  slotSkillIds: (string | null)[];
  barPage: 1 | 2;
  collapsed: boolean;
  cooldowns: Record<string, number>;
  playerMp: number;
  playerSp: number;
  layout: SkillHotbarLayoutState;
  onChangeLayout: (
    next:
      | SkillHotbarLayoutState
      | ((prev: SkillHotbarLayoutState) => SkillHotbarLayoutState)
  ) => void;
  onTogglePage: () => void;
  onToggleCollapse: () => void;
  onTriggerSkill: (skillId: string) => void;
  onAssignSlot?: (skillOrActionId: string, slotIndex: number) => void;
  onClearSlot?: (slotIndex: number) => void;
}

export const SkillHotbar: React.FC<SkillHotbarProps> = ({
  skills,
  slotSkillIds,
  barPage,
  collapsed,
  cooldowns,
  playerMp,
  playerSp,
  layout,
  onChangeLayout,
  onTogglePage,
  onToggleCollapse,
  onTriggerSkill,
  onAssignSlot,
  onClearSlot,
}) => {
  const { lang, t } = useI18n();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [editSlotMode, setEditSlotMode] = useState(false);
  const [pickerSlotIdx, setPickerSlotIdx] = useState<number | null>(null);
  const [pickerOpenAbove, setPickerOpenAbove] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const isVertical = layout.orientation === 'vertical';
  const isFloating = layout.x !== null && layout.y !== null;

  const L = (es: string, en: string, ro: string) =>
    lang === 'en' ? en : lang === 'ro' ? ro : es;

  const openSlotPicker = (slotIdx: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    setPickerOpenAbove(
      Boolean(rect && typeof window !== 'undefined' && rect.top > window.innerHeight * 0.52)
    );
    setPickerSlotIdx((cur) => (cur === slotIdx ? null : slotIdx));
  };

  useEffect(() => {
    if (pickerSlotIdx === null) return;
    const onDocDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPickerSlotIdx(null);
      }
    };
    window.addEventListener('pointerdown', onDocDown);
    return () => window.removeEventListener('pointerdown', onDocDown);
  }, [pickerSlotIdx]);

  // Keep floating position inside viewport if orientation or screen size changes
  useEffect(() => {
    if (!isFloating) return;
    const reclamp = () => {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      onChangeLayout((prev) => {
        if (prev.x === null || prev.y === null) return prev;
        const clamped = clampHotbarPos(prev.x, prev.y, rect.width, rect.height);
        if (clamped.x === prev.x && clamped.y === prev.y) return prev;
        return { ...prev, x: clamped.x, y: clamped.y };
      });
    };
    const raf = window.requestAnimationFrame(reclamp);
    window.addEventListener('resize', reclamp);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', reclamp);
    };
  }, [isFloating, layout.orientation, layout.showAll, collapsed, onChangeLayout]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      const el = rootRef.current;
      const rect = el?.getBoundingClientRect();
      const w = rect?.width ?? 220;
      const h = rect?.height ?? 56;
      const clamped = clampHotbarPos(e.clientX - d.offsetX, e.clientY - d.offsetY, w, h);
      onChangeLayout((prev) => ({
        ...prev,
        x: clamped.x,
        y: clamped.y,
      }));
    };
    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      dragRef.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [onChangeLayout]);

  useEffect(() => {
    const onGlobalReset = () => {
      onChangeLayout((prev) => ({
        ...prev,
        x: null,
        y: null,
        orientation: 'horizontal',
      }));
    };
    const onGlobalSync = () => {
      const globalLocked = loadHudLocked();
      onChangeLayout((prev) => (prev.locked === globalLocked ? prev : { ...prev, locked: globalLocked }));
    };
    window.addEventListener('shaiya:hud-reset', onGlobalReset);
    window.addEventListener('shaiya:hud-sync', onGlobalSync);
    return () => {
      window.removeEventListener('shaiya:hud-reset', onGlobalReset);
      window.removeEventListener('shaiya:hud-sync', onGlobalSync);
    };
  }, [onChangeLayout]);

  const handleStartDrag = (e: React.PointerEvent) => {
    if (layout.locked) return;
    if ((e.target as HTMLElement)?.closest('button[data-no-drag="1"]')) return;
    const el = rootRef.current;
    if (!el) return;
    e.stopPropagation();
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
  };

  const handleToggleOrientation = () => {
    const nextOrientation = isVertical ? 'horizontal' : 'vertical';
    const el = rootRef.current;
    const rect = el?.getBoundingClientRect();
    onChangeLayout((prev) => {
      // When switching to vertical from docked top-center, auto-place cleanly along the left-mid HUD
      // so the vertical bar doesn't drop straight down over the center of the character.
      if (nextOrientation === 'vertical' && (prev.x === null || prev.y === null)) {
        const defaultX = typeof window !== 'undefined' ? Math.max(8, Math.min(window.innerWidth - 76, 10)) : 10;
        const defaultY = typeof window !== 'undefined' ? Math.max(86, Math.round(window.innerHeight * 0.24)) : 130;
        return { ...prev, orientation: nextOrientation, x: defaultX, y: defaultY };
      }
      if (prev.x !== null && prev.y !== null && rect) {
        const clamped = clampHotbarPos(prev.x, prev.y, rect.height, rect.width);
        return { ...prev, orientation: nextOrientation, x: clamped.x, y: clamped.y };
      }
      return { ...prev, orientation: nextOrientation };
    });
  };

  const row1Slots = Array.from({ length: 10 }, (_, idx) => ({
    slotIndex: layout.showAll ? idx : (barPage === 1 ? idx : 10 + idx),
    skillId: slotSkillIds[(layout.showAll ? 0 : barPage === 1 ? 0 : 10) + idx] ?? null,
    keyLabel: idx === 9 ? '0' : String(idx + 1),
  }));

  const row2Slots = layout.showAll
    ? Array.from({ length: 10 }, (_, idx) => ({
        slotIndex: 10 + idx,
        skillId: slotSkillIds[10 + idx] ?? null,
        keyLabel: `S${idx === 9 ? '0' : idx + 1}`,
      }))
    : [];

  const renderSlotButton = (entry: {
    slotIndex: number;
    skillId: string | null;
    keyLabel: string;
  }) => {
    const basicAct = parseBasicActionRef(entry.skillId);
    const rawSk = !basicAct && entry.skillId ? skills.find((s) => s.id === entry.skillId) || null : null;
    const sk = rawSk ? translateSkill(rawSk, lang) : null;
    const cd = sk ? cooldowns[sk.id] ?? 0 : 0;
    const lacksCost =
      !!sk &&
      sk.category !== 'Passive' &&
      (playerMp < sk.mpCost || playerSp < sk.spCost);
    const costBadge = sk
      ? sk.spCost > 0
        ? { val: sk.spCost, color: 'text-[#fde047]' }
        : sk.mpCost > 0
          ? { val: sk.mpCost, color: 'text-[#7dd3fc]' }
          : null
      : null;
    const titleCost = sk
      ? [
          sk.mpCost > 0 ? `${sk.mpCost} MP` : null,
          sk.spCost > 0 ? `${sk.spCost} SP` : null,
        ]
          .filter(Boolean)
          .join(' · ')
      : '';

    return (
      <button
        key={`slot-${entry.slotIndex}`}
        type="button"
        data-no-drag="1"
        onClick={() => {
          if (editSlotMode && onAssignSlot) {
            openSlotPicker(entry.slotIndex);
            return;
          }
          if (basicAct && entry.skillId) onTriggerSkill(entry.skillId);
          else if (sk) onTriggerSkill(sk.id);
          else if (onAssignSlot) openSlotPicker(entry.slotIndex);
        }}
        onContextMenu={(e) => {
          if ((basicAct || sk) && onClearSlot) {
            e.preventDefault();
            onClearSlot(entry.slotIndex);
          } else if (onAssignSlot) {
            e.preventDefault();
            openSlotPicker(entry.slotIndex);
          }
        }}
        onDragOver={(e) => {
          if (onAssignSlot) e.preventDefault();
        }}
        onDrop={(e) => {
          if (!onAssignSlot) return;
          e.preventDefault();
          const droppedRef = e.dataTransfer.getData('text/shaiya-skill');
          if (droppedRef) {
            onAssignSlot(droppedRef, entry.slotIndex);
          }
        }}
        title={
          basicAct
            ? `${t(basicAct.labelKey)}${basicAct.hotkey ? ` [${basicAct.hotkey}]` : ''} · ${t('hud.barClearSlotHint')}`
            : sk
              ? `${sk.name} ${t('common.levelShort')}${sk.level}${titleCost ? ` (${titleCost})` : ''} · ${t('hud.barClearSlotHint')}`
              : `#${entry.slotIndex + 1} · ${L('Tocar para asignar habilidad o acción', 'Tap to assign skill or action', 'Atinge pentru a atribui')}`
        }
        className={`shaiya-slot-bg relative w-[24px] h-[24px] min-[400px]:w-[26px] min-[400px]:h-[26px] lg:w-[32px] lg:h-[32px] shrink-0 rounded-[2px] flex items-center justify-center active:scale-95 transition-transform overflow-hidden ${
          lacksCost ? 'opacity-55' : ''
        } ${
          pickerSlotIdx === entry.slotIndex
            ? 'border-[#fde047] shadow-[0_0_8px_rgba(253,224,71,0.65)]'
            : editSlotMode
              ? 'border-[#4ade80]/80'
              : ''
        }`}
      >
        {basicAct ? (
          <img
            src={basicAct.iconSrc}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-[84%] h-[84%] object-contain"
          />
        ) : sk ? (
          <SkillArtIcon
            kind={sk.iconKind}
            accent={sk.accent}
            iconId={sk.skillIconId}
          />
        ) : null}
        <span className="absolute top-0 left-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num text-[#e6d5ad] drop-shadow-[0_1px_1px_#000]">
          {entry.keyLabel}
        </span>
        {costBadge && (
          <span
            className={`hidden min-[440px]:inline absolute bottom-0 right-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num font-bold ${costBadge.color} bg-black/80 px-[1px] rounded-tl`}
          >
            {costBadge.val}
          </span>
        )}
        {cd > 0 && (
          <span className="absolute inset-0 bg-black/75 flex items-center justify-center text-[7.5px] lg:text-[9px] font-shaiya-num text-[#ffd66b]">
            {cd.toFixed(1)}
          </span>
        )}
      </button>
    );
  };

  const controlBtnCls =
    'w-[16px] h-[16px] lg:w-[19px] lg:h-[19px] flex items-center justify-center text-[8px] lg:text-[9px] font-shaiya-num text-[#f2ca68] bg-[#241b12] border border-[#6c542b] rounded-[2px] hover:border-[#cfa754] shrink-0 overflow-hidden';

  return (
    <div
      ref={rootRef}
      style={
        isFloating
          ? {
              position: 'fixed',
              left: `${layout.x}px`,
              top: `${layout.y}px`,
              zIndex: 35,
            }
          : undefined
      }
      onPointerDown={(e) => e.stopPropagation()}
      className={`pointer-events-auto relative flex ${
        isVertical ? 'flex-col items-center' : 'items-center justify-center'
      } gap-1 max-w-full select-none`}
    >
      {/* Main Compact Skill Bar (transparent background so more game screen stays visible) */}
      <div
        className={`bg-transparent flex ${
          isVertical ? 'flex-col items-center' : 'items-center'
        } p-0.5 gap-0.5`}
      >
        {/* Drag Handle + Mode Controls Strip */}
        <div
          onPointerDown={handleStartDrag}
          onDoubleClick={() => {
            if (!layout.locked) {
              onChangeLayout((prev) => ({
                ...prev,
                x: null,
                y: null,
                orientation: 'horizontal',
              }));
            }
          }}
          title={t('hud.barDragTitle')}
          className={`flex ${
            isVertical ? 'flex-row flex-wrap justify-center max-w-[48px] lg:max-w-[58px]' : 'flex-col'
          } items-center gap-[2px] ${
            layout.locked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing touch-none'
          } shrink-0`}
        >
          <div className="flex items-center gap-[2px]">
            <span
              className="w-[16px] h-[16px] lg:w-[19px] lg:h-[19px] flex items-center justify-center text-[#d5b777] bg-[#1c150e] border border-[#564324] rounded-[2px]"
              title={t('hud.barDragTitle')}
            >
              {isVertical ? (
                <GripHorizontal className="w-2.5 h-2.5" />
              ) : (
                <GripVertical className="w-2.5 h-2.5" />
              )}
            </span>

            {!layout.showAll && (
              <button
                type="button"
                data-no-drag="1"
                onClick={onTogglePage}
                className={controlBtnCls}
                title={`${barPage === 1 ? 2 : 1}`}
              >
                <img
                  src={
                    barPage === 1
                      ? '/shaiya/ui/hud/sprites/btn_up.png'
                      : '/shaiya/ui/hud/sprites/btn_down.png'
                  }
                  alt={String(barPage)}
                  draggable={false}
                  className="w-full h-full object-contain"
                />
              </button>
            )}

            <button
              type="button"
              data-no-drag="1"
              onClick={() =>
                onChangeLayout((prev) => ({ ...prev, showAll: !prev.showAll }))
              }
              className={`${controlBtnCls} ${
                layout.showAll ? 'border-[#d3aa52] bg-[#3b2d18] text-[#fde68a]' : ''
              }`}
              title={layout.showAll ? t('hud.barSingleRowTitle') : t('hud.barAllSlotsTitle')}
            >
              <img
                src={
                  layout.showAll
                    ? '/shaiya/ui/hud/sprites/btn_minus.png'
                    : '/shaiya/ui/hud/sprites/btn_plus.png'
                }
                alt={layout.showAll ? '20' : '10'}
                draggable={false}
                className="w-full h-full object-contain"
              />
            </button>
          </div>

          <div className="flex items-center gap-[2px]">
            <button
              type="button"
              data-no-drag="1"
              onClick={handleToggleOrientation}
              className={controlBtnCls}
              title={isVertical ? t('hud.barRotateHorizTitle') : t('hud.barRotateVertTitle')}
            >
              <img
                src="/shaiya/ui/hud/sprites/btn_rotate.png"
                alt="R"
                draggable={false}
                className="w-full h-full object-contain"
              />
            </button>

            <button
              type="button"
              data-no-drag="1"
              onClick={() =>
                onChangeLayout((prev) => ({ ...prev, locked: !prev.locked }))
              }
              className={controlBtnCls}
              title={layout.locked ? t('hud.barUnlockTitle') : t('hud.barLockTitle')}
            >
              {layout.locked ? (
                <Lock className="w-2.5 h-2.5 text-[#f59e0b]" />
              ) : (
                <Unlock className="w-2.5 h-2.5" />
              )}
            </button>

            {isFloating && (
              <button
                type="button"
                data-no-drag="1"
                onClick={() =>
                  onChangeLayout((prev) => ({
                    ...prev,
                    x: null,
                    y: null,
                    orientation: 'horizontal',
                  }))
                }
                className={controlBtnCls}
                title={t('hud.barResetPosTitle')}
              >
                <RotateCcw className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        </div>

        {/* Skill Slots */}
        {!collapsed && (
          <div
            className={`flex ${
              isVertical ? 'flex-row gap-[2px]' : 'flex-col gap-[2px]'
            }`}
          >
            <div
              className={`flex ${
                isVertical ? 'flex-col' : 'flex-row'
              } items-center gap-[1.5px] lg:gap-[2px]`}
            >
              {row1Slots.map(renderSlotButton)}
            </div>
            {layout.showAll && (
              <div
                className={`flex ${
                  isVertical ? 'flex-col' : 'flex-row'
                } items-center gap-[1.5px] lg:gap-[2px]`}
              >
                {row2Slots.map(renderSlotButton)}
              </div>
            )}
          </div>
        )}

        {/* Collapse + Quick Assign Edit toggle */}
        <div className={`flex ${isVertical ? 'flex-row' : 'flex-col'} items-center gap-[2px] shrink-0`}>
          {onAssignSlot && (
            <button
              type="button"
              data-no-drag="1"
              onClick={() => {
                setPickerSlotIdx(null);
                setEditSlotMode((v) => !v);
              }}
              className={`w-[16px] h-[16px] lg:w-[18px] lg:h-[18px] flex items-center justify-center rounded-[2px] border transition-colors overflow-hidden ${
                editSlotMode
                  ? 'bg-[#173f28] border-[#4ade80] text-[#bbf7d0]'
                  : 'bg-[#241b12] border-[#6c542b] text-[#f2ca68] hover:border-[#cfa754]'
              }`}
              title={L('Asignar skills o acciones en casillas', 'Assign skills or actions to slots', 'Atribuie abilități sau acțiuni')}
            >
              <Plus className="w-2.5 h-2.5" />
            </button>
          )}
          <button
            type="button"
            data-no-drag="1"
            onClick={onToggleCollapse}
            className={`${
              isVertical ? 'h-[16px] w-[16px]' : 'w-[16px] h-[16px] lg:w-[18px] lg:h-[18px]'
            } flex items-center justify-center bg-[#241b12] border border-[#6c542b] rounded-[2px] hover:border-[#cfa754] shrink-0 overflow-hidden`}
            title={collapsed ? t('hud.barExpandTitle') : t('hud.barCollapseTitle')}
          >
            <img
              src={
                collapsed
                  ? '/shaiya/ui/hud/sprites/btn_plus.png'
                  : '/shaiya/ui/hud/sprites/btn_minus.png'
              }
              alt={collapsed ? '+' : '-'}
              draggable={false}
              className="w-3 h-3 object-contain"
            />
          </button>
        </div>
      </div>

      {/* Quick Skill & Basic Action Slot Picker Popup */}
      {pickerSlotIdx !== null && onAssignSlot && (
        <div
          data-no-drag="1"
          onPointerDown={(e) => e.stopPropagation()}
          className={`absolute left-1/2 -translate-x-1/2 ${
            pickerOpenAbove ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          } z-[75] w-[min(292px,92vw)] max-h-[58vh] overflow-y-auto shaiya-panel rounded border border-[#8e6f38] bg-[#14110d]/96 p-2 shadow-2xl space-y-2`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#4c3e25] pb-1">
            <span className="text-[10.5px] font-bold text-[#f6d57a]">
              {L(`Asignar casilla #${pickerSlotIdx + 1}`, `Assign slot #${pickerSlotIdx + 1}`, `Atribuie slot #${pickerSlotIdx + 1}`)}
            </span>
            <div className="flex items-center gap-1.5">
              {slotSkillIds[pickerSlotIdx] && onClearSlot && (
                <button
                  type="button"
                  data-no-drag="1"
                  onClick={() => {
                    onClearSlot(pickerSlotIdx);
                    setPickerSlotIdx(null);
                    setEditSlotMode(false);
                  }}
                  className="text-[9.5px] px-1.5 py-0.5 rounded bg-[#3a1414] border border-[#7f1d1d] text-[#fca5a5] hover:bg-[#521c1c]"
                >
                  {L('Vaciar', 'Clear', 'Golește')}
                </button>
              )}
              <button
                type="button"
                data-no-drag="1"
                onClick={() => {
                  setPickerSlotIdx(null);
                  setEditSlotMode(false);
                }}
                className="text-xs px-1 text-[#d6ccb2] hover:text-white leading-none"
                title={t('common.close')}
              >
                ×
              </button>
            </div>
          </div>

          {/* Combat & Active Skills */}
          <div className="space-y-1">
            <div className="text-[9px] uppercase tracking-wider text-[#d8b760] font-bold">
              {L('Habilidades de Combate', 'Combat Skills', 'Abilități de Luptă')}
            </div>
            <div className="grid grid-cols-2 gap-1">
              {skills
                .filter((s) => s.category !== 'Passive')
                .map((s) => {
                  const sLoc = translateSkill(s, lang);
                  const isCurrent = slotSkillIds[pickerSlotIdx] === s.id;
                  return (
                    <button
                      key={`pick-sk-${s.id}`}
                      type="button"
                      data-no-drag="1"
                      onClick={() => {
                        onAssignSlot(s.id, pickerSlotIdx);
                        setPickerSlotIdx(null);
                        setEditSlotMode(false);
                      }}
                      className={`flex items-center gap-1.5 text-left px-1.5 py-1 rounded border text-[9.5px] truncate transition-colors ${
                        isCurrent
                          ? 'bg-[#463315] border-[#f5c85c] text-[#fff3c4]'
                          : 'bg-black/55 border-[#4c3e25] text-[#f3ead3] hover:border-[#cfa754]'
                      }`}
                    >
                      <span className="w-4 h-4 shrink-0 flex items-center justify-center rounded-[2px] overflow-hidden">
                        <SkillArtIcon kind={s.iconKind} accent={s.accent} iconId={s.skillIconId} />
                      </span>
                      <span className="truncate flex-1">{sLoc.name}</span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Basic Actions */}
          <div className="space-y-1">
            <div className="text-[9px] uppercase tracking-wider text-[#7dd3fc] font-bold">
              {t('dock.actionsTitle')}
            </div>
            <div className="grid grid-cols-2 gap-1">
              {BASIC_ACTION_ITEMS.map((act) => {
                const actRef = makeBasicActionRef(act.id);
                const isCurrent = slotSkillIds[pickerSlotIdx] === actRef;
                return (
                  <button
                    key={`pick-act-${act.id}`}
                    type="button"
                    data-no-drag="1"
                    onClick={() => {
                      onAssignSlot(actRef, pickerSlotIdx);
                      setPickerSlotIdx(null);
                      setEditSlotMode(false);
                    }}
                    className={`flex items-center gap-1.5 text-left px-1.5 py-1 rounded border text-[9.5px] truncate transition-colors ${
                      isCurrent
                        ? 'bg-[#173f28] border-[#4ade80] text-[#dcfce7]'
                        : 'bg-black/55 border-[#4c3e25] text-[#f3ead3] hover:border-[#7dd3fc]'
                    }`}
                  >
                    <img
                      src={act.iconSrc}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="w-4 h-4 shrink-0 object-contain"
                    />
                    <span className="truncate flex-1">{t(act.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
