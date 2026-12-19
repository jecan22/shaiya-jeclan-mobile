import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock, Move, Unlock } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { ChatChannel, ChatMessage } from '../types/shaiya';
import { loadHudLocked } from './DraggableHudWidget';

export type AutoMoveMode = 'none' | 'walk' | 'run';

export const AutoMoveBar: React.FC<{
  autoMoveMode: AutoMoveMode;
  onToggleAutoMove: (mode: 'walk' | 'run') => void;
  onJump?: () => void;
}> = ({ autoMoveMode, onToggleAutoMove, onJump }) => {
  const { t } = useI18n();
  const walking = autoMoveMode === 'walk';
  const running = autoMoveMode === 'run';

  return (
    <div
      className="pointer-events-auto flex items-center gap-1.5 mb-1 select-none"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => onToggleAutoMove('walk')}
        aria-pressed={walking}
        title={walking ? t('chat.walkTitleActive') : t('chat.walkTitleIdle')}
        className={`relative overflow-hidden w-[34px] h-[34px] min-[420px]:w-[36px] min-[420px]:h-[36px] lg:w-[40px] lg:h-[40px] rounded-full border shadow transition-all active:scale-95 ${
          walking
            ? 'border-[#4ade80] ring-1 ring-[#4ade80]/70 shadow-[0_0_10px_rgba(74,222,128,0.55)] brightness-115'
            : 'border-[#8e6f38] hover:border-[#e6be69]'
        }`}
      >
        <img
          src="/shaiya/ui/actions/act_01_walk.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute inset-x-0 bottom-0 bg-black/65 py-[1px] text-center text-[6px] lg:text-[7px] leading-none font-semibold text-[#f5df9c]">
          {t('chat.walkBtn')}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onToggleAutoMove('run')}
        aria-pressed={running}
        title={running ? t('chat.runTitleActive') : t('chat.runTitleIdle')}
        className={`relative overflow-hidden w-[34px] h-[34px] min-[420px]:w-[36px] min-[420px]:h-[36px] lg:w-[40px] lg:h-[40px] rounded-full border shadow transition-all active:scale-95 ${
          running
            ? 'border-[#facc15] ring-1 ring-[#facc15]/70 shadow-[0_0_10px_rgba(250,204,21,0.55)] brightness-115'
            : 'border-[#8e6f38] hover:border-[#e6be69]'
        }`}
      >
        <img
          src="/shaiya/ui/actions/act_02_autorun.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute inset-x-0 bottom-0 bg-black/65 py-[1px] text-center text-[6px] lg:text-[7px] leading-none font-semibold text-[#f5df9c]">
          {t('chat.runBtn')}
        </span>
      </button>

      {onJump && (
        <button
          type="button"
          onClick={onJump}
          title={t('touch.jumpTitle')}
          className="relative overflow-hidden w-[34px] h-[34px] min-[420px]:w-[36px] min-[420px]:h-[36px] lg:w-[40px] lg:h-[40px] rounded-full border border-[#8e6f38] hover:border-[#e6be69] shadow transition-all active:scale-95"
        >
          <img
            src="/shaiya/ui/actions/act_11_start.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-full h-full object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-black/65 py-[1px] text-center text-[6px] lg:text-[7px] leading-none font-semibold text-[#f5df9c]">
            {t('touch.jump')}
          </span>
        </button>
      )}
    </div>
  );
};

interface ChatPanelProps {
  messages: ChatMessage[];
  open: boolean;
  onMinimize: () => void;
  onSendMessage: (channel: Exclude<ChatChannel, 'todo'>, text: string) => void;
  whisperTargetName?: string | null;
  autoMoveMode?: AutoMoveMode;
  onToggleAutoMove?: (mode: 'walk' | 'run') => void;
  onJump?: () => void;
}

interface ChatLayoutState {
  x: number | null;
  y: number | null;
  width: number | null;
  height: number | null;
  locked: boolean;
}

const CHAT_LAYOUT_STORAGE_KEY = 'shaiya_chat_layout_v1';
const MIN_CHAT_WIDTH = 200;
const MIN_CHAT_HEIGHT = 104;

const CHANNEL_IDS: ChatChannel[] = ['todo', 'normal', 'zona', 'intercambio', 'grupo', 'gremio', 'susurro'];

const CHANNEL_COLOR_DOT: Record<ChatChannel, string> = {
  todo: '#e8c670',
  normal: '#f8fafc',
  zona: '#fb923c',
  intercambio: '#e879f9',
  grupo: '#6ee7b7',
  gremio: '#93c5fd',
  susurro: '#f472b6',
};

function loadChatLayout(): ChatLayoutState {
  if (typeof window === 'undefined') {
    return { x: null, y: null, width: null, height: null, locked: false };
  }
  try {
    const raw = window.localStorage.getItem(CHAT_LAYOUT_STORAGE_KEY);
    if (!raw) return { x: null, y: null, width: null, height: null, locked: false };
    const parsed = JSON.parse(raw) as Partial<ChatLayoutState>;
    return {
      x: typeof parsed.x === 'number' && Number.isFinite(parsed.x) ? parsed.x : null,
      y: typeof parsed.y === 'number' && Number.isFinite(parsed.y) ? parsed.y : null,
      width: typeof parsed.width === 'number' && Number.isFinite(parsed.width) ? parsed.width : null,
      height: typeof parsed.height === 'number' && Number.isFinite(parsed.height) ? parsed.height : null,
      locked: Boolean(parsed.locked),
    };
  } catch {
    return { x: null, y: null, width: null, height: null, locked: false };
  }
}

function clampChatPos(x: number, y: number, w: number, h: number): { x: number; y: number } {
  const maxX = Math.max(8, window.innerWidth - Math.min(w, window.innerWidth - 16) - 8);
  const maxY = Math.max(8, window.innerHeight - Math.min(h, window.innerHeight - 16) - 8);
  return {
    x: Math.max(8, Math.min(maxX, Math.round(x))),
    y: Math.max(8, Math.min(maxY, Math.round(y))),
  };
}

function clampChatSize(w: number, h: number): { width: number; height: number } {
  if (typeof window === 'undefined') return { width: w, height: h };
  const maxW = Math.max(MIN_CHAT_WIDTH, Math.min(680, window.innerWidth - 16));
  const maxH = Math.max(MIN_CHAT_HEIGHT, Math.min(520, window.innerHeight - 24));
  return {
    width: Math.max(MIN_CHAT_WIDTH, Math.min(maxW, Math.round(w))),
    height: Math.max(MIN_CHAT_HEIGHT, Math.min(maxH, Math.round(h))),
  };
}

type ResizeEdge = 'right' | 'top' | 'top-right' | 'bottom-right';

export const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  open,
  onMinimize,
  onSendMessage,
  whisperTargetName = null,
  autoMoveMode = 'none',
  onToggleAutoMove,
  onJump,
}) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<ChatChannel>('todo');
  const [channelMenuOpen, setChannelMenuOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [expandedHeight, setExpandedHeight] = useState(false);
  const [layout, setLayout] = useState<ChatLayoutState>(loadChatLayout);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const chatBoxRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const resizeRef = useRef<{
    active: boolean;
    edge: ResizeEdge;
    pointerId: number;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
    startLeft: number;
    startTop: number;
    floating: boolean;
  } | null>(null);

  const visibleMessages =
    activeTab === 'todo'
      ? messages
      : messages.filter((m) => m.channel === activeTab);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages.length, open]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_LAYOUT_STORAGE_KEY, JSON.stringify(layout));
    } catch {
      // ignore storage errors
    }
  }, [layout]);

  useEffect(() => {
    const onResize = () => {
      setLayout((prev) => {
        let next = prev;
        if (prev.width !== null || prev.height !== null) {
          const curRect = chatBoxRef.current?.getBoundingClientRect();
          const clampedSz = clampChatSize(
            prev.width ?? curRect?.width ?? 290,
            prev.height ?? curRect?.height ?? 160
          );
          if (clampedSz.width !== prev.width || clampedSz.height !== prev.height) {
            next = {
              ...next,
              width: prev.width !== null ? clampedSz.width : null,
              height: prev.height !== null ? clampedSz.height : null,
            };
          }
        }
        if (next.x !== null && next.y !== null && panelRef.current) {
          const rect = panelRef.current.getBoundingClientRect();
          const clamped = clampChatPos(next.x, next.y, rect.width || 300, rect.height || 140);
          if (clamped.x !== next.x || clamped.y !== next.y) {
            next = { ...next, x: clamped.x, y: clamped.y };
          }
        }
        return next;
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onGlobalReset = () => {
      setLayout((prev) => ({ ...prev, x: null, y: null, width: null, height: null }));
    };
    const onGlobalSync = () => {
      const globalLocked = loadHudLocked();
      setLayout((prev) => (prev.locked === globalLocked ? prev : { ...prev, locked: globalLocked }));
    };
    window.addEventListener('shaiya:hud-reset', onGlobalReset);
    window.addEventListener('shaiya:hud-sync', onGlobalSync);
    return () => {
      window.removeEventListener('shaiya:hud-reset', onGlobalReset);
      window.removeEventListener('shaiya:hud-sync', onGlobalSync);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = resizeRef.current;
      if (!r?.active || r.pointerId !== e.pointerId) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        resizeRef.current = null;
        return;
      }
      const dx = e.clientX - r.startX;
      const dy = e.clientY - r.startY;
      let targetW = r.startW;
      let targetH = r.startH;

      if (r.edge === 'right' || r.edge === 'top-right' || r.edge === 'bottom-right') {
        targetW = r.startW + dx;
      }
      if (r.edge === 'top' || r.edge === 'top-right') {
        targetH = r.startH - dy;
      } else if (r.edge === 'bottom-right') {
        targetH = r.startH + dy;
      }

      const clampedSize = clampChatSize(targetW, targetH);
      setLayout((prev) => {
        let nextX = prev.x;
        let nextY = prev.y;
        if (r.floating && nextX !== null && nextY !== null) {
          if (r.edge === 'top' || r.edge === 'top-right') {
            const deltaH = clampedSize.height - r.startH;
            nextY = r.startTop - deltaH;
          }
          const panelH = panelRef.current?.getBoundingClientRect().height ?? clampedSize.height + 28;
          const clampedPos = clampChatPos(nextX, nextY ?? r.startTop, clampedSize.width, panelH);
          nextX = clampedPos.x;
          nextY = clampedPos.y;
        }
        return {
          ...prev,
          x: nextX,
          y: nextY,
          width: r.edge === 'top' ? prev.width : clampedSize.width,
          height: r.edge === 'right' ? prev.height : clampedSize.height,
        };
      });
    };
    const onUp = (e: PointerEvent) => {
      if (resizeRef.current?.pointerId === e.pointerId) {
        resizeRef.current = null;
      }
    };
    const onBlur = () => {
      dragRef.current = null;
      resizeRef.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  useEffect(() => {
    if (!channelMenuOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setChannelMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [channelMenuOpen]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = draft.trim();
    if (!txt) return;
    const sendChan: Exclude<ChatChannel, 'todo'> = activeTab === 'todo' ? 'normal' : activeTab;
    onSendMessage(sendChan, txt);
    setDraft('');
  };

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (layout.locked) return;
    if ((e.target as HTMLElement).closest('button')) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic pointer errors
    }
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || d.pointerId !== e.pointerId || !panelRef.current) return;
    if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
      dragRef.current = null;
      return;
    }
    const rect = panelRef.current.getBoundingClientRect();
    const clamped = clampChatPos(
      e.clientX - d.offsetX,
      e.clientY - d.offsetY,
      rect.width || 300,
      rect.height || 140
    );
    setLayout((prev) => ({ ...prev, x: clamped.x, y: clamped.y }));
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current && dragRef.current.pointerId === e.pointerId) {
      dragRef.current = null;
    }
  };

  const startResize = (edge: ResizeEdge) => (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (layout.locked) return;
    const boxRect = chatBoxRef.current?.getBoundingClientRect();
    const outerRect = panelRef.current?.getBoundingClientRect();
    if (!boxRect || !outerRect) return;
    resizeRef.current = {
      active: true,
      edge,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startW: boxRect.width,
      startH: boxRect.height,
      startLeft: outerRect.left,
      startTop: outerRect.top,
      floating: layout.x !== null && layout.y !== null,
    };
  };

  const channelLabel = (ch: ChatChannel): string => t(`chat.channel.${ch}`);
  const isCustomPositioned = layout.x !== null && layout.y !== null;
  const activeChannelLabel = channelLabel(activeTab);

  return (
    <div
      ref={panelRef}
      style={
        isCustomPositioned
          ? {
              position: 'fixed',
              left: `${layout.x}px`,
              top: `${layout.y}px`,
              zIndex: 25,
              width: layout.width ? `${layout.width}px` : undefined,
            }
          : {
              width: layout.width ? `${layout.width}px` : undefined,
            }
      }
      className={`select-none ${
        layout.width
          ? 'max-w-[92vw]'
          : isCustomPositioned
            ? 'w-[min(310px,84vw)] md:w-[340px]'
            : 'w-[min(215px,44vw)] lg:w-[290px] xl:w-[300px]'
      }`}
    >
      {onToggleAutoMove && (
        <AutoMoveBar autoMoveMode={autoMoveMode} onToggleAutoMove={onToggleAutoMove} onJump={onJump} />
      )}

      <div
        ref={chatBoxRef}
        style={layout.height ? { height: `${layout.height}px` } : undefined}
        className="pointer-events-auto relative flex flex-col hud-landscape-chat rounded bg-black/20 border border-[#8e6f38]/40 shadow-sm"
      >
        {/* Resize Handles (enabled only when chat is unlocked!) */}
        {!layout.locked && (
          <>
            {/* Top-Right Corner Diagonal Resize Grip */}
            <div
              onPointerDown={startResize('top-right')}
              title={t('chat.resizeTitle')}
              className="absolute -top-1 -right-1 w-3.5 h-3.5 z-30 cursor-nesw-resize touch-none flex items-center justify-center group"
            >
              <span className="w-2 h-2 border-t-2 border-r-2 border-[#e8c670]/85 group-hover:border-[#fde047] rounded-tr-[2px]" />
            </div>
            {/* Bottom-Right Corner Resize Grip */}
            <div
              onPointerDown={startResize('bottom-right')}
              title={t('chat.resizeTitle')}
              className="absolute -bottom-1 -right-1 w-3.5 h-3.5 z-30 cursor-nwse-resize touch-none flex items-center justify-center group"
            >
              <span className="w-2 h-2 border-b-2 border-r-2 border-[#e8c670]/75 group-hover:border-[#fde047] rounded-br-[2px]" />
            </div>
            {/* Top Edge Height Resize Strip */}
            <div
              onPointerDown={startResize('top')}
              title={t('chat.resizeTitle')}
              className="absolute top-0 left-3 right-3 h-1.5 z-20 cursor-ns-resize touch-none hover:bg-[#fde047]/25"
            />
            {/* Right Edge Width Resize Strip */}
            <div
              onPointerDown={startResize('right')}
              title={t('chat.resizeTitle')}
              className="absolute top-3 bottom-3 right-0 w-1.5 z-20 cursor-ew-resize touch-none hover:bg-[#fde047]/25"
            />
          </>
        )}

        {/* Header: Drag Handle + Compact Channel Dropdown + Lock / Expand / Minimize */}
        <div
          onPointerDown={handleHeaderPointerDown}
          onPointerMove={handleHeaderPointerMove}
          onPointerUp={handleHeaderPointerUp}
          onPointerCancel={handleHeaderPointerUp}
          className={`flex items-center justify-between gap-1 px-1.5 py-0.5 lg:py-1 bg-black/35 border-b border-[#6e562b]/40 rounded-t touch-none shrink-0 ${
            layout.locked ? 'cursor-default' : 'cursor-move'
          }`}
          title={layout.locked ? t('chat.unlockTitle') : t('chat.dragHeaderTitle')}
        >
          <div className="flex items-center gap-1 min-w-0">
            {!layout.locked && (
              <span
                className="px-0.5 text-[#e8c670]/80 shrink-0 pointer-events-none"
                aria-hidden="true"
              >
                <Move className="w-3 h-3" />
              </span>
            )}

            {/* Single Channel Selector Dropdown */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setChannelMenuOpen((v) => !v)}
                className="flex items-center gap-1 px-2 py-0.5 text-[10px] lg:text-[10.5px] font-semibold rounded-sm bg-[#695228]/75 border border-[#9b7a3c]/70 text-[#fff2cc] hover:bg-[#7d6230]/85 whitespace-nowrap"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: CHANNEL_COLOR_DOT[activeTab] }}
                />
                <span>{activeChannelLabel}</span>
                <ChevronDown className="w-3 h-3 opacity-85" />
              </button>

              {channelMenuOpen && (
                <div className="absolute left-0 bottom-full mb-1 z-40 min-w-[118px] rounded bg-[#14100b]/95 border border-[#7c6131] shadow-lg py-0.5">
                  {CHANNEL_IDS.map((cid) => (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => {
                        setActiveTab(cid);
                        setChannelMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-1.5 text-left px-2.5 py-1 text-[10.5px] transition-colors ${
                        activeTab === cid
                          ? 'bg-[#695228]/80 text-[#fff2cc] font-semibold'
                          : 'text-[#dfd1b2] hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: CHANNEL_COLOR_DOT[cid] }}
                      />
                      <span>{channelLabel(cid)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct quick-switch pills for Zona & Intercambio right on header */}
            <div className="hidden min-[380px]:flex items-center gap-0.5">
              {(['zona', 'intercambio'] as ChatChannel[]).map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => setActiveTab((prev) => (prev === cid ? 'todo' : cid))}
                  title={channelLabel(cid)}
                  className={`px-1.5 py-0.5 text-[9px] font-semibold rounded-sm border transition-colors whitespace-nowrap ${
                    activeTab === cid
                      ? cid === 'zona'
                        ? 'bg-[#4d270a]/90 border-[#fb923c] text-[#fed7aa]'
                        : 'bg-[#3b1548]/90 border-[#e879f9] text-[#f5d0fe]'
                      : 'bg-black/40 border-[#5a4728]/70 text-[#cbb994] hover:text-white'
                  }`}
                >
                  {cid === 'zona' ? channelLabel('zona') : channelLabel('intercambio')}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setLayout((p) => ({ ...p, locked: !p.locked }))}
              className={`w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center rounded-sm border transition-colors ${
                layout.locked
                  ? 'bg-[#7c2d12]/70 border-[#f59e0b]/80 text-[#fde68a]'
                  : 'bg-black/45 border-[#5a4728]/70 text-[#d6c49d] hover:text-[#fde68a]'
              }`}
              title={layout.locked ? t('chat.unlockTitle') : t('chat.lockTitle')}
            >
              {layout.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            </button>
            <button
              type="button"
              onClick={() => {
                if (layout.locked) return;
                setLayout((p) => ({ ...p, height: null }));
                setExpandedHeight((v) => !v);
              }}
              className={`w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center rounded-sm bg-black/45 border border-[#5a4728]/70 text-[10px] lg:text-[11px] text-[#e8c670] ${
                layout.locked ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              title={expandedHeight ? t('chat.shrinkTitle') : t('chat.expandTitle')}
            >
              {expandedHeight ? '▾' : '▴'}
            </button>
            <button
              type="button"
              onClick={onMinimize}
              className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center rounded-sm bg-black/45 border border-[#5a4728]/70 text-xs font-bold text-[#e8c670]"
              title={t('chat.hideTitle')}
            >
              –
            </button>
          </div>
        </div>

        {/* Transparent Scrollable Chat History */}
        <div
          ref={scrollRef}
          className={`shaiya-scroll overflow-y-auto px-2 py-1 space-y-0.5 text-[10.5px] lg:text-[11.5px] leading-snug bg-transparent ${
            layout.height
              ? 'flex-1 min-h-[48px]'
              : expandedHeight
                ? 'h-36 lg:h-44'
                : 'h-16 md:h-24 lg:h-28 hud-landscape-chat-body'
          }`}
        >
          {visibleMessages.map((m) => (
            <div
              key={m.id}
              style={{ color: m.color }}
              className="break-words drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] font-medium"
            >
              {m.sender ? <span className="font-bold">[{m.sender}] </span> : null}
              <span>{m.text}</span>
            </div>
          ))}
        </div>

        {/* Translucent Input Row */}
        <form
          onSubmit={submit}
          className="flex items-center gap-1 px-1.5 py-1 bg-black/30 border-t border-[#42351f]/45 rounded-b shrink-0"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={
              activeTab === 'todo'
                ? t('chat.placeholder.todo')
                : activeTab === 'susurro'
                  ? whisperTargetName
                    ? t('chat.placeholder.susurroTarget', { name: whisperTargetName })
                    : t('chat.placeholder.susurro')
                  : t('chat.placeholder.other', { channel: activeChannelLabel })
            }
            className="flex-1 min-w-0 bg-black/35 border border-[#6e562b]/50 rounded-sm px-2 py-0.5 lg:py-1 text-[11px] text-[#fff6dc] placeholder-[#d6c49d]/65 focus:outline-none focus:border-[#c69d49]"
          />
          <button
            type="submit"
            className="px-2 py-0.5 lg:px-2.5 lg:py-1 text-[10.5px] lg:text-[11px] font-medium shaiya-btn rounded-sm whitespace-nowrap shrink-0"
          >
            {t('chat.sendBtn')}
          </button>
        </form>
      </div>
    </div>
  );
};
