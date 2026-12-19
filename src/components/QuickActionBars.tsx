import React, { useEffect, useRef, useState } from 'react';
import {
  GripHorizontal,
  GripVertical,
  Lock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Unlock,
  Upload,
} from 'lucide-react';
import { CustomGlbCostumeMeta, InventoryItem } from '../types/shaiya';
import { ItemSpriteIcon, ShaiyaSpriteIcon } from './SkillIconSvg';
import { useI18n } from '../i18n/I18nContext';
import { translateItemName } from '../i18n/gameEntities';
import { clampHotbarPos } from './SkillHotbar';
import { loadHudLocked } from './DraggableHudWidget';

export const GLB_SWAP_PREFIX = 'glb:';

export function makeGlbSwapRef(glbId: string): string {
  return glbId.startsWith(GLB_SWAP_PREFIX) ? glbId : `${GLB_SWAP_PREFIX}${glbId}`;
}

export function resolveGlbFromSwapRef(
  slotRef: string | null | undefined,
  customGlbCostumes: CustomGlbCostumeMeta[]
): CustomGlbCostumeMeta | null {
  if (!slotRef) return null;
  const rawId = slotRef.startsWith(GLB_SWAP_PREFIX) ? slotRef.slice(GLB_SWAP_PREFIX.length) : slotRef;
  return customGlbCostumes.find((g) => g.id === rawId) ?? null;
}

export interface QuickPotionsLayoutState {
  x: number | null;
  y: number | null;
  orientation?: 'horizontal' | 'vertical';
  locked: boolean;
}

export interface ElementSwapLayoutState {
  x: number | null;
  y: number | null;
  orientation: 'horizontal' | 'vertical';
  showAll: boolean;
  locked: boolean;
}

export const POTIONS_LAYOUT_KEY = 'shaiya_quick_potions_layout_v1';
export const SWAP_BAR_LAYOUT_KEY = 'shaiya_element_swap_layout_v1';

export function loadQuickPotionsLayout(): QuickPotionsLayoutState {
  const defaults: QuickPotionsLayoutState = { x: null, y: null, orientation: 'horizontal', locked: false };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(POTIONS_LAYOUT_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<QuickPotionsLayoutState>;
    return {
      x: typeof parsed.x === 'number' && Number.isFinite(parsed.x) ? parsed.x : null,
      y: typeof parsed.y === 'number' && Number.isFinite(parsed.y) ? parsed.y : null,
      orientation: parsed.orientation === 'vertical' ? 'vertical' : 'horizontal',
      locked: Boolean(parsed.locked),
    };
  } catch {
    return defaults;
  }
}

export function loadElementSwapLayout(): ElementSwapLayoutState {
  const defaults: ElementSwapLayoutState = {
    x: null,
    y: null,
    orientation: 'horizontal',
    showAll: false,
    locked: false,
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(SWAP_BAR_LAYOUT_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ElementSwapLayoutState>;
    return {
      x: typeof parsed.x === 'number' && Number.isFinite(parsed.x) ? parsed.x : null,
      y: typeof parsed.y === 'number' && Number.isFinite(parsed.y) ? parsed.y : null,
      orientation: parsed.orientation === 'vertical' ? 'vertical' : 'horizontal',
      showAll: typeof parsed.showAll === 'boolean' ? parsed.showAll : false,
      locked: Boolean(parsed.locked),
    };
  } catch {
    return defaults;
  }
}

export const QuickPotionsBar: React.FC<{
  hpQty: number;
  mpQty: number;
  spQty: number;
  layout: QuickPotionsLayoutState;
  onChangeLayout: (next: QuickPotionsLayoutState | ((prev: QuickPotionsLayoutState) => QuickPotionsLayoutState)) => void;
  onUsePotion: (kind: 'hp' | 'mp' | 'sp') => void;
}> = ({ hpQty, mpQty, spQty, layout, onChangeLayout, onUsePotion }) => {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
    moved: boolean;
  } | null>(null);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  const revealControlsBriefly = () => {
    setControlsVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
      hideTimerRef.current = null;
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const isVertical = layout.orientation === 'vertical';
  const isFloating = layout.x !== null && layout.y !== null;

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
  }, [isFloating, isVertical, onChangeLayout]);

  useEffect(() => {
    const cancelDrag = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      setDragging(false);
    };
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        cancelDrag();
        return;
      }
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved && Math.hypot(dx, dy) < 6) return;
      d.moved = true;
      setDragging(true);
      revealControlsBriefly();
      const el = rootRef.current;
      const rect = el?.getBoundingClientRect();
      const w = rect?.width ?? 110;
      const h = rect?.height ?? 36;
      const clamped = clampHotbarPos(d.originLeft + dx, d.originTop + dy, w, h);
      onChangeLayout((prev) => ({ ...prev, x: clamped.x, y: clamped.y }));
    };
    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      dragRef.current = null;
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', cancelDrag);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', cancelDrag);
    };
  }, [onChangeLayout]);

  useEffect(() => {
    const onGlobalReset = () => {
      onChangeLayout((prev) => ({ ...prev, x: null, y: null, orientation: 'horizontal' }));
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
    revealControlsBriefly();
    if (layout.locked) return;
    if ((e.target as HTMLElement)?.closest('button[data-no-drag="1"]')) return;
    const el = rootRef.current;
    if (!el) return;
    e.stopPropagation();
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false,
    };
  };

  const handleToggleOrientation = () => {
    revealControlsBriefly();
    const nextOrientation: 'horizontal' | 'vertical' = isVertical ? 'horizontal' : 'vertical';
    const el = rootRef.current;
    const rect = el?.getBoundingClientRect();
    onChangeLayout((prev) => {
      if (nextOrientation === 'vertical' && (prev.x === null || prev.y === null) && rect) {
        const clamped = clampHotbarPos(rect.left, rect.top - 48, rect.height, rect.width);
        return { ...prev, orientation: nextOrientation, x: clamped.x, y: clamped.y };
      }
      if (prev.x !== null && prev.y !== null && rect) {
        const clamped = clampHotbarPos(prev.x, prev.y, rect.height, rect.width);
        return { ...prev, orientation: nextOrientation, x: clamped.x, y: clamped.y };
      }
      return { ...prev, orientation: nextOrientation };
    });
  };

  const miniMenuCls = `transition-opacity duration-200 ${
    controlsVisible || dragging
      ? 'opacity-100 pointer-events-auto'
      : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
  }`;

  return (
    <div
      ref={rootRef}
      style={
        isFloating
          ? {
              position: 'fixed',
              left: `${layout.x}px`,
              top: `${layout.y}px`,
              zIndex: 36,
            }
          : undefined
      }
      onPointerEnter={() => revealControlsBriefly()}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') revealControlsBriefly();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse' && !dragRef.current?.moved) {
          if (hideTimerRef.current !== null) {
            window.clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
          }
          setControlsVisible(false);
        }
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        revealControlsBriefly();
      }}
      onPointerDownCapture={handleStartDrag}
      onDoubleClick={() => {
        if (!layout.locked && isFloating) {
          onChangeLayout((prev) => ({ ...prev, x: null, y: null, orientation: 'horizontal' }));
        }
      }}
      className={`group pointer-events-auto bg-transparent flex ${
        isVertical ? 'flex-col' : 'flex-row'
      } items-center gap-0.5 p-0.5 select-none ${
        layout.locked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing touch-none'
      }`}
    >
      <div
        className={`flex items-center gap-1 cursor-grab active:cursor-grabbing text-[#d5b777] ${miniMenuCls}`}
        title={t('hud.barDragTitle')}
      >
        {isVertical ? <GripHorizontal className="w-2.5 h-2.5" /> : <GripVertical className="w-2.5 h-2.5" />}
      </div>

      {/* HP Potion Z */}
      <button
        type="button"
        data-no-drag="1"
        onClick={() => onUsePotion('hp')}
        title={t('hud.hpPotTitle')}
        className="shaiya-slot-bg relative w-[24px] h-[24px] lg:w-[30px] lg:h-[30px] rounded-[2px] flex items-center justify-center hover:border-[#e57373] active:scale-95 overflow-hidden"
      >
        <ShaiyaSpriteIcon sheet="icon_somo" cell={29} className="w-full h-full block" />
        <span className="absolute bottom-0 right-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num text-[#e6d6b3] bg-black/80 px-[1px] rounded-tl">
          Z·{hpQty}
        </span>
      </button>

      {/* MP Potion X */}
      <button
        type="button"
        data-no-drag="1"
        onClick={() => onUsePotion('mp')}
        title={t('hud.mpPotTitle')}
        className="shaiya-slot-bg relative w-[24px] h-[24px] lg:w-[30px] lg:h-[30px] rounded-[2px] flex items-center justify-center hover:border-[#60a5fa] active:scale-95 overflow-hidden"
      >
        <ShaiyaSpriteIcon sheet="icon_somo" cell={35} className="w-full h-full block" />
        <span className="absolute bottom-0 right-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num text-[#e6d6b3] bg-black/80 px-[1px] rounded-tl">
          X·{mpQty}
        </span>
      </button>

      {/* SP Potion C */}
      <button
        type="button"
        data-no-drag="1"
        onClick={() => onUsePotion('sp')}
        title={t('hud.hpPotTitle')}
        className="shaiya-slot-bg relative w-[24px] h-[24px] lg:w-[30px] lg:h-[30px] rounded-[2px] flex items-center justify-center hover:border-[#fde047] active:scale-95 overflow-hidden"
      >
        <ShaiyaSpriteIcon sheet="icon_somo" cell={38} className="w-full h-full block" />
        <span className="absolute bottom-0 right-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num text-[#e6d6b3] bg-black/80 px-[1px] rounded-tl">
          C·{spQty}
        </span>
      </button>

      <div className={`flex ${isVertical ? 'flex-row' : 'flex-col'} items-center gap-[2px] ${miniMenuCls}`}>
        <button
          type="button"
          data-no-drag="1"
          onClick={handleToggleOrientation}
          className="w-4 h-4 flex items-center justify-center bg-[#241b12] border border-[#6c542b] rounded-[2px] hover:border-[#cfa754] overflow-hidden"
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
          onClick={() => {
            revealControlsBriefly();
            onChangeLayout((prev) => ({ ...prev, locked: !prev.locked }));
          }}
          className="w-4 h-4 flex items-center justify-center text-[8px] text-[#f2ca68] hover:text-white"
          title={layout.locked ? t('hud.barUnlockTitle') : t('hud.barLockTitle')}
        >
          {layout.locked ? <Lock className="w-2.5 h-2.5 text-[#f59e0b]" /> : <Unlock className="w-2.5 h-2.5" />}
        </button>
      </div>

      {isFloating && (
        <button
          type="button"
          data-no-drag="1"
          onClick={() => {
            revealControlsBriefly();
            onChangeLayout((prev) => ({ ...prev, x: null, y: null, orientation: 'horizontal' }));
          }}
          className={`w-4 h-4 flex items-center justify-center text-[8px] text-[#f2ca68] hover:text-white ${miniMenuCls}`}
          title={t('hud.barResetPosTitle')}
        >
          <RotateCcw className="w-2.5 h-2.5" />
        </button>
      )}
    </div>
  );
};

export const ElementSwapBar: React.FC<{
  inventory: InventoryItem[];
  customGlbCostumes?: CustomGlbCostumeMeta[];
  activeCustomGlbId?: string | null;
  quickSlots: (string | null)[]; // length 4 item IDs or "glb:<id>"
  layout: ElementSwapLayoutState;
  onChangeLayout: (
    next: ElementSwapLayoutState | ((prev: ElementSwapLayoutState) => ElementSwapLayoutState)
  ) => void;
  onSwapSlot: (slotIdx: number) => void;
  onAssignSlot: (slotIdx: number, itemId: string | null) => void;
  onUploadGlbForSlot?: (slotIdx: number, file: File) => Promise<void> | void;
  onSyncPatchMobile?: () => Promise<void> | void;
  patchSyncBusy?: boolean;
}> = ({
  inventory,
  customGlbCostumes = [],
  activeCustomGlbId = null,
  quickSlots,
  layout,
  onChangeLayout,
  onSwapSlot,
  onAssignSlot,
  onUploadGlbForSlot,
  onSyncPatchMobile,
  patchSyncBusy = false,
}) => {
  const { lang, t } = useI18n();
  const [pickerSlotIdx, setPickerSlotIdx] = useState<number | null>(null);
  const [pickerPlacement, setPickerPlacement] = useState<{ openBelow: boolean; alignLeft: boolean }>({
    openBelow: false,
    alignLeft: false,
  });
  const barRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetSlotRef = useRef<number>(0);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
    moved: boolean;
  } | null>(null);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  const revealControlsBriefly = () => {
    setControlsVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
      hideTimerRef.current = null;
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const isVertical = layout.orientation === 'vertical';
  const isFloating = layout.x !== null && layout.y !== null;

  const candidateItems = inventory.filter(
    (i) => i.kind === 'weapon' || i.kind === 'armor' || i.kind === 'costume' || i.kind === 'shield'
  );

  // Keep floating position inside viewport if orientation or screen size changes
  useEffect(() => {
    if (!isFloating) return;
    const reclamp = () => {
      const el = barRef.current;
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
  }, [isFloating, isVertical, layout.showAll, onChangeLayout]);

  useEffect(() => {
    const cancelDrag = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      setDragging(false);
    };
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        cancelDrag();
        return;
      }
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved && Math.hypot(dx, dy) < 6) return;
      d.moved = true;
      setDragging(true);
      revealControlsBriefly();
      const el = barRef.current;
      const rect = el?.getBoundingClientRect();
      const w = rect?.width ?? 170;
      const h = rect?.height ?? 38;
      const clamped = clampHotbarPos(d.originLeft + dx, d.originTop + dy, w, h);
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
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', cancelDrag);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', cancelDrag);
    };
  }, [onChangeLayout]);

  useEffect(() => {
    const onGlobalReset = () => {
      onChangeLayout((prev) => ({ ...prev, x: null, y: null, orientation: 'horizontal' }));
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
    revealControlsBriefly();
    if (layout.locked) return;
    if ((e.target as HTMLElement)?.closest('button[data-no-drag="1"], [data-swap-picker="1"], input, label')) {
      return;
    }
    const el = barRef.current;
    if (!el) return;
    e.stopPropagation();
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false,
    };
  };

  const handleToggleOrientation = () => {
    revealControlsBriefly();
    const nextOrientation: 'horizontal' | 'vertical' = isVertical ? 'horizontal' : 'vertical';
    const el = barRef.current;
    const rect = el?.getBoundingClientRect();
    onChangeLayout((prev) => {
      if (nextOrientation === 'vertical' && (prev.x === null || prev.y === null) && rect) {
        const clamped = clampHotbarPos(rect.right - rect.height, rect.top - 96, rect.height, rect.width);
        return { ...prev, orientation: nextOrientation, x: clamped.x, y: clamped.y };
      }
      if (prev.x !== null && prev.y !== null && rect) {
        const clamped = clampHotbarPos(prev.x, prev.y, rect.height, rect.width);
        return { ...prev, orientation: nextOrientation, x: clamped.x, y: clamped.y };
      }
      return { ...prev, orientation: nextOrientation };
    });
  };

  const openPickerForSlot = (slotIdx: number) => {
    revealControlsBriefly();
    if (pickerSlotIdx === slotIdx) {
      setPickerSlotIdx(null);
      return;
    }
    const rect = barRef.current?.getBoundingClientRect();
    if (rect && typeof window !== 'undefined') {
      setPickerPlacement({
        openBelow: rect.top < 250,
        alignLeft: rect.left < Math.min(250, window.innerWidth * 0.45),
      });
    } else {
      setPickerPlacement({ openBelow: false, alignLeft: false });
    }
    setPickerSlotIdx(slotIdx);
  };

  useEffect(() => {
    if (pickerSlotIdx === null) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setPickerSlotIdx(null);
      }
    };
    window.addEventListener('pointerdown', onDocPointerDown);
    return () => window.removeEventListener('pointerdown', onDocPointerDown);
  }, [pickerSlotIdx]);

  const controlBtnCls =
    'w-[16px] h-[16px] lg:w-[19px] lg:h-[19px] flex items-center justify-center text-[8px] lg:text-[9px] font-shaiya-num text-[#f2ca68] bg-[#241b12] border border-[#6c542b] rounded-[2px] hover:border-[#cfa754] shrink-0 overflow-hidden';

  const miniMenuCls = `transition-opacity duration-200 ${
    controlsVisible || dragging
      ? 'opacity-100 pointer-events-auto'
      : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
  }`;

  return (
    <div
      ref={barRef}
      style={
        isFloating
          ? {
              position: 'fixed',
              left: `${layout.x}px`,
              top: `${layout.y}px`,
              zIndex: 36,
            }
          : undefined
      }
      onPointerEnter={() => revealControlsBriefly()}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') revealControlsBriefly();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse' && !dragRef.current?.moved) {
          if (hideTimerRef.current !== null) {
            window.clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
          }
          setControlsVisible(false);
        }
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        handleStartDrag(e);
      }}
      className={`group pointer-events-auto flex ${
        isVertical ? 'flex-col items-center' : 'items-center justify-center'
      } gap-1 max-w-full select-none`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".glb,.gltf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file || !onUploadGlbForSlot) return;
          void onUploadGlbForSlot(uploadTargetSlotRef.current, file);
          setPickerSlotIdx(null);
        }}
      />

      <div
        className={`bg-transparent flex ${
          isVertical ? 'flex-col items-center' : 'items-center'
        } p-0.5 gap-0.5`}
      >
        {/* Drag Handle + Orientation/Lock/Reset Controls (auto-hidden until hover or touch) */}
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
          } shrink-0 ${miniMenuCls}`}
        >
          <div className="flex items-center gap-[2px]">
            <span
              className="w-[16px] h-[16px] lg:w-[19px] lg:h-[19px] flex items-center justify-center text-[#d5b777] bg-[#1c150e] border border-[#564324] rounded-[2px]"
              title={t('hud.barDragTitle')}
            >
              {isVertical ? <GripHorizontal className="w-2.5 h-2.5" /> : <GripVertical className="w-2.5 h-2.5" />}
            </span>

            <button
              type="button"
              data-no-drag="1"
              onClick={() => {
                revealControlsBriefly();
                onChangeLayout((prev) => ({ ...prev, showAll: !prev.showAll }));
              }}
              className={`${controlBtnCls} ${
                layout.showAll ? 'border-[#d3aa52] bg-[#3b2d18] text-[#fde68a]' : ''
              }`}
              title={layout.showAll ? 'Quitar 2ª fila (4 huecos)' : 'Añadir 2ª fila (+4 huecos)'}
            >
              <img
                src={
                  layout.showAll
                    ? '/shaiya/ui/hud/sprites/btn_minus.png'
                    : '/shaiya/ui/hud/sprites/btn_plus.png'
                }
                alt={layout.showAll ? '8' : '+4'}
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
              onClick={() => {
                revealControlsBriefly();
                onChangeLayout((prev) => ({ ...prev, locked: !prev.locked }));
              }}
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
                onClick={() => {
                  revealControlsBriefly();
                  onChangeLayout((prev) => ({
                    ...prev,
                    x: null,
                    y: null,
                    orientation: 'horizontal',
                  }));
                }}
                className={controlBtnCls}
                title={t('hud.barResetPosTitle')}
              >
                <RotateCcw className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        </div>

        {/* Slots: Row 1 (0-3) and optional Row 2 (4-7) */}
        <div className={`flex ${isVertical ? 'flex-row gap-[2px]' : 'flex-col gap-[2px]'}`}>
          <div className={`flex ${isVertical ? 'flex-col' : 'flex-row'} items-center gap-[1.5px] lg:gap-[2px]`}>
            {[0, 1, 2, 3].map((slotIdx) => {
              const slotRef = quickSlots[slotIdx];
              const glbItem = resolveGlbFromSwapRef(slotRef, customGlbCostumes);
              const item = glbItem || !slotRef ? null : inventory.find((i) => i.id === slotRef) ?? null;
              const hasEntry = Boolean(glbItem || item);
              const isEquipped = glbItem ? activeCustomGlbId === glbItem.id : Boolean(item?.equipped);
              const isPickerOpen = pickerSlotIdx === slotIdx;

              return (
                <div key={`swap-slot-${slotIdx}`} className="relative">
                  <button
                    type="button"
                    data-no-drag="1"
                    onClick={() => {
                      if (hasEntry) {
                        onSwapSlot(slotIdx);
                      } else {
                        openPickerForSlot(slotIdx);
                      }
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      openPickerForSlot(slotIdx);
                    }}
                    title={
                      glbItem
                        ? `${glbItem.name} (Traje .GLB) · Tocar para equipar e intercambiar (Click derecho para cambiar)`
                        : item
                          ? `${translateItemName(item.name, lang)} (${item.kind}) · Tocar para equipar e intercambiar (Click derecho para cambiar)`
                          : `Hueco de Cambio #${slotIdx + 1} (Tocar para asignar arma, pecho o traje .GLB)`
                    }
                    className={`shaiya-slot-bg relative w-[26px] h-[26px] lg:w-[30px] lg:h-[30px] rounded-[2px] border flex items-center justify-center overflow-hidden active:scale-95 ${
                      isEquipped
                        ? 'border-[#f4c553] shadow-[0_0_8px_rgba(244,197,83,0.4)]'
                        : glbItem
                          ? 'border-[#a855f7]/80 text-[#f3e8ff]'
                          : item
                            ? 'border-[#8e6f38] text-[#f3ead3]'
                            : 'border-[#5a4729] text-[#6d5f44]'
                    }`}
                  >
                    {glbItem ? (
                      <>
                        <div className="flex flex-col items-center justify-center leading-none">
                          <Sparkles className="w-3 h-3 text-[#e879f9]" />
                          <span className="text-[5.5px] font-bold tracking-tight text-[#f5d0fe]">GLB</span>
                        </div>
                        <span className="absolute top-0 left-0.5 text-[6px] font-shaiya-num text-[#ffd86b] font-bold leading-none">
                          {slotIdx + 1}
                        </span>
                        {isEquipped && (
                          <span className="absolute bottom-0 left-0 text-[5.5px] font-bold bg-black/80 text-[#4ade80] px-[1px] leading-none">
                            EQ
                          </span>
                        )}
                      </>
                    ) : item ? (
                      <>
                        <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                        <span className="absolute top-0 left-0.5 text-[6px] font-shaiya-num text-[#ffd86b] font-bold leading-none">
                          {slotIdx + 1}
                        </span>
                        {isEquipped && (
                          <span className="absolute bottom-0 left-0 text-[5.5px] font-bold bg-black/80 text-[#4ade80] px-[1px] leading-none">
                            EQ
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-[9px] font-shaiya-num font-bold">{slotIdx + 1}</span>
                    )}
                  </button>

                  {/* Inline Item & .GLB Selector Picker */}
                  {isPickerOpen && (
                    <div
                      data-swap-picker="1"
                      className={`absolute ${
                        pickerPlacement.openBelow ? 'top-full mt-1' : 'bottom-full mb-1'
                      } ${
                        pickerPlacement.alignLeft ? 'left-0' : 'right-0'
                      } z-[70] w-60 max-w-[calc(100vw-24px)] max-h-60 overflow-y-auto shaiya-panel p-1.5 rounded border border-[#8e6f38] bg-[#14110d]/98 shadow-2xl space-y-1`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-[#f6d57a] border-b border-[#433621] pb-1">
                        <span>Seleccionar #{slotIdx + 1}</span>
                        <button
                          type="button"
                          data-no-drag="1"
                          onClick={() => setPickerSlotIdx(null)}
                          className="text-xs px-1 text-[#d6ccb2] hover:text-white"
                        >
                          ×
                        </button>
                      </div>

                      {hasEntry && (
                        <button
                          type="button"
                          data-no-drag="1"
                          onClick={() => {
                            onAssignSlot(slotIdx, null);
                            setPickerSlotIdx(null);
                          }}
                          className="w-full text-left text-[9.5px] px-1.5 py-1 rounded bg-[#3a1414] text-[#fca5a5] hover:bg-[#521c1c]"
                        >
                          🗑 Limpiar hueco
                        </button>
                      )}

                      {(onUploadGlbForSlot || onSyncPatchMobile) && (
                        <div className="flex items-center gap-1">
                          {onUploadGlbForSlot && (
                            <button
                              type="button"
                              data-no-drag="1"
                              onClick={() => {
                                uploadTargetSlotRef.current = slotIdx;
                                fileInputRef.current?.click();
                              }}
                              className="flex-1 flex items-center justify-center gap-1 text-[9px] px-1.5 py-1 rounded bg-[#32174d] border border-[#a855f7]/60 text-[#f3e8ff] hover:bg-[#442068]"
                            >
                              <Upload className="w-2.5 h-2.5" />
                              <span>Cargar .GLB</span>
                            </button>
                          )}
                          {onSyncPatchMobile && (
                            <button
                              type="button"
                              data-no-drag="1"
                              disabled={patchSyncBusy}
                              onClick={() => void onSyncPatchMobile()}
                              title="Actualizar trajes .GLB desde patch_mobile"
                              className="flex items-center justify-center gap-1 text-[9px] px-1.5 py-1 rounded bg-[#142e28] border border-[#10b981]/60 text-[#a7f3d0] hover:bg-[#193b33] disabled:opacity-50"
                            >
                              <RefreshCw className={`w-2.5 h-2.5 ${patchSyncBusy ? 'animate-spin' : ''}`} />
                              <span>Patch</span>
                            </button>
                          )}
                        </div>
                      )}

                      {customGlbCostumes.length > 0 && (
                        <div className="space-y-1 pt-0.5">
                          <div className="text-[8.5px] uppercase tracking-wider text-[#d8b4fe] font-bold px-0.5">
                            Trajes .GLB ({customGlbCostumes.length})
                          </div>
                          {customGlbCostumes.map((glb) => {
                            const eq = activeCustomGlbId === glb.id;
                            return (
                              <button
                                key={`cand-glb-${glb.id}`}
                                type="button"
                                data-no-drag="1"
                                onClick={() => {
                                  onAssignSlot(slotIdx, makeGlbSwapRef(glb.id));
                                  setPickerSlotIdx(null);
                                }}
                                className="w-full flex items-center gap-1.5 text-left text-[9.5px] px-1.5 py-1 rounded bg-[#1f122b] hover:bg-[#311b44] border border-[#7e22ce]/50 text-[#f5d0fe] truncate"
                              >
                                <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                                  <Sparkles className="w-3 h-3 text-[#e879f9]" />
                                </div>
                                <span className="truncate flex-1">{glb.name}</span>
                                <span className="text-[7.5px] text-[#c084fc] font-bold">GLB</span>
                                {eq && <span className="text-[8px] text-[#4ade80] font-bold">EQ</span>}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {candidateItems.length > 0 && (
                        <div className="space-y-1 pt-0.5">
                          <div className="text-[8.5px] uppercase tracking-wider text-[#d8b760] font-bold px-0.5">
                            Equipo / Trajes ({candidateItems.length})
                          </div>
                          {candidateItems.map((ci) => (
                            <button
                              key={`cand-${ci.id}`}
                              type="button"
                              data-no-drag="1"
                              onClick={() => {
                                onAssignSlot(slotIdx, ci.id);
                                setPickerSlotIdx(null);
                              }}
                              className="w-full flex items-center gap-1.5 text-left text-[9.5px] px-1.5 py-1 rounded bg-black/60 hover:bg-[#322718] border border-[#4c3e25] text-[#f3ead3] truncate"
                            >
                              <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                                <ItemSpriteIcon sheet={ci.spriteSheet} cell={ci.spriteCell} accent={ci.accent} />
                              </div>
                              <span className="truncate flex-1">{translateItemName(ci.name, lang)}</span>
                              {ci.equipped && <span className="text-[8px] text-[#4ade80] font-bold">EQ</span>}
                            </button>
                          ))}
                        </div>
                      )}

                      {customGlbCostumes.length === 0 && candidateItems.length === 0 && (
                        <p className="text-[9.5px] text-[#b8ae96] py-1 text-center">
                          No hay armas, armaduras o trajes .GLB cargados
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {layout.showAll && (
            <div className={`flex ${isVertical ? 'flex-col' : 'flex-row'} items-center gap-[1.5px] lg:gap-[2px]`}>
              {[4, 5, 6, 7].map((slotIdx) => {
                const slotRef = quickSlots[slotIdx];
                const glbItem = resolveGlbFromSwapRef(slotRef, customGlbCostumes);
                const item = glbItem || !slotRef ? null : inventory.find((i) => i.id === slotRef) ?? null;
                const hasEntry = Boolean(glbItem || item);
                const isEquipped = glbItem ? activeCustomGlbId === glbItem.id : Boolean(item?.equipped);
                const isPickerOpen = pickerSlotIdx === slotIdx;

                return (
                  <div key={`swap-slot-${slotIdx}`} className="relative">
                    <button
                      type="button"
                      data-no-drag="1"
                      onClick={() => {
                        if (hasEntry) {
                          onSwapSlot(slotIdx);
                        } else {
                          openPickerForSlot(slotIdx);
                        }
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        openPickerForSlot(slotIdx);
                      }}
                      title={
                        glbItem
                          ? `${glbItem.name} (Traje .GLB) · Tocar para equipar e intercambiar`
                          : item
                            ? `${translateItemName(item.name, lang)} (${item.kind}) · Tocar para equipar e intercambiar`
                            : `Hueco de Cambio #${slotIdx + 1} (Tocar para asignar arma, pecho o traje .GLB)`
                      }
                      className={`shaiya-slot-bg relative w-[26px] h-[26px] lg:w-[30px] lg:h-[30px] rounded-[2px] border flex items-center justify-center overflow-hidden active:scale-95 ${
                        isEquipped
                          ? 'border-[#f4c553] shadow-[0_0_8px_rgba(244,197,83,0.4)]'
                          : glbItem
                            ? 'border-[#a855f7]/80 text-[#f3e8ff]'
                            : item
                              ? 'border-[#8e6f38] text-[#f3ead3]'
                              : 'border-[#5a4729] text-[#6d5f44]'
                      }`}
                    >
                      {glbItem ? (
                        <>
                          <div className="flex flex-col items-center justify-center leading-none">
                            <Sparkles className="w-3 h-3 text-[#e879f9]" />
                            <span className="text-[5.5px] font-bold tracking-tight text-[#f5d0fe]">GLB</span>
                          </div>
                          <span className="absolute top-0 left-0.5 text-[6px] font-shaiya-num text-[#ffd86b] font-bold leading-none">
                            {slotIdx + 1}
                          </span>
                          {isEquipped && (
                            <span className="absolute bottom-0 left-0 text-[5.5px] font-bold bg-black/80 text-[#4ade80] px-[1px] leading-none">
                              EQ
                            </span>
                          )}
                        </>
                      ) : item ? (
                        <>
                          <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                          <span className="absolute top-0 left-0.5 text-[6px] font-shaiya-num text-[#ffd86b] font-bold leading-none">
                            {slotIdx + 1}
                          </span>
                          {isEquipped && (
                            <span className="absolute bottom-0 left-0 text-[5.5px] font-bold bg-black/80 text-[#4ade80] px-[1px] leading-none">
                              EQ
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[9px] font-shaiya-num font-bold">{slotIdx + 1}</span>
                      )}
                    </button>

                    {/* Inline Item & .GLB Selector Picker */}
                    {isPickerOpen && (
                      <div
                        data-swap-picker="1"
                        className={`absolute ${
                          pickerPlacement.openBelow ? 'top-full mt-1' : 'bottom-full mb-1'
                        } ${
                          pickerPlacement.alignLeft ? 'left-0' : 'right-0'
                        } z-[70] w-60 max-w-[calc(100vw-24px)] max-h-60 overflow-y-auto shaiya-panel p-1.5 rounded border border-[#8e6f38] bg-[#14110d]/98 shadow-2xl space-y-1`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-[#f6d57a] border-b border-[#433621] pb-1">
                          <span>Seleccionar #{slotIdx + 1}</span>
                          <button
                            type="button"
                            data-no-drag="1"
                            onClick={() => setPickerSlotIdx(null)}
                            className="text-xs px-1 text-[#d6ccb2] hover:text-white"
                          >
                            ×
                          </button>
                        </div>

                        {hasEntry && (
                          <button
                            type="button"
                            data-no-drag="1"
                            onClick={() => {
                              onAssignSlot(slotIdx, null);
                              setPickerSlotIdx(null);
                            }}
                            className="w-full text-left text-[9.5px] px-1.5 py-1 rounded bg-[#3a1414] text-[#fca5a5] hover:bg-[#521c1c]"
                          >
                            🗑 Limpiar hueco
                          </button>
                        )}

                        {(onUploadGlbForSlot || onSyncPatchMobile) && (
                          <div className="flex items-center gap-1">
                            {onUploadGlbForSlot && (
                              <button
                                type="button"
                                data-no-drag="1"
                                onClick={() => {
                                  uploadTargetSlotRef.current = slotIdx;
                                  fileInputRef.current?.click();
                                }}
                                className="flex-1 flex items-center justify-center gap-1 text-[9px] px-1.5 py-1 rounded bg-[#32174d] border border-[#a855f7]/60 text-[#f3e8ff] hover:bg-[#442068]"
                              >
                                <Upload className="w-2.5 h-2.5" />
                                <span>Cargar .GLB</span>
                              </button>
                            )}
                            {onSyncPatchMobile && (
                              <button
                                type="button"
                                data-no-drag="1"
                                disabled={patchSyncBusy}
                                onClick={() => void onSyncPatchMobile()}
                                title="Actualizar trajes .GLB desde patch_mobile"
                                className="flex items-center justify-center gap-1 text-[9px] px-1.5 py-1 rounded bg-[#142e28] border border-[#10b981]/60 text-[#a7f3d0] hover:bg-[#193b33] disabled:opacity-50"
                              >
                                <RefreshCw className={`w-2.5 h-2.5 ${patchSyncBusy ? 'animate-spin' : ''}`} />
                                <span>Patch</span>
                              </button>
                            )}
                          </div>
                        )}

                        {customGlbCostumes.length > 0 && (
                          <div className="space-y-1 pt-0.5">
                            <div className="text-[8.5px] uppercase tracking-wider text-[#d8b4fe] font-bold px-0.5">
                              Trajes .GLB ({customGlbCostumes.length})
                            </div>
                            {customGlbCostumes.map((glb) => {
                              const eq = activeCustomGlbId === glb.id;
                              return (
                                <button
                                  key={`cand-glb-${glb.id}`}
                                  type="button"
                                  data-no-drag="1"
                                  onClick={() => {
                                    onAssignSlot(slotIdx, makeGlbSwapRef(glb.id));
                                    setPickerSlotIdx(null);
                                  }}
                                  className="w-full flex items-center gap-1.5 text-left text-[9.5px] px-1.5 py-1 rounded bg-[#1f122b] hover:bg-[#311b44] border border-[#7e22ce]/50 text-[#f5d0fe] truncate"
                                >
                                  <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                                    <Sparkles className="w-3 h-3 text-[#e879f9]" />
                                  </div>
                                  <span className="truncate flex-1">{glb.name}</span>
                                  <span className="text-[7.5px] text-[#c084fc] font-bold">GLB</span>
                                  {eq && <span className="text-[8px] text-[#4ade80] font-bold">EQ</span>}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {candidateItems.length > 0 && (
                          <div className="space-y-1 pt-0.5">
                            <div className="text-[8.5px] uppercase tracking-wider text-[#d8b760] font-bold px-0.5">
                              Equipo / Trajes ({candidateItems.length})
                            </div>
                            {candidateItems.map((ci) => (
                              <button
                                key={`cand-${ci.id}`}
                                type="button"
                                data-no-drag="1"
                                onClick={() => {
                                  onAssignSlot(slotIdx, ci.id);
                                  setPickerSlotIdx(null);
                                }}
                                className="w-full flex items-center gap-1.5 text-left text-[9.5px] px-1.5 py-1 rounded bg-black/60 hover:bg-[#322718] border border-[#4c3e25] text-[#f3ead3] truncate"
                              >
                                <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                                  <ItemSpriteIcon sheet={ci.spriteSheet} cell={ci.spriteCell} accent={ci.accent} />
                                </div>
                                <span className="truncate flex-1">{translateItemName(ci.name, lang)}</span>
                                {ci.equipped && <span className="text-[8px] text-[#4ade80] font-bold">EQ</span>}
                              </button>
                            ))}
                          </div>
                        )}

                        {customGlbCostumes.length === 0 && candidateItems.length === 0 && (
                          <p className="text-[9.5px] text-[#b8ae96] py-1 text-center">
                            No hay armas, armaduras o trajes .GLB cargados
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

