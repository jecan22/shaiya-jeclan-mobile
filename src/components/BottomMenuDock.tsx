import React, { useEffect, useState } from 'react';
import { LogOut, Plus, Users, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { BASIC_ACTION_ITEMS, makeBasicActionRef } from '../shaiya/basicActions';
import { BasicActionId, EmoteId, WindowId } from '../types/shaiya';
import { DockButtonIcon } from './SkillIconSvg';

export type WindowStateMap = Record<WindowId, 'closed' | 'open' | 'minimized'>;

interface BottomMenuDockProps {
  windowStates: WindowStateMap;
  chatOpen: boolean;
  autoMoveMode?: 'none' | 'walk' | 'run';
  hotbarSlots?: (string | null)[];
  onToggleWindow: (id: WindowId) => void;
  onToggleChat: () => void;
  onEmote: (emote: EmoteId) => void;
  onBasicAction?: (action: BasicActionId) => void;
  onAssignActionToSlot?: (actionRef: string, slotIndex: number) => void;
  onClearHotbarSlot?: (slotIndex: number) => void;
  onOpenBlacksmith: () => void;
  onExitToCharacterSelect: () => void;
  onExitGame: () => void;
}

export const BottomMenuDock: React.FC<BottomMenuDockProps> = ({
  windowStates,
  chatOpen,
  autoMoveMode = 'none',
  hotbarSlots = [],
  onToggleWindow,
  onToggleChat,
  onEmote,
  onBasicAction,
  onAssignActionToSlot,
  onClearHotbarSlot,
  onOpenBlacksmith,
  onExitToCharacterSelect,
  onExitGame,
}) => {
  const { lang, t } = useI18n();
  const [hoveredId, setHoveredId] = useState<WindowId | 'chat' | 'emotes' | 'system' | null>(null);
  const [emotesOpen, setEmotesOpen] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);
  const [hoveredAction, setHoveredAction] = useState<BasicActionId | null>(null);
  const [assignMode, setAssignMode] = useState(false);
  const [assignTargetAction, setAssignTargetAction] = useState<BasicActionId | null>(null);

  const L = (es: string, en: string, ro: string) =>
    lang === 'en' ? en : lang === 'ro' ? ro : es;

  useEffect(() => {
    const onToggleActions = () => {
      setSystemOpen(false);
      setEmotesOpen((v) => {
        if (v) {
          setAssignTargetAction(null);
          setAssignMode(false);
        }
        return !v;
      });
    };
    window.addEventListener('shaiya:toggle-basic-actions', onToggleActions);
    return () => window.removeEventListener('shaiya:toggle-basic-actions', onToggleActions);
  }, []);

  const dockItems: { id: WindowId | 'chat'; label: string; hotkey?: string }[] = [
    { id: 'mall', label: t('dock.mall') },
    { id: 'status', label: t('dock.status'), hotkey: 'T' },
    { id: 'inventory', label: t('dock.inventory'), hotkey: 'I' },
    { id: 'skill', label: t('dock.skill'), hotkey: 'K' },
    { id: 'quest', label: t('dock.quest'), hotkey: 'U' },
    { id: 'guild', label: t('dock.guild') },
    { id: 'blacksmith', label: t('win.blacksmith') },
    { id: 'chat', label: t('chat.openChat') },
    { id: 'options', label: t('dock.options') },
  ];

  const handleActionClick = (actionId: BasicActionId) => {
    if (onBasicAction) {
      onBasicAction(actionId);
      if (actionId === 'market') setEmotesOpen(false);
      return;
    }
    const fallbackEmote: Partial<Record<BasicActionId, EmoteId>> = {
      sit: 'sentar',
      victory: 'triunfo',
      beg: 'suplicar',
      love: 'amor',
      laugh: 'reir',
      clap: 'aplaudir',
      greet: 'saludo',
      start: 'vamos',
      defeat: 'derrota',
      provoke: 'provocar',
      insult: 'insultar',
    };
    const em = fallbackEmote[actionId];
    if (em) onEmote(em);
  };

  const assignTargetDef = assignTargetAction
    ? BASIC_ACTION_ITEMS.find((a) => a.id === assignTargetAction) ?? null
    : null;
  const assignTargetRef = assignTargetAction ? makeBasicActionRef(assignTargetAction) : null;
  const assignTargetCurIdx = assignTargetRef ? hotbarSlots.indexOf(assignTargetRef) : -1;
  const hoveredActionDef = hoveredAction
    ? BASIC_ACTION_ITEMS.find((a) => a.id === hoveredAction) ?? null
    : null;

  return (
    <div className="pointer-events-auto relative flex flex-col items-center max-w-full">
      {/* Compact, Background-Free Basic Actions [B] Bar styled like SkillHotbar (8×2 slots + quick hotbar assign) */}
      {emotesOpen && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-40 flex items-center gap-0.5 bg-transparent select-none"
        >
          {/* Floating Slot #1-#20 Picker when assigning an action to SkillHotbar */}
          {assignTargetDef && assignTargetRef && onAssignActionToSlot && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-[min(228px,90vw)] shaiya-panel rounded border border-[#8e6f38] bg-[#14110d]/96 p-1.5 shadow-2xl space-y-1 z-50">
              <div className="flex items-center justify-between gap-1 border-b border-[#4c3e25] pb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <img
                    src={assignTargetDef.iconSrc}
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  <span className="text-[10px] font-semibold text-[#f5d57d] truncate">
                    {t(assignTargetDef.labelKey)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAssignTargetAction(null)}
                  className="text-xs px-1 text-[#d6ccb2] hover:text-white leading-none"
                  title={t('common.close')}
                >
                  ×
                </button>
              </div>
              <div className="text-[9px] text-[#cbd5e1]">
                {L('Elige la casilla de la barra de skills (1-20):', 'Pick Skill Bar slot (1-20):', 'Alege slotul din bara de abilități (1-20):')}
              </div>
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 20 }, (_, idx) => {
                  const keyLbl = idx < 10 ? (idx === 9 ? '0' : String(idx + 1)) : `S${idx === 19 ? '0' : idx - 9}`;
                  const isAssignedHere = hotbarSlots[idx] === assignTargetRef;
                  return (
                    <button
                      key={`act-slot-pick-${idx}`}
                      type="button"
                      onClick={() => {
                        if (isAssignedHere && onClearHotbarSlot) {
                          onClearHotbarSlot(idx);
                        } else {
                          onAssignActionToSlot(assignTargetRef, idx);
                        }
                        setAssignTargetAction(null);
                        setAssignMode(false);
                      }}
                      className={`h-6 rounded-[2px] border text-[9.5px] font-shaiya-num font-bold transition-colors active:scale-95 ${
                        isAssignedHere
                          ? 'bg-[#463315] border-[#f5c85c] text-[#fff3c4]'
                          : 'bg-[#1c160f] border-[#5a4726] text-[#e6d5ad] hover:border-[#d3aa52] hover:text-white'
                      }`}
                      title={`#${idx + 1} (${keyLbl})`}
                    >
                      {keyLbl}
                    </button>
                  );
                })}
              </div>
              {assignTargetCurIdx >= 0 && onClearHotbarSlot && (
                <button
                  type="button"
                  onClick={() => {
                    onClearHotbarSlot(assignTargetCurIdx);
                    setAssignTargetAction(null);
                    setAssignMode(false);
                  }}
                  className="w-full text-[9.5px] py-0.5 rounded bg-[#3a1414] border border-[#7f1d1d] text-[#fca5a5] hover:bg-[#521c1c]"
                >
                  {L('Quitar de la barra de skills', 'Remove from Skill Bar', 'Scoate din bara de abilități')}
                </button>
              )}
            </div>
          )}

          {/* Out-of-flow tooltip / assign hint */}
          {!assignTargetDef && (hoveredActionDef || assignMode) && (
            <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-40 px-2 py-0.5 rounded bg-[#18130d]/92 border border-[#8a6d38] text-[10px] text-[#f5d57d] shadow whitespace-nowrap">
              {assignMode
                ? L('Toca una acción para ponerla en la barra', 'Tap an action to put on Skill Bar', 'Atinge o acțiune pentru a o pune pe bară')
                : hoveredActionDef
                  ? `${t(hoveredActionDef.labelKey)}${hoveredActionDef.hotkey ? ` [${hoveredActionDef.hotkey}]` : ''}`
                  : ''}
            </div>
          )}

          {/* 8×2 Bare Action Slots (same slot size & clean look as SkillHotbar) */}
          <div className="grid grid-cols-8 gap-[1.5px] lg:gap-[2px] p-0.5 bg-transparent">
            {BASIC_ACTION_ITEMS.map((act) => {
              const isActive =
                (act.id === 'walk' && autoMoveMode === 'walk') ||
                (act.id === 'autorun' && autoMoveMode === 'run');
              const actRef = makeBasicActionRef(act.id);
              const barIdx = hotbarSlots.indexOf(actRef);
              const barBadge =
                barIdx >= 0
                  ? barIdx < 10
                    ? barIdx === 9
                      ? '0'
                      : String(barIdx + 1)
                    : `S${barIdx === 19 ? '0' : barIdx - 9}`
                  : null;

              return (
                <button
                  key={act.id}
                  type="button"
                  draggable={Boolean(onAssignActionToSlot)}
                  onDragStart={(e) => {
                    if (!onAssignActionToSlot) return;
                    e.dataTransfer.setData('text/shaiya-skill', actRef);
                  }}
                  onClick={() => {
                    if (assignMode && onAssignActionToSlot) {
                      setAssignTargetAction(act.id);
                    } else {
                      handleActionClick(act.id);
                    }
                  }}
                  onContextMenu={(e) => {
                    if (!onAssignActionToSlot) return;
                    e.preventDefault();
                    setAssignTargetAction((cur) => (cur === act.id ? null : act.id));
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setHoveredAction(act.id);
                  }}
                  onPointerLeave={() => setHoveredAction((cur) => (cur === act.id ? null : cur))}
                  title={`${t(act.labelKey)}${act.hotkey ? ` [${act.hotkey}]` : ''}${
                    onAssignActionToSlot
                      ? ` · ${L('Clic derecho o + para poner en barra', 'Right-click or + to add to bar', 'Click dreapta sau + pentru bară')}`
                      : ''
                  }`}
                  className={`shaiya-slot-bg relative w-[24px] h-[24px] min-[400px]:w-[26px] min-[400px]:h-[26px] lg:w-[32px] lg:h-[32px] shrink-0 rounded-[2px] flex items-center justify-center active:scale-95 transition-transform overflow-hidden ${
                    isActive
                      ? 'border-[#ffd966] shadow-[0_0_7px_rgba(255,217,102,0.55)]'
                      : assignMode
                        ? 'border-[#4ade80]/75'
                        : ''
                  }`}
                >
                  <img
                    src={act.iconSrc}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="w-[84%] h-[84%] object-contain"
                  />
                  {barBadge ? (
                    <span className="absolute top-0 left-[1px] text-[6px] lg:text-[7px] leading-none font-shaiya-num font-bold text-[#ffd966] drop-shadow-[0_1px_1px_#000]">
                      {barBadge}
                    </span>
                  ) : (
                    act.hotkey && (
                      <span className="absolute bottom-0 right-[1px] text-[6px] lg:text-[6.5px] font-shaiya-num font-bold text-[#fde68a] bg-black/75 px-[1px] leading-none rounded-tl">
                        {act.hotkey}
                      </span>
                    )
                  )}
                </button>
              );
            })}
          </div>

          {/* Compact Side Controls: + (Assign to SkillBar) & Close × */}
          <div className="flex flex-col items-center gap-[2px] shrink-0">
            {onAssignActionToSlot && (
              <button
                type="button"
                onClick={() => {
                  setAssignTargetAction(null);
                  setAssignMode((v) => !v);
                }}
                title={L('Poner acción en la barra de skills', 'Add action to Skill Bar', 'Pune acțiunea pe bara de abilități')}
                className={`w-[18px] h-[22px] lg:w-[20px] lg:h-[26px] flex items-center justify-center rounded-[2px] border transition-colors active:scale-95 ${
                  assignMode
                    ? 'bg-[#173f28] border-[#4ade80] text-[#bbf7d0]'
                    : 'bg-[#241b12]/90 border-[#6c542b] text-[#f2ca68] hover:border-[#cfa754]'
                }`}
              >
                <Plus className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setAssignTargetAction(null);
                setAssignMode(false);
                setEmotesOpen(false);
              }}
              title={t('dock.closeMenu')}
              className="w-[18px] h-[22px] lg:w-[20px] lg:h-[26px] flex items-center justify-center bg-[#241b12]/90 border border-[#6c542b] rounded-[2px] text-[#e6d5ad] hover:border-[#cfa754] hover:text-white active:scale-95"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* System / Exit & NPC Services Drawer */}
      {systemOpen && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute bottom-full right-0 mb-2 flex flex-col gap-1 p-1.5 rounded-md shaiya-panel border border-[#8e6f38] w-[228px] z-40 shadow-[0_8px_24px_rgba(0,0,0,0.85)]"
        >
          <div className="text-[10px] uppercase tracking-wider text-[#d9bc7a] font-semibold px-1 pb-0.5 border-b border-[#4b3c23]">
            {t('dock.systemMenuTitle')}
          </div>
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onOpenBlacksmith();
            }}
            className="min-h-[30px] px-2.5 rounded shaiya-btn text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <img src="/shaiya/ui/dock_blacksmith.png" alt="" aria-hidden="true" className="w-4 h-4 object-contain shrink-0" />
            <span className="truncate">{t('dock.blacksmithItem')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onToggleWindow('warehouse');
            }}
            className="min-h-[30px] px-2.5 rounded shaiya-btn text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <img src="/shaiya/ui/dock_warehouse.png" alt="" aria-hidden="true" className="w-4 h-4 object-contain shrink-0" />
            <span className="truncate">{t('dock.warehouseItem')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onToggleWindow('itemmail');
            }}
            className="min-h-[30px] px-2.5 rounded shaiya-btn text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <img src="/shaiya/ui/dock_itemmail.png" alt="" aria-hidden="true" className="w-4 h-4 object-contain shrink-0" />
            <span className="truncate">{t('dock.itemmailItem')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onToggleWindow('guild');
            }}
            className="min-h-[30px] px-2.5 rounded shaiya-btn text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <img src="/shaiya/ui/dock_guild.png" alt="" aria-hidden="true" className="w-4 h-4 object-contain shrink-0" />
            <span className="truncate">{t('dock.guild')}</span>
          </button>
          <div className="border-t border-[#4b3c23] my-0.5" />
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onExitToCharacterSelect();
            }}
            className="min-h-[30px] px-2.5 rounded shaiya-btn text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <Users className="w-3.5 h-3.5 text-[#fde68a] shrink-0" />
            <span className="truncate">{t('opt.returnCharSelect')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSystemOpen(false);
              onExitGame();
            }}
            className="min-h-[30px] px-2.5 rounded bg-gradient-to-b from-[#6e2420] to-[#3d110f] border border-[#b4534a] text-[#fee2e2] hover:border-[#f87171] text-[10.5px] font-semibold flex items-center gap-2 text-left active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5 text-[#fca5a5] shrink-0" />
            <span className="truncate">{t('opt.logoutAccount')}</span>
          </button>
        </div>
      )}

      {/* Non-intrusive floating tooltip above hovered dock icon (out of flow so dock never shifts) */}
      {hoveredId && !emotesOpen && !systemOpen && (
        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-40 px-2.5 py-0.5 rounded bg-[#18130d]/95 border border-[#8a6d38] text-[11px] text-[#f5d57d] shadow-md whitespace-nowrap">
          {hoveredId === 'emotes'
            ? t('dock.actionsTitle')
            : hoveredId === 'system'
              ? `${t('opt.returnCharSelect')} / ${t('opt.logoutAccount')}`
              : dockItems.find((d) => d.id === hoveredId)?.label}
        </div>
      )}

      {/* GameUSA Bottom Menu Strip */}
      <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 min-[420px]:gap-x-1.5 lg:gap-x-2 max-w-[calc(100vw-16px)] px-0.5 py-0.5">
        {dockItems.map((item) => {
          const isChat = item.id === 'chat';
          const state = isChat
            ? chatOpen
              ? 'open'
              : 'minimized'
            : windowStates[item.id as WindowId];
          const isOpen = state === 'open';
          const isMinimized = state === 'minimized';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setHoveredId(null);
                setEmotesOpen(false);
                setSystemOpen(false);
                if (isChat) onToggleChat();
                else if (item.id === 'blacksmith') onOpenBlacksmith();
                else onToggleWindow(item.id as WindowId);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(item.id);
              }}
              onPointerLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
              title={`${item.label}${item.hotkey ? ` [${item.hotkey}]` : ''}`}
              className="relative w-[27px] h-[27px] min-[420px]:w-[29px] min-[420px]:h-[29px] lg:w-[34px] lg:h-[34px] shrink-0 flex items-center justify-center p-[1px] bg-transparent border-0 outline-none leading-none transition-[filter,transform] hover:brightness-125 active:scale-95 cursor-pointer"
            >
              <DockButtonIcon id={item.id} active={isOpen || isMinimized || hoveredId === item.id} />

              {(isOpen || isMinimized) && (
                <span
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all ${
                    isOpen
                      ? 'w-3.5 lg:w-4 bg-[#ffd966] shadow-[0_0_5px_#ffd966]'
                      : 'w-2 lg:w-2.5 bg-[#b3893c]'
                  }`}
                />
              )}
            </button>
          );
        })}

        {/* Integrated Basic Actions [B] / Gestos button (GameUSA PNG sprite) */}
        <button
          type="button"
          onClick={() => {
            setHoveredId(null);
            setSystemOpen(false);
            setEmotesOpen((v) => !v);
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHoveredId('emotes');
          }}
          onPointerLeave={() => setHoveredId((cur) => (cur === 'emotes' ? null : cur))}
          title={t('dock.actionsTitle')}
          className="relative w-[27px] h-[27px] min-[420px]:w-[29px] min-[420px]:h-[29px] lg:w-[34px] lg:h-[34px] shrink-0 flex items-center justify-center p-[1px] bg-transparent border-0 outline-none leading-none transition-[filter,transform] hover:brightness-125 active:scale-95 cursor-pointer"
        >
          <img
            src="/shaiya/ui/dock_emotes.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-full h-full object-contain object-center pointer-events-none select-none transition-[filter] duration-150"
            style={{
              filter:
                emotesOpen || hoveredId === 'emotes'
                  ? 'brightness(1.18) drop-shadow(0 0 5px rgba(255,216,107,0.85)) drop-shadow(0 2px 4px rgba(0,0,0,0.9))'
                  : 'drop-shadow(0 2px 3px rgba(0,0,0,0.85))',
            }}
          />
          {emotesOpen && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-3.5 lg:w-4 rounded-full bg-[#ffd966] shadow-[0_0_5px_#ffd966]" />
          )}
        </button>

        {/* Sistema / Servicios / Salir */}
        <button
          type="button"
          onClick={() => {
            setHoveredId(null);
            setEmotesOpen(false);
            setSystemOpen((v) => !v);
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHoveredId('system');
          }}
          onPointerLeave={() => setHoveredId((cur) => (cur === 'system' ? null : cur))}
          title={t('dock.systemMenuTitle')}
          className="relative w-[27px] h-[27px] min-[420px]:w-[29px] min-[420px]:h-[29px] lg:w-[34px] lg:h-[34px] shrink-0 flex items-center justify-center p-[2px] bg-transparent border-0 outline-none leading-none transition-[filter,transform] hover:brightness-125 active:scale-95 cursor-pointer"
        >
          <LogOut
            className={`w-[78%] h-[78%] transition-all ${
              systemOpen
                ? 'text-[#f87171] drop-shadow-[0_0_6px_rgba(248,113,113,0.95)]'
                : 'text-[#fca5a5] hover:text-[#f87171] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
            }`}
          />
          {systemOpen && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-3.5 lg:w-4 rounded-full bg-[#f87171] shadow-[0_0_5px_#f87171]" />
          )}
        </button>
      </div>
    </div>
  );
};
