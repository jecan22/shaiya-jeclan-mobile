import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GripVertical, Lock, RotateCcw, Unlock } from 'lucide-react';

export type HudWidgetId =
  | 'playerFrame'
  | 'blessingBar'
  | 'expBar'
  | 'minimap'
  | 'targetFrame'
  | 'buffStrip'
  | 'partyPanel'
  | 'bottomDock'
  | 'mountBar'
  | 'autoMoveBar'
  | 'autoCombatBar'
  | 'serverStatusBar'
  | 'mapQuickActionsBar'
  | 'attackCluster';

export interface HudWidgetPos {
  x: number;
  y: number;
}

export type HudPositionsMap = Partial<Record<HudWidgetId, HudWidgetPos>>;
export type HudWidgetLocksMap = Partial<Record<HudWidgetId, boolean>>;

export const HUD_POSITIONS_STORAGE_KEY = 'shaiya_hud_positions_v1';
export const HUD_LOCK_STORAGE_KEY = 'shaiya_hud_locked_v1';
export const HUD_WIDGET_LOCKS_STORAGE_KEY = 'shaiya_hud_widget_locks_v1';
const HUD_RESET_EVENT = 'shaiya:hud-reset';
const HUD_SYNC_EVENT = 'shaiya:hud-sync';
const HUD_POS_SYNC_EVENT = 'shaiya:hud-pos-sync';

export function loadHudPositions(): HudPositionsMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(HUD_POSITIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: HudPositionsMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (
        v &&
        typeof v === 'object' &&
        typeof (v as HudWidgetPos).x === 'number' &&
        typeof (v as HudWidgetPos).y === 'number' &&
        Number.isFinite((v as HudWidgetPos).x) &&
        Number.isFinite((v as HudWidgetPos).y)
      ) {
        out[k as HudWidgetId] = { x: (v as HudWidgetPos).x, y: (v as HudWidgetPos).y };
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveHudPositions(map: HudPositionsMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HUD_POSITIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function loadHudLocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(HUD_LOCK_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function loadWidgetLocks(): HudWidgetLocksMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(HUD_WIDGET_LOCKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: HudWidgetLocksMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'boolean') out[k as HudWidgetId] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function isHudWidgetLocked(id: HudWidgetId): boolean {
  if (loadHudLocked()) return true;
  return Boolean(loadWidgetLocks()[id]);
}

export function setHudWidgetLocked(id: HudWidgetId, locked: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const map = loadWidgetLocks();
    if (locked) {
      map[id] = true;
    } else {
      delete map[id];
      if (loadHudLocked()) {
        window.localStorage.setItem(HUD_LOCK_STORAGE_KEY, '0');
      }
    }
    window.localStorage.setItem(HUD_WIDGET_LOCKS_STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent(HUD_SYNC_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function saveHudLocked(locked: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HUD_LOCK_STORAGE_KEY, locked ? '1' : '0');
    if (!locked) {
      window.localStorage.removeItem(HUD_WIDGET_LOCKS_STORAGE_KEY);
    }
    window.dispatchEvent(new CustomEvent(HUD_SYNC_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function resetAllHudPositions(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(HUD_POSITIONS_STORAGE_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(HUD_RESET_EVENT));
}

export function clampWidgetPos(x: number, y: number, w: number, h: number): HudWidgetPos {
  if (typeof window === 'undefined') return { x, y };
  const padX = 8;
  const padY = 8;
  const safeW = Math.min(Math.max(24, w), Math.max(24, window.innerWidth - padX * 2));
  const safeH = Math.min(Math.max(16, h), Math.max(16, window.innerHeight - padY * 2));
  const maxX = Math.max(padX, window.innerWidth - safeW - padX);
  const maxY = Math.max(padY, window.innerHeight - safeH - padY);
  return {
    x: Math.max(padX, Math.min(maxX, Math.round(x))),
    y: Math.max(padY, Math.min(maxY, Math.round(y))),
  };
}

export function useHudWidgetPosition(id: HudWidgetId) {
  const [pos, setPos] = useState<HudWidgetPos | null>(() => loadHudPositions()[id] ?? null);
  const [globalLocked, setGlobalLocked] = useState<boolean>(() => loadHudLocked());
  const [widgetLocked, setWidgetLockedState] = useState<boolean>(() => Boolean(loadWidgetLocks()[id]));

  useEffect(() => {
    const onReset = () => setPos(null);
    const onSync = () => {
      setGlobalLocked(loadHudLocked());
      setWidgetLockedState(Boolean(loadWidgetLocks()[id]));
    };
    const onPosSync = (ev: Event) => {
      const detail = (ev as CustomEvent<{ id?: HudWidgetId }>).detail;
      if (!detail?.id || detail.id === id) {
        setPos(loadHudPositions()[id] ?? null);
      }
    };
    window.addEventListener(HUD_RESET_EVENT, onReset);
    window.addEventListener(HUD_SYNC_EVENT, onSync);
    window.addEventListener(HUD_POS_SYNC_EVENT, onPosSync);
    return () => {
      window.removeEventListener(HUD_RESET_EVENT, onReset);
      window.removeEventListener(HUD_SYNC_EVENT, onSync);
      window.removeEventListener(HUD_POS_SYNC_EVENT, onPosSync);
    };
  }, [id]);

  const updatePos = useCallback(
    (next: HudWidgetPos | null) => {
      setPos(next);
      const map = loadHudPositions();
      if (next) {
        map[id] = next;
      } else {
        delete map[id];
      }
      saveHudPositions(map);
      window.dispatchEvent(new CustomEvent(HUD_POS_SYNC_EVENT, { detail: { id } }));
    },
    [id]
  );

  const locked = globalLocked || widgetLocked;
  const toggleWidgetLock = useCallback(() => {
    setHudWidgetLocked(id, !locked);
  }, [id, locked]);

  return { pos, updatePos, locked, globalLocked, widgetLocked, toggleWidgetLock };
}

interface DraggableHudWidgetProps {
  id: HudWidgetId;
  label?: string;
  className?: string;
  floatingWidthClass?: string;
  handlePosition?: 'left' | 'top-left' | 'top-right' | 'hidden';
  zIndex?: number;
  allowDragOnBody?: boolean;
  children: React.ReactNode;
}

export const DraggableHudWidget: React.FC<DraggableHudWidgetProps> = ({
  id,
  label,
  className = '',
  floatingWidthClass,
  handlePosition = 'left',
  zIndex = 30,
  allowDragOnBody = true,
  children,
}) => {
  const { pos, updatePos, locked, globalLocked, toggleWidgetLock } = useHudWidgetPosition(id);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const justDraggedRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
    moved: boolean;
    threshold: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [handleVisible, setHandleVisible] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const [floatingWidth, setFloatingWidth] = useState<number | null>(null);

  const revealHandleBriefly = useCallback(() => {
    setHandleVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setHandleVisible(false);
      hideTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const isFloating = pos !== null;

  useEffect(() => {
    if (!isFloating) {
      setFloatingWidth(null);
      return;
    }
    const reclamp = () => {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const clamped = clampWidgetPos(pos.x, pos.y, rect.width, rect.height);
      if (clamped.x !== pos.x || clamped.y !== pos.y) {
        updatePos(clamped);
      }
    };
    const raf = window.requestAnimationFrame(reclamp);
    window.addEventListener('resize', reclamp);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && rootRef.current) {
      ro = new ResizeObserver(reclamp);
      ro.observe(rootRef.current);
    }
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', reclamp);
      ro?.disconnect();
    };
  }, [isFloating, pos, updatePos]);

  useEffect(() => {
    const cancelDrag = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      setDragging(false);
      window.setTimeout(() => {
        justDraggedRef.current = false;
      }, 40);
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
      if (!d.moved && Math.hypot(dx, dy) < d.threshold) return;
      d.moved = true;
      justDraggedRef.current = true;
      setDragging(true);
      revealHandleBriefly();
      const el = rootRef.current;
      const rect = el?.getBoundingClientRect();
      const w = rect && rect.width > 0 ? rect.width : 180;
      const h = rect && rect.height > 0 ? rect.height : 48;
      const clamped = clampWidgetPos(d.originLeft + dx, d.originTop + dy, w, h);
      updatePos(clamped);
    };
    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d?.active || d.pointerId !== e.pointerId) return;
      const wasMoved = d.moved;
      dragRef.current = null;
      setDragging(false);
      if (wasMoved) {
        revealHandleBriefly();
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 40);
      } else {
        justDraggedRef.current = false;
      }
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
  }, [revealHandleBriefly, updatePos]);

  const startDrag = (e: React.PointerEvent, force = false) => {
    if (locked) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (!force && target?.closest('input, select, textarea, option, [data-no-drag="1"]')) {
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    e.stopPropagation();
    if (id === 'expBar' && floatingWidth === null) {
      setFloatingWidth(Math.min(Math.max(280, Math.round(rect.width)), window.innerWidth - 16));
    }
    justDraggedRef.current = false;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false,
      threshold: force ? 4 : 10,
    };
  };

  const resetThis = (e: React.MouseEvent) => {
    e.stopPropagation();
    updatePos(null);
    setFloatingWidth(null);
  };

  // Keep overlay handles strictly inside the widget bounding box so they can never clip off-screen
  const handleStyle =
    handlePosition === 'top-left'
      ? 'absolute top-0.5 left-0.5 z-20'
      : handlePosition === 'top-right'
        ? 'absolute top-0.5 right-0.5 z-20'
        : 'shrink-0 self-stretch flex items-center z-20';

  const showHandle = handlePosition !== 'hidden' && (!locked || !globalLocked);

  return (
    <div
      ref={rootRef}
      style={
        isFloating
          ? {
              position: 'fixed',
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              zIndex: dragging ? zIndex + 15 : zIndex,
              width: floatingWidth ? `${floatingWidth}px` : undefined,
              maxWidth: 'calc(100vw - 16px)',
            }
          : undefined
      }
      onPointerDownCapture={(e) => {
        if (allowDragOnBody) startDrag(e, false);
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
      }}
      onClickCapture={(e) => {
        if (justDraggedRef.current) {
          e.preventDefault();
          e.stopPropagation();
          justDraggedRef.current = false;
        }
      }}
      className={`pointer-events-auto group relative flex items-center select-none ${
        !locked && allowDragOnBody ? 'cursor-grab active:cursor-grabbing' : ''
      } ${dragging ? 'ring-1 ring-[#fde047]/80 rounded shadow-[0_0_12px_rgba(253,224,71,0.35)]' : ''} ${
        isFloating && floatingWidthClass ? floatingWidthClass : ''
      } ${className}`}
    >
      {showHandle && (
        <div
          data-hud-drag-handle="1"
          onPointerDown={(e) => {
            if (!locked) startDrag(e, true);
          }}
          onDoubleClick={(e) => {
            if (!locked) resetThis(e);
          }}
          title={
            locked
              ? `${label ?? 'HUD'}: bloqueado (clic en candado para desbloquear)`
              : `${label ?? 'HUD'}: arrastra para mover (doble clic para restaurar)`
          }
          className={`${handleStyle} ${
            handlePosition === 'left'
              ? `w-[15px] px-[1px] mr-[1px] rounded-l bg-[#1b150e]/90 border border-[#6e5529]/80 text-[#cbb075] transition-opacity duration-200 flex flex-col items-center justify-center gap-0.5 ${
                  locked
                    ? 'opacity-0 pointer-events-none group-hover:opacity-95 group-hover:pointer-events-auto border-[#b45309]'
                    : handleVisible || dragging
                      ? 'opacity-100 pointer-events-auto border-[#e8c36c] text-[#fde047] cursor-grab active:cursor-grabbing touch-none'
                      : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto hover:border-[#e8c36c] hover:text-[#fde047] cursor-grab active:cursor-grabbing touch-none'
                }`
              : `px-1 py-0.5 rounded bg-[#1b150e]/92 border border-[#7c6130] text-[#d9bc7a] transition-opacity duration-200 flex items-center gap-1 shadow ${
                  locked
                    ? 'opacity-0 pointer-events-none group-hover:opacity-95 group-hover:pointer-events-auto border-[#b45309]'
                    : handleVisible || dragging
                      ? 'opacity-100 pointer-events-auto text-[#fde047] cursor-grab active:cursor-grabbing touch-none'
                      : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto hover:text-[#fde047] cursor-grab active:cursor-grabbing touch-none'
                }`
          }`}
        >
          {!locked && <GripVertical className="w-2.5 h-2.5 shrink-0" />}
          <button
            type="button"
            data-no-drag="1"
            onClick={(e) => {
              e.stopPropagation();
              toggleWidgetLock();
            }}
            title={locked ? 'Desbloquear esta barra' : 'Bloquear posición de esta barra'}
            className={`leading-none rounded-sm p-[1px] ${
              locked ? 'text-[#f59e0b] hover:text-[#fde68a]' : 'text-[#86efac]/85 hover:text-white'
            }`}
          >
            {locked ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
          </button>
          {isFloating && !locked && (
            <button
              type="button"
              data-no-drag="1"
              onClick={resetThis}
              title="Restaurar posición"
              className="text-[#fde047] hover:text-white leading-none"
            >
              <RotateCcw className="w-2.5 h-2.5" />
            </button>
          )}
        </div>
      )}
      <div className="min-w-0 flex-1 flex items-center justify-center">{children}</div>
    </div>
  );
};
