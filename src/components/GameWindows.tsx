import React, { useEffect, useRef, useState } from 'react';
import { PlayerAppearance } from '../game/ShaiyaWorldCanvas';
import {
  CustomGlbCostumeMeta,
  GuildState,
  InventoryItem,
  isEquipmentKind,
  ItemMailEntry,
  MallItem,
  MallTab,
  PlayerStats,
  QuestEntry,
  ResolutionPreset,
  ServerMallProductInfo,
  SkillCategory,
  SkillDef,
  WindowId,
} from '../types/shaiya';
import { WindowStateMap } from './BottomMenuDock';
import { CharacterPedestalPreview } from './CharacterPedestalPreview';
import { PWAInstallButton } from './PWAInstallButton';
import { ItemSpriteIcon, SkillArtIcon } from './SkillIconSvg';
import { BASIC_ACTION_ITEMS, makeBasicActionRef } from '../shaiya/basicActions';
import { useI18n } from '../i18n/I18nContext';
import { formatUiText } from '../i18n/uiStrings';
import { AppLanguage, LANGUAGE_OPTIONS } from '../i18n/types';
import {
  copyDiagnosticLogTxt,
  saveDiagnosticLogTxt,
  shareDiagnosticLogTxt,
} from '../net/shaiyaLog';
import { shaiyaClient } from '../net/shaiyaClient';
import {
  translateClassName,
  translateGuildRank,
  translateItemDescription,
  translateItemName,
  translateMallTab,
  translateMapName,
  translateModeLabel,
  translateQuest,
  translateSkill,
  translateSlotKind,
} from '../i18n/gameEntities';
import { getPvpRankInfo } from '../shaiya/pvpRanks';
import { resolveShaiyaItemMeta } from '../shaiya/productListCatalog';

interface GameUsaIconBadgeProps {
  src: string;
  dualSprite?: boolean;
  sizeClass?: string;
  alt?: string;
}

const GameUsaIconBadge: React.FC<GameUsaIconBadgeProps> = ({
  src,
  dualSprite = false,
  sizeClass = 'w-5 h-5',
  alt = '',
}) => (
  <span
    role="img"
    aria-label={alt}
    className={`inline-block shrink-0 bg-no-repeat rounded-[2px] ${sizeClass}`}
    style={{
      backgroundImage: `url('${src}')`,
      backgroundSize: dualSprite ? '200% 100%' : 'contain',
      backgroundPosition: dualSprite ? '0% 0%' : 'center',
    }}
  />
);

interface ShaiyaBlueBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const ShaiyaBlueBtn: React.FC<ShaiyaBlueBtnProps> = ({
  children,
  className = '',
  style,
  ...rest
}) => (
  <button
    {...rest}
    style={{
      backgroundImage: `url('/shaiya/ui/btn_blue.png')`,
      backgroundSize: '100% 100%',
      backgroundPosition: 'center',
      ...style,
    }}
    className={`relative border border-[#5a7ec2] text-[#f5efe0] font-semibold tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] hover:brightness-115 active:brightness-95 disabled:opacity-40 disabled:grayscale ${className}`}
  >
    {children}
  </button>
);

interface WindowFrameProps {
  id: WindowId;
  title: string;
  iconSrc?: string;
  iconDual?: boolean;
  zIndex: number;
  defaultPos: { x: number; y: number };
  widthClass: string;
  onFocus: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  children: React.ReactNode;
}

const WindowFrame: React.FC<WindowFrameProps> = ({
  id,
  title,
  iconSrc,
  iconDual = false,
  zIndex,
  defaultPos,
  widthClass,
  onFocus,
  onMinimize,
  onClose,
  children,
}) => {
  const { t } = useI18n();
  const [offset, setOffset] = useState(defaultPos);
  const [minHover, setMinHover] = useState(false);
  const [closeHover, setCloseHover] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1024,
    h: typeof window !== 'undefined' ? window.innerHeight : 768,
  }));
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobileViewport = viewport.w < 768 || viewport.h < 540;

  const onHeaderPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onHeaderPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset({
      x: Math.max(-220, Math.min(viewport.w - 180, dragRef.current.origX + dx)),
      y: Math.max(0, Math.min(viewport.h - 140, dragRef.current.origY + dy)),
    });
  };

  const onHeaderPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      onPointerDown={() => onFocus(id)}
      style={{
        zIndex,
        left: !isMobileViewport ? `${offset.x}px` : '50%',
        top: !isMobileViewport ? `${offset.y}px` : '48%',
        transform: !isMobileViewport ? 'none' : 'translate(-50%, -50%)',
      }}
      className={`pointer-events-auto fixed ${widthClass} max-w-[calc(100vw-16px)] max-h-[calc(100dvh-100px)] flex flex-col shaiya-panel rounded-md overflow-hidden`}
    >
      <div
        onPointerDown={onHeaderPointerDown}
        onPointerMove={onHeaderPointerMove}
        onPointerUp={onHeaderPointerUp}
        onPointerCancel={onHeaderPointerUp}
        className="shaiya-header flex items-center justify-between px-2.5 py-1.5 cursor-grab active:cursor-grabbing select-none shrink-0 gap-2"
      >
        <div className="flex items-center gap-1.5 min-w-[44px]">
          {iconSrc && <GameUsaIconBadge src={iconSrc} dualSprite={iconDual} sizeClass="w-5 h-5" />}
        </div>
        <h2 className="text-[13px] font-semibold text-[#f3e4be] tracking-wide truncate text-center">
          {title}
        </h2>
        <div className="flex items-center gap-1 min-w-[44px] justify-end">
          <button
            type="button"
            onClick={() => onMinimize(id)}
            onMouseEnter={() => setMinHover(true)}
            onMouseLeave={() => setMinHover(false)}
            className="w-[24px] h-[24px] flex items-center justify-center rounded-sm bg-no-repeat transition-transform active:scale-95"
            style={{
              backgroundImage: `url('/shaiya/ui/btn_min.png')`,
              backgroundSize: '200% 100%',
              backgroundPosition: minHover ? '100% 0%' : '0% 0%',
            }}
            title={t('common.minimize')}
            aria-label={t('common.minimize')}
          />
          <button
            type="button"
            onClick={() => onClose(id)}
            onMouseEnter={() => setCloseHover(true)}
            onMouseLeave={() => setCloseHover(false)}
            className="w-[24px] h-[24px] flex items-center justify-center rounded-sm bg-no-repeat transition-transform active:scale-95"
            style={{
              backgroundImage: `url('/shaiya/ui/btn_close.png')`,
              backgroundSize: '200% 100%',
              backgroundPosition: closeHover ? '100% 0%' : '0% 0%',
            }}
            title={t('common.close')}
            aria-label={t('common.close')}
          />
        </div>
      </div>

      <div className="shaiya-scroll overflow-y-auto p-2.5 text-xs">{children}</div>
    </div>
  );
};

interface GameWindowsProps {
  windowStates: WindowStateMap;
  zOrder: WindowId[];
  player: PlayerStats;
  appearance: PlayerAppearance;
  networkMode?: 'online' | 'local';
  activeMapId?: number;
  skills: SkillDef[];
  hotbarSlots?: (string | null)[];
  mallItems: MallItem[];
  serverMallProducts?: ServerMallProductInfo[];
  itemMailEntries?: ItemMailEntry[];
  warehouseItems?: InventoryItem[];
  inventory: InventoryItem[];
  unlockedBags?: number;
  customGlbCostumes?: CustomGlbCostumeMeta[];
  onUploadCustomGlb?: (file: File) => Promise<void>;
  onSelectCustomGlb?: (id: string | null) => void;
  onUpdateCustomGlb?: (id: string, patch: Partial<CustomGlbCostumeMeta>) => void;
  onDeleteCustomGlb?: (id: string) => void;
  patchSyncBusy?: boolean;
  patchSyncStatus?: string;
  onSyncPatchMobile?: () => void;
  quests: QuestEntry[];
  guild: GuildState;
  touchControlsEnabled: boolean;
  soundMuted: boolean;
  musicVolume: number;
  ambientVolume: number;
  sfxVolume: number;
  resolutionPreset: ResolutionPreset;
  cameraSensitivity: number;
  onFocus: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onOpenWindow: (id: WindowId) => void;
  onAllocateStat: (stat: 'str' | 'rec' | 'int' | 'wis' | 'dex' | 'luc') => void;
  onUpgradeSkill: (skillId: string) => void;
  onCastSkill: (skillId: string) => void;
  onAssignSkillSlot?: (skillId: string, slotIndex: number) => void;
  onBuyMallItem: (item: MallItem, equipNow?: boolean) => void;
  onGiftMallItem?: (item: MallItem, targetName: string) => void;
  onTakeItemMail?: (slot: number) => void;
  onRefreshItemMail?: () => void;
  onDepositWarehouse?: (item: InventoryItem) => void;
  onWithdrawWarehouse?: (item: InventoryItem) => void;
  onUseInventoryItem: (itemId: string) => void;
  onMoveInventoryItem?: (itemId: string, dstBag: number, dstSlot?: number) => void;
  onEnchantItem: (itemId: string, lapisiaId?: string, charmId?: string) => void;
  onRepairItem?: (itemId: string | 'all') => void;
  onLinkLapis?: (lapisId: string, equipId: string, hammerId?: string, targetSocket?: number) => void;
  onExtractLapis?: (equipId: string, gemIndex: number | 'all', hammerId?: string) => void;
  onSellItem: (itemId: string, qty?: number) => void;
  onRecreateItem: (itemId: string, runeId?: string) => void;
  onCraftPerfectRecreateRune?: () => void;
  onCreateGuild: (name: string) => void;
  onLeaveGuild: () => void;
  onUpdateGuildNotice: (notice: string) => void;
  onToggleTouchControls: () => void;
  onToggleMute: () => void;
  onChangeMusicVolume: (val: number) => void;
  onChangeAmbientVolume: (val: number) => void;
  onChangeSfxVolume: (val: number) => void;
  onChangeResolution: (preset: ResolutionPreset) => void;
  onChangeSensitivity: (val: number) => void;
  screenOrientation: 'landscape' | 'portrait';
  onToggleOrientation: () => void;
  onExitToCharacterSelect: () => void;
  onExitGame: () => void;
}

type InventoryFilterTab = 'all' | 'wings' | 'costume' | 'pet' | 'mount' | 'gear';
type MallUiTab = MallTab | 'CustomGlb';


function formatShortInvName(item: InventoryItem, lang: AppLanguage): string {
  return translateItemName(item.name, lang)
    .replace(/^Pet:\s*/i, '')
    .replace(/^Piedra Invoca\s*/i, '')
    .replace(/^Summon Stone:\s*/i, '')
    .replace(/^Piatră Invocare:\s*/i, '')
    .replace(/^Montura\s*/i, '')
    .replace(/^Mount\s*/i, '')
    .replace(/^Alas de\s*/i, '')
    .replace(/^Alas\s*/i, '')
    .replace(/^Aripi\s*/i, '')
    .replace(/^Traje\s*/i, '')
    .replace(/^Costum\s*/i, '')
    .replace(/^Armadura\s*/i, '')
    .replace(/^Armură\s*/i, '')
    .replace(/^Poción de\s*/i, 'Poc. ')
    .trim();
}
const SKILL_TABS: (SkillCategory | 'Actions')[] = ['Passive', 'Basic', 'Combat', 'Special', 'Actions'];
const RESOLUTION_OPTIONS: { id: ResolutionPreset; hint: string }[] = [
  { id: 'baja', hint: '60%' },
  { id: 'media', hint: '80%' },
  { id: 'alta', hint: '100%' },
  { id: 'ultra', hint: '125%' },
];

const EQUIP_DOLL_SLOTS: {
  slot: number;
  labelKey: Parameters<ReturnType<typeof useI18n>['t']>[0];
  matchKinds: InventoryItem['kind'][];
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}[] = [
  { slot: 0, labelKey: 'inv.slot.casco', matchKinds: ['helmet'], xPct: 48.5, yPct: 12.8, wPct: 13.5, hPct: 6.8 },
  { slot: 8, labelKey: 'inv.slot.collar', matchKinds: ['utility'], xPct: 29.2, yPct: 16.8, wPct: 8.5, hPct: 4.2 },
  { slot: 16, labelKey: 'inv.slot.alas', matchKinds: ['wings'], xPct: 68.2, yPct: 16.8, wPct: 8.5, hPct: 4.2 },
  { slot: 1, labelKey: 'inv.slot.armadura', matchKinds: ['armor'], xPct: 48.5, yPct: 24.4, wPct: 13.5, hPct: 6.8 },
  { slot: 3, labelKey: 'inv.slot.guantes', matchKinds: ['armor'], xPct: 26.0, yPct: 25.6, wPct: 13.5, hPct: 6.8 },
  { slot: 7, labelKey: 'inv.slot.capa', matchKinds: ['armor'], xPct: 71.2, yPct: 25.6, wPct: 13.5, hPct: 6.8 },
  { slot: 9, labelKey: 'inv.slot.anillo1', matchKinds: ['utility'], xPct: 13.0, yPct: 26.8, wPct: 7.8, hPct: 3.9 },
  { slot: 10, labelKey: 'inv.slot.anillo2', matchKinds: ['utility'], xPct: 84.6, yPct: 26.8, wPct: 7.8, hPct: 3.9 },
  { slot: 11, labelKey: 'inv.slot.brazal1', matchKinds: ['utility'], xPct: 13.0, yPct: 33.4, wPct: 7.8, hPct: 3.9 },
  { slot: 12, labelKey: 'inv.slot.brazal2', matchKinds: ['utility'], xPct: 84.6, yPct: 33.4, wPct: 7.8, hPct: 3.9 },
  { slot: 5, labelKey: 'inv.slot.arma', matchKinds: ['weapon'], xPct: 26.0, yPct: 34.4, wPct: 13.5, hPct: 6.8 },
  { slot: 2, labelKey: 'inv.slot.pantalon', matchKinds: ['armor'], xPct: 48.5, yPct: 35.6, wPct: 13.5, hPct: 6.8 },
  { slot: 6, labelKey: 'inv.slot.escudo', matchKinds: ['shield'], xPct: 71.2, yPct: 34.4, wPct: 13.5, hPct: 6.8 },
  { slot: 14, labelKey: 'inv.slot.mascota', matchKinds: ['pet'], xPct: 29.2, yPct: 43.2, wPct: 8.5, hPct: 4.2 },
  { slot: 13, labelKey: 'inv.slot.montura', matchKinds: ['mount'], xPct: 67.8, yPct: 43.2, wPct: 8.5, hPct: 4.2 },
  { slot: 4, labelKey: 'inv.slot.botas', matchKinds: ['armor'], xPct: 48.5, yPct: 46.2, wPct: 13.5, hPct: 6.8 },
  { slot: 15, labelKey: 'inv.slot.traje', matchKinds: ['costume'], xPct: 88.2, yPct: 46.4, wPct: 13.5, hPct: 6.8 },
];

function resolveEquipDollItem(
  inventory: InventoryItem[],
  es: (typeof EQUIP_DOLL_SLOTS)[number]
): InventoryItem | undefined {
  return inventory.find((i) => {
    if (!i.equipped) return false;
    if (typeof i.bag === 'number' && i.bag === 0) {
      return (i.bagSlot ?? i.slot) === es.slot;
    }
    if (i.bag === undefined || i.bag > 0) {
      if (!es.matchKinds.includes(i.kind)) return false;
      if (i.kind === 'utility') return false;
      if (es.slot === 1 || es.slot === 2 || es.slot === 3 || es.slot === 4 || es.slot === 7) {
        const lower = i.name.toLowerCase();
        if (es.slot === 2) return /pantal|greave|legging|leg|falda|lower/.test(lower);
        if (es.slot === 3) return /guante|gaunt|glove|hand/.test(lower);
        if (es.slot === 4) return /bota|boot|greb|foot|shoe/.test(lower);
        if (es.slot === 7) return /capa|cape|cloak|mantle/.test(lower);
        return !/pantal|greave|legging|leg|falda|lower|guante|gaunt|glove|hand|bota|boot|greb|foot|shoe|capa|cape|cloak|mantle/.test(lower);
      }
      return true;
    }
    return false;
  });
}

export const GameWindows: React.FC<GameWindowsProps> = ({
  windowStates,
  zOrder,
  player,
  appearance,
  networkMode = 'local',
  activeMapId = 1,
  skills,
  hotbarSlots = [],
  mallItems,
  serverMallProducts = [],
  itemMailEntries = [],
  warehouseItems = [],
  inventory,
  unlockedBags = 2,
  customGlbCostumes = [],
  onUploadCustomGlb,
  onSelectCustomGlb,
  onUpdateCustomGlb,
  onDeleteCustomGlb,
  patchSyncBusy = false,
  patchSyncStatus = '',
  onSyncPatchMobile,
  quests,
  guild,
  touchControlsEnabled,
  soundMuted,
  musicVolume,
  ambientVolume,
  sfxVolume,
  resolutionPreset,
  cameraSensitivity,
  onFocus,
  onMinimize,
  onClose,
  onOpenWindow,
  onAllocateStat,
  onUpgradeSkill,
  onCastSkill,
  onAssignSkillSlot,
  onBuyMallItem,
  onGiftMallItem,
  onTakeItemMail,
  onRefreshItemMail,
  onDepositWarehouse,
  onWithdrawWarehouse,
  onUseInventoryItem,
  onMoveInventoryItem,
  onEnchantItem,
  onRepairItem,
  onLinkLapis,
  onExtractLapis,
  onSellItem,
  onRecreateItem,
  onCraftPerfectRecreateRune,
  onCreateGuild,
  onLeaveGuild,
  onUpdateGuildNotice,
  onToggleTouchControls,
  onToggleMute,
  onChangeMusicVolume,
  onChangeAmbientVolume,
  onChangeSfxVolume,
  onChangeResolution,
  onChangeSensitivity,
  screenOrientation,
  onToggleOrientation,
  onExitToCharacterSelect,
  onExitGame,
}) => {
  const { lang, setLang, t } = useI18n();
  const L = (es: string, en: string, ro: string) =>
    lang === 'en' ? en : lang === 'ro' ? ro : es;

  const mallTabsLoc: { id: MallUiTab; label: string }[] = [
    { id: 'Popular', label: translateMallTab('Popular', lang) },
    { id: 'Essentials', label: lang === 'es' ? 'Esenciales' : translateMallTab('Essentials', lang) },
    { id: 'Buffs', label: translateMallTab('Buffs', lang) },
    { id: 'Packages', label: lang === 'es' ? 'Packs' : translateMallTab('Packages', lang) },
    { id: 'Costumes', label: lang === 'es' ? 'Trajes' : translateMallTab('Costumes', lang) },
    { id: 'CustomGlb', label: L('Mis .GLB (PC)', 'My .GLB (PC)', '.GLB-uri (PC)') },
    { id: 'Pets', label: translateMallTab('Pets', lang) },
    { id: 'Wings', label: lang === 'es' ? 'Alas' : translateMallTab('Wings', lang) },
    { id: 'Mounts', label: lang === 'es' ? 'Monturas' : translateMallTab('Mounts', lang) },
  ];

  const invFilterTabsLoc: { id: InventoryFilterTab; label: string }[] = [
    { id: 'all', label: t('inv.filter.all') },
    { id: 'wings', label: t('inv.filter.wings') },
    { id: 'costume', label: t('inv.filter.costumes') },
    { id: 'pet', label: t('inv.filter.pets') },
    { id: 'mount', label: t('inv.filter.mounts') },
    { id: 'gear', label: t('inv.filter.gear') },
  ];

  const [mallTab, setMallTab] = useState<MallUiTab>('Popular');
  const [mallSearch, setMallSearch] = useState('');
  const [selectedMallId, setSelectedMallId] = useState<string>('mall_wings_angel');
  const [selectedGlbId, setSelectedGlbId] = useState<string | null>(null);
  const [glbEquipTab, setGlbEquipTab] = useState<'weapon' | 'shield' | 'wings' | 'face'>('weapon');
  const [glbBusy, setGlbBusy] = useState(false);
  const [glbError, setGlbError] = useState<string | null>(null);
  const glbFileInputRef = useRef<HTMLInputElement | null>(null);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [giftTargetInput, setGiftTargetInput] = useState('');
  const [invFilter, setInvFilter] = useState<InventoryFilterTab>('all');
  const [invBagNum, setInvBagNum] = useState<0 | 1 | 2 | 3 | 4 | 5>(1);
  const [invPage, setInvPage] = useState(0);
  const [inspectedInvId, setInspectedInvId] = useState<string | null>(null);
  const [draggedInvId, setDraggedInvId] = useState<string | null>(null);
  const [selectedQuestId, setSelectedQuestId] = useState<string>('');
  const [previewYaw, setPreviewYaw] = useState(0);
  const [previewReset, setPreviewReset] = useState(0);
  const [skillTab, setSkillTab] = useState<SkillCategory | 'Actions'>('Basic');
  const [smithTab, setSmithTab] = useState<'repair' | 'link' | 'extract' | 'enchant' | 'sell' | 'recreate'>('link');
  const [selectedSmithGearId, setSelectedSmithGearId] = useState<string>('');
  const [selectedSmithSocketIdx, setSelectedSmithSocketIdx] = useState<number>(0);
  const [selectedSmithLapisId, setSelectedSmithLapisId] = useState<string>('');
  const [selectedSmithLinkHammerId, setSelectedSmithLinkHammerId] = useState<string>('');
  const [selectedSmithExtractHammerId, setSelectedSmithExtractHammerId] = useState<string>('');
  const [selectedSmithLapisiaId, setSelectedSmithLapisiaId] = useState<string>('');
  const [selectedSmithEnchantCharmId, setSelectedSmithEnchantCharmId] = useState<string>('');
  const [selectedSmithRecreateRuneId, setSelectedSmithRecreateRuneId] = useState<string>('');
  const [selectedSmithSellItemId, setSelectedSmithSellItemId] = useState<string>('');
  const [selectedSmithSellQty, setSelectedSmithSellQty] = useState<number>(1);
  const [recreateSubTab, setRecreateSubTab] = useState<'recreate' | 'perfect'>('recreate');
  const [warehouseSearch, setWarehouseSearch] = useState('');
  const [guildNameInput, setGuildNameInput] = useState('');
  const [guildNoticeDraft, setGuildNoticeDraft] = useState(guild.notice);
  const [diagLogStatus, setDiagLogStatus] = useState('');

  useEffect(() => {
    const onOpenMarket = () => setSmithTab('sell');
    window.addEventListener('shaiya:open-market', onOpenMarket);
    return () => window.removeEventListener('shaiya:open-market', onOpenMarket);
  }, []);

  const buildWorldDiagContext = () => {
    const ep = shaiyaClient.getEndpoint();
    return {
      stage: 'world',
      networkMode,
      online: shaiyaClient.online,
      host: ep.host,
      loginPort: ep.loginPort,
      gamePort: ep.gamePort,
      charName: player.name,
      mapId: activeMapId,
    };
  };

  const handleSaveWorldLog = async () => {
    try {
      const res = await saveDiagnosticLogTxt(
        `shaiya-jeclan-${Date.now()}.txt`,
        buildWorldDiagContext()
      );
      setDiagLogStatus(
        L(`Guardado: ${res.location}`, `Saved: ${res.location}`, `Salvat: ${res.location}`)
      );
    } catch (err) {
      setDiagLogStatus(err instanceof Error ? err.message : L('Error al guardar .txt', 'Failed to save .txt', 'Eroare la salvare .txt'));
    }
  };

  const handleShareWorldLog = async () => {
    try {
      await shareDiagnosticLogTxt(
        `shaiya-jeclan-${Date.now()}.txt`,
        buildWorldDiagContext()
      );
      setDiagLogStatus(L('Archivo .txt listo para compartir.', '.txt file shared.', 'Fișier .txt partajat.'));
    } catch (err) {
      setDiagLogStatus(err instanceof Error ? err.message : L('Error al compartir .txt', 'Failed to share .txt', 'Eroare la partajare .txt'));
    }
  };

  const handleCopyWorldLog = async () => {
    try {
      await copyDiagnosticLogTxt(buildWorldDiagContext());
      setDiagLogStatus(L('Log copiado al portapapeles.', 'Log copied to clipboard.', 'Log copiat.'));
    } catch (err) {
      setDiagLogStatus(err instanceof Error ? err.message : L('Error al copiar log', 'Failed to copy log', 'Eroare la copiere'));
    }
  };

  const selectedGlbEntry =
    customGlbCostumes.find((c) => c.id === selectedGlbId) ??
    customGlbCostumes.find((c) => c.id === appearance.customGlbCostume?.id) ??
    customGlbCostumes[0] ??
    null;

  const triggerGlbFileUpload = () => {
    setGlbError(null);
    glbFileInputRef.current?.click();
  };

  const handleGlbFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUploadCustomGlb) return;
    setGlbBusy(true);
    setGlbError(null);
    try {
      await onUploadCustomGlb(file);
      setMallTab('CustomGlb');
      setSelectedGlbId(null);
    } catch (err) {
      setGlbError(
        err instanceof Error
          ? err.message
          : L('No se pudo cargar el archivo .GLB.', 'Could not load .GLB file.', 'Nu s-a putut încărca fișierul .GLB.')
      );
    } finally {
      setGlbBusy(false);
    }
  };

  useEffect(() => {
    setGuildNoticeDraft(guild.notice);
  }, [guild.notice]);

  const getZ = (id: WindowId) => 30 + Math.max(0, zOrder.indexOf(id));
  const expPct = Math.min(100, (player.exp / player.maxExp) * 100);

  const serverProductMap = new Map<string, ServerMallProductInfo>();
  for (const sp of serverMallProducts) serverProductMap.set(sp.code.toUpperCase(), sp);

  const mergedMallItems: MallItem[] = mallItems.map((m) => {
    const code = (m.productCode || '').toUpperCase();
    const srv = code ? serverProductMap.get(code) : undefined;
    if (!srv) return m;
    return {
      ...m,
      name: srv.name || m.name,
      price: srv.price ?? m.price,
      reqLevel: srv.reqLevel ?? m.reqLevel,
      bundleItems: srv.bundleItems.length > 0 ? srv.bundleItems : m.bundleItems,
      serverSynced: true,
    };
  });

  const normQuery = mallSearch
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const filteredMall = mergedMallItems.filter((i) => {
    if (i.tab !== mallTab) return false;
    if (!normQuery) return true;
    const locName = translateItemName(i.name, lang);
    const locDesc = translateItemDescription(i.description, lang);
    const hay = `${i.name} ${locName} ${i.description} ${locDesc} ${i.productCode ?? ''}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return hay.includes(normQuery);
  });

  const selectedMallItem =
    filteredMall.find((i) => i.id === selectedMallId) || filteredMall[0] || mergedMallItems[0];

  const isSelectedCosmetic = Boolean(
    selectedMallItem &&
      (selectedMallItem.itemKind === 'wings' ||
        selectedMallItem.itemKind === 'costume' ||
        selectedMallItem.itemKind === 'pet' ||
        selectedMallItem.itemKind === 'mount')
  );
  const isSelectedCosmeticEquipped = Boolean(
    selectedMallItem &&
      ((selectedMallItem.wingsId && appearance.wingsId === selectedMallItem.wingsId) ||
        (selectedMallItem.costumeId && appearance.costumeId === selectedMallItem.costumeId) ||
        (selectedMallItem.petId && appearance.petId === selectedMallItem.petId) ||
        (selectedMallItem.mountId && appearance.mounted && appearance.mountId === selectedMallItem.mountId))
  );

  const filteredInventory = inventory.filter((item) => {
    if (invFilter === 'all') return true;
    if (invFilter === 'wings' || invFilter === 'costume' || invFilter === 'pet' || invFilter === 'mount') {
      return item.kind === invFilter;
    }
    return item.kind !== 'wings' && item.kind !== 'costume' && item.kind !== 'pet' && item.kind !== 'mount';
  });

  return (
    <>
      <input
        ref={glbFileInputRef}
        type="file"
        accept=".glb,.gltf"
        className="hidden"
        onChange={handleGlbFilePicked}
      />
      {/* 1. STATUS [T] */}
      {windowStates.status === 'open' && (() => {
        const rankInfo = getPvpRankInfo(player.kill, player.death);
        const isFury = appearance.prefix.startsWith('vi') || appearance.prefix.startsWith('de');
        return (
        <WindowFrame
          id="status"
          title={t('win.status')}
          iconSrc="/shaiya/ui/dock_status.png"
          zIndex={getZ('status')}
          defaultPos={{ x: 26, y: 120 }}
          widthClass="w-[275px]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 shaiya-subbox px-2 py-1 rounded-sm">
              <img
                src={isFury ? '/shaiya/faction_furia.png' : '/shaiya/faction_luz.png'}
                alt={isFury ? 'Furia' : 'Luz'}
                className="w-5 h-5 object-contain shrink-0"
              />
              {rankInfo.badgeUrl && (
                <img
                  src={rankInfo.badgeUrl}
                  alt={rankInfo.title}
                  className="w-5 h-5 object-contain shrink-0"
                />
              )}
              <div className="min-w-0 text-center">
                <div className="text-sm font-semibold text-[#f3ecd8] truncate">
                  {t('common.levelShort')}{player.level} {player.name}
                </div>
                <div className="text-[9.5px] text-[#cbb88c]">
                  {rankInfo.title}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <div className="flex items-center justify-between shaiya-subbox px-2 py-0.5">
                <span className="text-[#c5b593]">{t('status.classLabel')}</span>
                <span className="text-white">{translateClassName(player.className, lang)}</span>
              </div>
              <div className="flex items-center justify-between shaiya-subbox px-2 py-0.5">
                <span className="text-[#c5b593]">{t('status.modeLabel')}</span>
                <span className="text-white font-semibold">{translateModeLabel(player.mode, lang)}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="text-[#d6c293] w-10">{L('Título', 'Title', 'Titlu')}</span>
              <div className="flex-1 h-5 shaiya-subbox px-2 flex items-center text-[#9d9078]">
                {player.title || '—'}
              </div>
            </div>

            {/* EXP */}
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="text-[#d6c293] font-semibold">EXP</span>
              <div className="flex-1 h-4 shaiya-subbox relative overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#3a55b5] to-[#6e8cf7]"
                  style={{ width: `${expPct}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-shaiya-num text-white">
                  {player.exp.toLocaleString()} / {player.maxExp.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Primary Stats */}
            <div className="border-t border-[#4b3d24] pt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
              {(
                [
                  [L('FUE', 'STR', 'FOR'), 'str'],
                  [L('SAB', 'WIS', 'ÎNȚ'), 'wis'],
                  [L('RES', 'REC', 'REZ'), 'rec'],
                  [L('DES', 'DEX', 'AGI'), 'dex'],
                  ['INT', 'int'],
                  [L('SUE', 'LUC', 'NOR'), 'luc'],
                ] as const
              ).map(([label, key]) => (
                <div key={key} className="flex items-center justify-between gap-1">
                  <span className="text-[#d8b760] font-semibold w-7">{label}</span>
                  <span className="flex-1 shaiya-subbox text-center py-0.5 font-shaiya-num text-white">
                    {player[key]}
                  </span>
                  {player.usableStatPoints > 0 && (
                    <button
                      type="button"
                      onClick={() => onAllocateStat(key)}
                      className="w-5 h-5 shaiya-btn text-[11px] font-bold flex items-center justify-center rounded-sm"
                      title={L(`Subir ${label}`, `Add ${label}`, `Crește ${label}`)}
                    >
                      +
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 text-[11px]">
              <span className="text-[#d8b760]">{t('status.pointsAvail')}</span>
              <span className="shaiya-subbox px-2.5 py-0.5 font-shaiya-num text-white">
                {player.usableStatPoints} {t('common.pointsShort')}
              </span>
            </div>

            {/* Combat & Vitality */}
            <div className="border-t border-[#4b3d24] pt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-8">HP</span>
                <span className="flex-1 bg-[#a82436] border border-[#5b3b24] text-center py-0.5 font-shaiya-num text-white">
                  {player.maxHp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-9">ATK</span>
                <span className="flex-1 shaiya-subbox text-center py-0.5 font-shaiya-num text-white">
                  {player.atkMin}-{player.atkMax}
                </span>
              </div>

              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-8">MP</span>
                <span className="flex-1 bg-[#166d8e] border border-[#5b3b24] text-center py-0.5 font-shaiya-num text-white">
                  {player.maxMp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-9">{L('Mag.', 'Magic', 'Mag.')}</span>
                <span className="flex-1 shaiya-subbox text-center py-0.5 font-shaiya-num text-white">
                  {player.magicMin}-{player.magicMax}
                </span>
              </div>

              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-8">SP</span>
                <span className="flex-1 bg-[#b28a21] border border-[#5b3b24] text-center py-0.5 font-shaiya-num text-white">
                  {player.maxSp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-9">DEF</span>
                <span className="flex-1 shaiya-subbox text-center py-0.5 font-shaiya-num text-white">
                  {player.def}
                </span>
              </div>

              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-8">{L('Elem.', 'Elem.', 'Elem.')}</span>
                <span className="flex-1 shaiya-subbox text-center py-0.5 text-[10px] text-white truncate">
                  {player.element}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#d8b760] w-9">{L('Res.', 'Resist', 'Rez.')}</span>
                <span className="flex-1 shaiya-subbox text-center py-0.5 font-shaiya-num text-white">
                  {player.resist}
                </span>
              </div>
            </div>

            <div className="space-y-1 text-[10.5px] pt-1">
              <div className="flex items-center justify-between gap-2">
                <span className="shaiya-subbox flex-1 text-center py-0.5 text-white">
                  {player.atkSpeedLabel}
                </span>
                <span className="text-[#d8b760] w-16">{L('Vel. Atq', 'ATK Speed', 'Vit. Atac')}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="shaiya-subbox flex-1 text-center py-0.5 text-white">
                  {player.movSpeedLabel}
                </span>
                <span className="text-[#d8b760] w-16">{L('Vel. Mov', 'MOV Speed', 'Vit. Mișc.')}</span>
              </div>
            </div>

            <div className="border-t border-[#4b3d24] pt-1.5 grid grid-cols-2 gap-1 text-[11px]">
              <div className="flex justify-between shaiya-subbox px-1.5 py-0.5">
                <span className="text-[#d8b760]">{t('status.kills')}</span>
                <span className="font-shaiya-num">{player.kill}</span>
              </div>
              <div className="flex justify-between shaiya-subbox px-1.5 py-0.5">
                <span className="text-[#d8b760]">{t('status.deaths')}</span>
                <span className="font-shaiya-num">{player.death}</span>
              </div>
              <div className="flex justify-between shaiya-subbox px-1.5 py-0.5">
                <span className="text-[#d8b760]">{L('Victorias', 'Victory', 'Victorii')}</span>
                <span className="font-shaiya-num">{player.victory}</span>
              </div>
              <div className="flex justify-between shaiya-subbox px-1.5 py-0.5">
                <span className="text-[#d8b760]">{L('Derrotas', 'Defeat', 'Înfrângeri')}</span>
                <span className="font-shaiya-num">{player.defeat}</span>
              </div>
            </div>
          </div>
        </WindowFrame>
        );
      })()}

      {/* 2. ITEM MALL (SERVER PRODUCTLIST + BUNDLE PREVIEW + GIFT BOX) */}
      {windowStates.mall === 'open' && (
        <WindowFrame
          id="mall"
          title={t('win.mall')}
          iconSrc="/shaiya/ui/dock_mall.png"
          zIndex={getZ('mall')}
          defaultPos={{ x: 250, y: 105 }}
          widthClass="w-[min(780px,96vw)]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="grid grid-cols-1 min-[640px]:grid-cols-[175px_1fr] gap-2.5">
            {/* Left Character Preview Column */}
            <div className="space-y-2">
              <div className="space-y-0.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-[#d8b760]">{L('Nombre', 'Name', 'Nume')}</span>
                  <span className="text-white">{player.name} {t('common.levelShort')}{player.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#d8b760]">{t('status.classLabel')}</span>
                  <span className="text-white">{translateClassName(player.className, lang)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#d8b760]">{t('mall.syncServer')}</span>
                  <span className="text-white">{player.server}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#d8b760]">{t('status.modeLabel')}</span>
                  <span className="text-white">{translateModeLabel(player.mode, lang)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#d8b760] text-[11px]">{L('Vista previa', 'Preview', 'Previzualizare')}</span>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewYaw(0);
                    setPreviewReset((n) => n + 1);
                  }}
                  className="shaiya-btn px-2 py-0.5 text-[10px] rounded-sm"
                >
                  {L('Reset', 'Reset', 'Reset')}
                </button>
              </div>

              <div className="relative h-44 rounded shaiya-subbox bg-gradient-to-b from-[#2f281d] via-[#1c1711] to-[#120e0a] flex items-center justify-center overflow-hidden">
                <CharacterPedestalPreview
                  prefix={appearance.prefix}
                  weaponUrl={appearance.weaponUrl}
                  weaponClass={appearance.weaponClass}
                  shieldUrl={appearance.shieldUrl}
                  armorTier={appearance.armorTier ?? '20'}
                  helmetEnabled={appearance.helmetEnabled ?? false}
                  petId={mallTab === 'CustomGlb' ? appearance.petId : (selectedMallItem?.petId ?? appearance.petId)}
                  wingsId={mallTab === 'CustomGlb' ? appearance.wingsId : (selectedMallItem?.wingsId ?? appearance.wingsId)}
                  costumeId={
                    mallTab === 'CustomGlb'
                      ? undefined
                      : (selectedMallItem?.costumeId ?? appearance.costumeId)
                  }
                  customGlbCostume={
                    mallTab === 'CustomGlb'
                      ? (selectedGlbEntry ?? appearance.customGlbCostume ?? null)
                      : selectedMallItem?.costumeId
                        ? null
                        : (appearance.customGlbCostume ?? null)
                  }
                  mountId={mallTab === 'CustomGlb' ? appearance.mountId : (selectedMallItem?.mountId ?? appearance.mountId)}
                  mounted={
                    mallTab === 'CustomGlb'
                      ? Boolean(appearance.mounted)
                      : Boolean(selectedMallItem?.mountId) || Boolean(appearance.mounted)
                  }
                  autoRotate={false}
                  yawOffset={previewYaw}
                  resetSignal={previewReset}
                  compact
                />

                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  <button
                    type="button"
                    onClick={() => setPreviewYaw((s) => s - 0.55)}
                    className="shaiya-btn w-6 h-5 text-[10px] rounded-sm"
                    title={L('Girar izquierda', 'Turn left', 'Rotește stânga')}
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewYaw((s) => s + 0.55)}
                    className="shaiya-btn w-6 h-5 text-[10px] rounded-sm"
                    title={L('Girar derecha', 'Turn right', 'Rotește dreapta')}
                  >
                    ▶
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[#d8b760] text-[11px]">{t('mall.balance')}</div>
                <div className="shaiya-subbox px-2 py-1 text-right font-shaiya-num text-[#ffd86b] text-[11.5px] font-bold">
                  {player.apPoints.toLocaleString()} AP
                </div>
              </div>

              <div className="grid grid-cols-1 gap-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    onRefreshItemMail?.();
                    onOpenWindow('itemmail');
                  }}
                  className="shaiya-btn py-1.5 px-2 text-[10.5px] font-semibold rounded-sm flex items-center justify-between"
                >
                  <span>{t('im.title')}</span>
                  <span className="font-shaiya-num px-1.5 rounded bg-black/50 text-[#fde68a]">
                    {itemMailEntries.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Multi-Column Server Catalog + Bundle Preview */}
            <div className="flex flex-col justify-between gap-2 min-w-0">
              <div className="flex flex-wrap gap-1 border-b border-[#5b4827] pb-1.5">
                {mallTabsLoc.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMallTab(tab.id);
                      setMallSearch('');
                      if (tab.id !== 'CustomGlb') {
                        const first = mergedMallItems.find((m) => m.tab === tab.id);
                        if (first) setSelectedMallId(first.id);
                      }
                    }}
                    className={`px-2 py-1 text-[11px] rounded-t-sm border ${
                      mallTab === tab.id
                        ? 'bg-[#2a3159] border-[#7888d4] text-white font-semibold'
                        : 'bg-[#1c1711] border-[#4a3c23] text-[#c9b896] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {mallTab === 'CustomGlb' ? (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 shaiya-subbox p-2 rounded-sm">
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold text-[#fde68a]">
                        {t('mall.glbTitle')}
                      </div>
                      <div className="text-[10px] text-[#cbb88c]">
                        {t('mall.glbSub')}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={glbBusy}
                      onClick={triggerGlbFileUpload}
                      className="shaiya-btn px-2.5 py-1 text-[11px] font-semibold rounded-sm text-[#fde68a] shrink-0 disabled:opacity-50"
                    >
                      {glbBusy
                        ? L('Cargando...', 'Loading...', 'Se încarcă...')
                        : `+ ${t('mall.glbUploadBtn')}`}
                    </button>
                  </div>

                  {glbError && (
                    <div className="px-2 py-1 rounded-sm bg-[#451a1a] border border-[#b91c1c] text-[10.5px] text-[#fecaca]">
                      {glbError}
                    </div>
                  )}

                  {onSyncPatchMobile && (
                    <div className="shaiya-subbox p-2 flex flex-wrap items-center justify-between gap-2 border border-[#5d4a26] bg-[#12161d]/90 rounded-sm">
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold text-[#93c5fd]">
                          🔄 {L('Actualizador del Servidor (patch_mobile)', 'Server Updater (patch_mobile)', 'Actualizare Server (patch_mobile)')}
                        </div>
                        <div className="text-[9.5px] text-[#cbd5e1] truncate">
                          {patchSyncStatus || L('Descarga automática de .GLB, mapas y audio desde /shaiya/patch_mobile', 'Downloads .GLB costumes, maps and audio from /shaiya/patch_mobile', 'Descarcă .GLB, hărți și audio din /shaiya/patch_mobile')}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={patchSyncBusy}
                        onClick={onSyncPatchMobile}
                        className="shaiya-btn px-2.5 py-1 text-[10.5px] font-semibold rounded-sm text-[#bfdbfe] shrink-0 disabled:opacity-50"
                      >
                        {patchSyncBusy
                          ? L('Actualizando...', 'Updating...', 'Actualizare...')
                          : L('Buscar Parches GLB', 'Sync patch_mobile', 'Sincronizează')}
                      </button>
                    </div>
                  )}

                  {customGlbCostumes.length === 0 ? (
                    <div className="shaiya-subbox p-5 text-center space-y-2 rounded-sm">
                      <div className="text-[11.5px] text-[#e5dcc5]">
                        {t('mall.glbNoSaved')}
                      </div>
                      <div className="text-[10px] text-[#cbb88c]">
                        {L(
                          'Acepta trajes en T-Pose / A-Pose con texturas PBR o esqueletos Mixamo/Blender.',
                          'Supports T-Pose / A-Pose meshes with PBR textures or Mixamo/Blender rigs.',
                          'Acceptă modele T-Pose / A-Pose cu texturi PBR sau schelete Mixamo/Blender.'
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[120px] overflow-y-auto shaiya-scroll pr-0.5">
                        {customGlbCostumes.map((glb) => {
                          const selected = selectedGlbEntry?.id === glb.id;
                          const equipped = appearance.customGlbCostume?.id === glb.id;
                          const kb = Math.max(1, Math.round(glb.sizeBytes / 1024));
                          const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
                          return (
                            <div
                              key={glb.id}
                              onClick={() => setSelectedGlbId(glb.id)}
                              className={`flex items-center justify-between gap-2 p-1.5 rounded-sm border cursor-pointer ${
                                selected
                                  ? 'bg-[#2a2216] border-[#d8b057]'
                                  : 'bg-[#120f0c] border-[#4b3d25] hover:border-[#8e713c]'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] text-[#f3e4be] font-medium truncate">
                                  {glb.name}
                                </div>
                                <div className="text-[9.5px] text-[#cbb88c] font-shaiya-num flex items-center gap-1.5">
                                  <span>{sizeLabel}</span>
                                  {equipped && <span className="text-[#4ade80] font-bold">EQ</span>}
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedGlbId(glb.id);
                                    onSelectCustomGlb?.(equipped ? null : glb.id);
                                  }}
                                  className="shaiya-btn px-2 py-0.5 text-[10px] rounded-sm font-semibold"
                                >
                                  {equipped ? t('common.remove') : t('common.equip')}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteCustomGlb?.(glb.id);
                                  }}
                                  className="shaiya-btn px-1.5 py-0.5 text-[10px] rounded-sm text-[#fca5a5]"
                                  title={t('common.delete')}
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {selectedGlbEntry && onUpdateCustomGlb && (
                        <div className="shaiya-subbox p-2 rounded-sm space-y-1.5">
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="font-semibold text-[#fde68a] truncate">
                              {t('mall.glbFitTitle')} · {selectedGlbEntry.name}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateCustomGlb(selectedGlbEntry.id, {
                                  scale: 1,
                                  offsetY: 0,
                                  rotYDeg: 0,
                                  rigMode: 'auto',
                                  hideBaseArmor: true,
                                  hideHead: true,
                                  weaponOffsetX: 0,
                                  weaponOffsetY: 0,
                                  weaponOffsetZ: 0,
                                  weaponRotX: 0,
                                  weaponRotY: 0,
                                  weaponRotZ: 0,
                                  weaponScale: 1,
                                  swapWeaponHand: false,
                                  shieldOffsetX: 0,
                                  shieldOffsetY: 0,
                                  shieldOffsetZ: 0,
                                  shieldRotX: 0,
                                  shieldRotY: 0,
                                  shieldRotZ: 0,
                                  shieldScale: 1,
                                  swapShieldHand: false,
                                  wingsOffsetX: 0,
                                  wingsOffsetY: 0,
                                  wingsOffsetZ: 0,
                                  wingsRotX: 0,
                                  wingsRotY: 0,
                                  wingsRotZ: 0,
                                  wingsScale: 1,
                                  faceLightIntensity: 1,
                                  faceLightY: 0,
                                  faceLightZ: -0.8,
                                  glbBrightness: 1.5,
                                  glbContrast: 1,
                                  glbSaturation: 1,
                                  glbColorHex: '#ffffff',
                                })
                              }
                              className="shaiya-btn px-2 py-0.5 text-[9.5px] rounded-sm"
                            >
                              {t('mall.glbLightReset')}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-[10px]">
                            <div className="flex items-center gap-1">
                              <span className="text-[#cbb88c] w-14 shrink-0">{t('mall.glbScale')}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    scale: Math.round(Math.max(0.4, selectedGlbEntry.scale - 0.005) * 1000) / 1000,
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label={`- ${t('mall.glbScale')}`}
                              >
                                -
                              </button>
                              <input
                                type="range"
                                min={0.4}
                                max={2.0}
                                step={0.005}
                                value={selectedGlbEntry.scale}
                                onChange={(e) =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    scale: Number(e.target.value),
                                  })
                                }
                                className="flex-1 min-w-0 accent-[#d8b057]"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    scale: Math.round(Math.min(2.0, selectedGlbEntry.scale + 0.005) * 1000) / 1000,
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label={`+ ${t('mall.glbScale')}`}
                              >
                                +
                              </button>
                              <span className="font-shaiya-num text-white w-11 text-right shrink-0">
                                {selectedGlbEntry.scale.toFixed(3)}x
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <span className="text-[#cbb88c] w-14 shrink-0">{L('Altura Y', 'Height Y', 'Înălțime Y')}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    offsetY: Math.round(Math.max(-0.5, selectedGlbEntry.offsetY - 0.005) * 1000) / 1000,
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label={`- ${L('Altura Y', 'Height Y', 'Înălțime Y')}`}
                              >
                                -
                              </button>
                              <input
                                type="range"
                                min={-0.5}
                                max={0.5}
                                step={0.005}
                                value={selectedGlbEntry.offsetY}
                                onChange={(e) =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    offsetY: Number(e.target.value),
                                  })
                                }
                                className="flex-1 min-w-0 accent-[#d8b057]"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    offsetY: Math.round(Math.min(0.5, selectedGlbEntry.offsetY + 0.005) * 1000) / 1000,
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label={`+ ${L('Altura Y', 'Height Y', 'Înălțime Y')}`}
                              >
                                +
                              </button>
                              <span className="font-shaiya-num text-white w-11 text-right shrink-0">
                                {selectedGlbEntry.offsetY.toFixed(3)}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] pt-0.5">
                            <div className="flex flex-wrap items-center gap-1">
                              <span className="text-[#cbb88c]">{L('Giro:', 'Turn:', 'Rotire:')}</span>
                              {[-90, 0, 90, 180].map((deg) => (
                                <button
                                  key={deg}
                                  type="button"
                                  onClick={() =>
                                    onUpdateCustomGlb(selectedGlbEntry.id, { rotYDeg: deg })
                                  }
                                  className={`px-1.5 py-0.5 rounded-sm border font-shaiya-num ${
                                    selectedGlbEntry.rotYDeg === deg
                                      ? 'bg-[#2a3159] border-[#7888d4] text-white'
                                      : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c]'
                                  }`}
                                >
                                  {deg}°
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    rotYDeg: Math.max(-180, Math.round(selectedGlbEntry.rotYDeg - 1)),
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label="- 1°"
                              >
                                -
                              </button>
                              <input
                                type="range"
                                min={-180}
                                max={180}
                                step={1}
                                value={selectedGlbEntry.rotYDeg}
                                onChange={(e) =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    rotYDeg: Number(e.target.value),
                                  })
                                }
                                className="w-20 sm:w-24 accent-[#d8b057]"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    rotYDeg: Math.min(180, Math.round(selectedGlbEntry.rotYDeg + 1)),
                                  })
                                }
                                className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                aria-label="+ 1°"
                              >
                                +
                              </button>
                              <span className="font-shaiya-num text-white w-9 text-right">
                                {Math.round(selectedGlbEntry.rotYDeg)}°
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <span className="text-[#cbb88c]">Rig:</span>
                              {(
                                [
                                  ['auto', L('Animado', 'Animated', 'Animat')],
                                  ['rigid', L('Torso fijo', 'Rigid torso', 'Torso fix')],
                                ] as const
                              ).map(([mode, label]) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() =>
                                    onUpdateCustomGlb(selectedGlbEntry.id, { rigMode: mode })
                                  }
                                  className={`px-1.5 py-0.5 rounded-sm border ${
                                    selectedGlbEntry.rigMode === mode
                                      ? 'bg-[#3e2f16] border-[#d8ad4c] text-[#fde68a]'
                                      : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c]'
                                  }`}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-[10px] pt-0.5">
                            <label className="flex items-center gap-1.5 cursor-pointer text-[#e5dcc5]">
                              <input
                                type="checkbox"
                                checked={selectedGlbEntry.hideBaseArmor}
                                onChange={(e) =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    hideBaseArmor: e.target.checked,
                                  })
                                }
                                className="accent-[#d8b057]"
                              />
                              {L('Ocultar armadura base', 'Hide base armor', 'Ascunde armura de bază')}
                            </label>
                            <label className="flex items-center gap-1.5 cursor-pointer text-[#e5dcc5]">
                              <input
                                type="checkbox"
                                checked={selectedGlbEntry.hideHead}
                                onChange={(e) =>
                                  onUpdateCustomGlb(selectedGlbEntry.id, {
                                    hideHead: e.target.checked,
                                  })
                                }
                                className="accent-[#d8b057]"
                              />
                              {L('Ocultar cabeza/pelo (cuerpo completo)', 'Hide head/hair (full body)', 'Ascunde capul/părul (corp întreg)')}
                            </label>
                          </div>

                          {/* Ajuste en vivo de Arma, Escudo, Alas y Luz/Color de Cara */}
                          <div className="pt-1.5 mt-1 border-t border-[#4b3d24] space-y-1.5">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                              <div className="flex flex-wrap items-center gap-1">
                                {(
                                  [
                                    ['weapon', t('mall.glbTab.weapon')],
                                    ['shield', t('mall.glbTab.shield')],
                                    ['wings', t('mall.glbTab.wings')],
                                    ['face', t('mall.glbTab.light')],
                                  ] as const
                                ).map(([tabId, label]) => (
                                  <button
                                    key={tabId}
                                    type="button"
                                    onClick={() => setGlbEquipTab(tabId)}
                                    className={`px-2 py-0.5 rounded-sm border font-semibold ${
                                      glbEquipTab === tabId
                                        ? 'bg-[#2a3159] border-[#7888d4] text-white'
                                        : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c] hover:text-white'
                                    }`}
                                  >
                                    {label}
                                  </button>
                                ))}
                              </div>

                              <div className="flex items-center gap-1.5">
                                {glbEquipTab === 'weapon' && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateCustomGlb(selectedGlbEntry.id, {
                                          swapWeaponHand: !selectedGlbEntry.swapWeaponHand,
                                        })
                                      }
                                      className={`px-2 py-0.5 rounded-sm border text-[9.5px] font-semibold ${
                                        selectedGlbEntry.swapWeaponHand
                                          ? 'bg-[#2a3159] border-[#7888d4] text-white'
                                          : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c]'
                                      }`}
                                    >
                                      {selectedGlbEntry.swapWeaponHand
                                        ? L('Mano: Invertida', 'Hand: Swapped', 'Mână: Inversată')
                                        : L('Mano: Auto', 'Hand: Auto', 'Mână: Auto')}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateCustomGlb(selectedGlbEntry.id, {
                                          weaponOffsetX: 0,
                                          weaponOffsetY: 0,
                                          weaponOffsetZ: 0,
                                          weaponRotX: 0,
                                          weaponRotY: 0,
                                          weaponRotZ: 0,
                                          weaponScale: 1,
                                          swapWeaponHand: false,
                                        })
                                      }
                                      className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm"
                                    >
                                      {L('Reset Arma', 'Reset Weapon', 'Reset Armă')}
                                    </button>
                                  </>
                                )}

                                {glbEquipTab === 'shield' && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateCustomGlb(selectedGlbEntry.id, {
                                          swapShieldHand: !(
                                            selectedGlbEntry.swapShieldHand ??
                                            selectedGlbEntry.swapWeaponHand ??
                                            false
                                          ),
                                        })
                                      }
                                      className={`px-2 py-0.5 rounded-sm border text-[9.5px] font-semibold ${
                                        (selectedGlbEntry.swapShieldHand ??
                                        selectedGlbEntry.swapWeaponHand)
                                          ? 'bg-[#2a3159] border-[#7888d4] text-white'
                                          : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c]'
                                      }`}
                                    >
                                      {(selectedGlbEntry.swapShieldHand ??
                                      selectedGlbEntry.swapWeaponHand)
                                        ? L('Mano: Invertida', 'Hand: Swapped', 'Mână: Inversată')
                                        : L('Mano: Auto', 'Hand: Auto', 'Mână: Auto')}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateCustomGlb(selectedGlbEntry.id, {
                                          shieldOffsetX: 0,
                                          shieldOffsetY: 0,
                                          shieldOffsetZ: 0,
                                          shieldRotX: 0,
                                          shieldRotY: 0,
                                          shieldRotZ: 0,
                                          shieldScale: 1,
                                          swapShieldHand: false,
                                        })
                                      }
                                      className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm"
                                    >
                                      {L('Reset Escudo', 'Reset Shield', 'Reset Scut')}
                                    </button>
                                  </>
                                )}

                                {glbEquipTab === 'wings' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateCustomGlb(selectedGlbEntry.id, {
                                        wingsOffsetX: 0,
                                        wingsOffsetY: 0,
                                        wingsOffsetZ: 0,
                                        wingsRotX: 0,
                                        wingsRotY: 0,
                                        wingsRotZ: 0,
                                        wingsScale: 1,
                                      })
                                    }
                                    className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm"
                                  >
                                    {L('Reset Alas', 'Reset Wings', 'Reset Aripi')}
                                  </button>
                                )}

                                {glbEquipTab === 'face' && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onUpdateCustomGlb(selectedGlbEntry.id, {
                                        faceLightIntensity: 1,
                                        faceLightY: 0,
                                        faceLightZ: -0.8,
                                        glbBrightness: 1.5,
                                        glbContrast: 1,
                                        glbSaturation: 1,
                                        glbColorHex: '#ffffff',
                                      })
                                    }
                                    className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm"
                                  >
                                    {L('Reset Luz', 'Reset Light', 'Reset Lumină')}
                                  </button>
                                )}
                              </div>
                            </div>

                            {glbEquipTab === 'shield' && !appearance.shieldUrl && (
                              <div className="text-[9.5px] text-[#cbb88c]/90">
                                {L(
                                  'Equipa un escudo o arma secundaria en tu personaje para previsualizar el ajuste.',
                                  'Equip a shield or off-hand item to preview the adjustment.',
                                  'Echipează un scut pentru a previzualiza ajustarea.'
                                )}
                              </div>
                            )}
                            {glbEquipTab === 'wings' && !appearance.wingsId && (
                              <div className="text-[9.5px] text-[#cbb88c]/90">
                                {L(
                                  'Equipa unas alas desde tu Inventario o Item Mall para previsualizar el ajuste.',
                                  'Equip wings from Inventory or Item Mall to preview the adjustment.',
                                  'Echipează o pereche de aripi din Inventar sau Item Mall pentru previzualizare.'
                                )}
                              </div>
                            )}

                            {glbEquipTab === 'face' ? (
                              <div className="space-y-2 text-[10px]">
                                <div className="flex flex-wrap items-center gap-1">
                                  <span className="text-[#cbb88c] mr-0.5">Presets:</span>
                                  {(
                                    [
                                      [
                                        L('Por Defecto', 'Default', 'Implicit'),
                                        {
                                          faceLightIntensity: 1,
                                          faceLightY: 0,
                                          faceLightZ: -0.8,
                                          glbBrightness: 1.5,
                                          glbContrast: 1,
                                          glbSaturation: 1,
                                          glbColorHex: '#ffffff',
                                        },
                                      ],
                                      [
                                        L('Natural', 'Natural', 'Natural'),
                                        {
                                          faceLightIntensity: 0,
                                          glbBrightness: 1,
                                          glbContrast: 1,
                                          glbSaturation: 1,
                                          glbColorHex: '#ffffff',
                                        },
                                      ],
                                      [
                                        L('Cara +Luz', 'Face +Light', 'Față +Lumină'),
                                        {
                                          faceLightIntensity: 1.2,
                                          glbBrightness: 1.15,
                                          glbContrast: 1.05,
                                          glbSaturation: 1.05,
                                          glbColorHex: '#fff5ea',
                                        },
                                      ],
                                      [
                                        L('Sol Cálido', 'Warm Sun', 'Soare Cald'),
                                        {
                                          faceLightIntensity: 1.35,
                                          glbBrightness: 1.2,
                                          glbContrast: 1.12,
                                          glbSaturation: 1.15,
                                          glbColorHex: '#ffe2bd',
                                        },
                                      ],
                                      [
                                        L('Contraste+', 'Contrast+', 'Contrast+'),
                                        {
                                          faceLightIntensity: 0.9,
                                          glbBrightness: 1.1,
                                          glbContrast: 1.35,
                                          glbSaturation: 1.15,
                                          glbColorHex: '#ffffff',
                                        },
                                      ],
                                      [
                                        L('Frío', 'Cool', 'Rece'),
                                        {
                                          faceLightIntensity: 1.1,
                                          glbBrightness: 1.12,
                                          glbContrast: 1.08,
                                          glbSaturation: 0.95,
                                          glbColorHex: '#d4e6ff',
                                        },
                                      ],
                                    ] as const
                                  ).map(([label, preset]) => (
                                    <button
                                      key={label}
                                      type="button"
                                      onClick={() => onUpdateCustomGlb(selectedGlbEntry.id, preset)}
                                      className="px-1.5 py-0.5 rounded-sm border bg-[#16120d] border-[#59472b] text-[#e7d8b5] hover:border-[#d8b057] hover:text-white"
                                    >
                                      {label}
                                    </button>
                                  ))}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                                  {(
                                    [
                                      ['faceLightIntensity', t('mall.glbFaceLight'), 0, 2.5, 0.01, 1, 2],
                                      ['faceLightY', L('Altura Luz', 'Light Y', 'Lumină Y'), -0.5, 0.5, 0.005, 0, 3],
                                      ['faceLightZ', L('Frente Luz', 'Light Z', 'Lumină Z'), -0.8, 0.8, 0.005, -0.8, 3],
                                      ['glbBrightness', t('mall.glbBrightness'), 0.3, 2.5, 0.01, 1.5, 2],
                                      ['glbContrast', t('mall.glbContrast'), 0.4, 2.2, 0.01, 1, 2],
                                      ['glbSaturation', t('mall.glbSaturation'), 0, 2.0, 0.01, 1, 2],
                                    ] as const
                                  ).map(([field, label, min, max, step, defVal, dec]) => {
                                    const val = (selectedGlbEntry[field] as number | undefined) ?? defVal;
                                    const clampStep = (next: number) =>
                                      Math.round(Math.max(min, Math.min(max, next)) * 1000) / 1000;
                                    return (
                                      <div key={field} className="flex items-center gap-1">
                                        <span className="text-[#cbb88c] w-16 shrink-0">{label}</span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onUpdateCustomGlb(selectedGlbEntry.id, {
                                              [field]: clampStep(val - step),
                                            })
                                          }
                                          className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                          aria-label={`- ${label}`}
                                        >
                                          -
                                        </button>
                                        <input
                                          type="range"
                                          min={min}
                                          max={max}
                                          step={step}
                                          value={val}
                                          onChange={(e) =>
                                            onUpdateCustomGlb(selectedGlbEntry.id, {
                                              [field]: Number(e.target.value),
                                            })
                                          }
                                          className="flex-1 min-w-0 accent-[#f59e0b]"
                                        />
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onUpdateCustomGlb(selectedGlbEntry.id, {
                                              [field]: clampStep(val + step),
                                            })
                                          }
                                          className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                          aria-label={`+ ${label}`}
                                        >
                                          +
                                        </button>
                                        <span className="font-shaiya-num text-white w-11 text-right shrink-0">
                                          {val.toFixed(dec)}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="flex flex-wrap items-center gap-1 pt-0.5">
                                  <span className="text-[#cbb88c] mr-0.5">{t('mall.glbTintColor')}</span>
                                  {(
                                    [
                                      ['#ffffff', L('Normal', 'White', 'Alb')],
                                      ['#ffe5cc', L('Piel', 'Warm', 'Cald')],
                                      ['#ffd79a', t('mall.glbColor.gold')],
                                      ['#ffd2df', t('mall.glbColor.rose')],
                                      ['#d4e6ff', t('mall.glbColor.cool')],
                                      ['#b8c2d6', L('Sombra', 'Shadow', 'Umbră')],
                                    ] as const
                                  ).map(([hex, label]) => {
                                    const active =
                                      (selectedGlbEntry.glbColorHex ?? '#ffffff').toLowerCase() === hex;
                                    return (
                                      <button
                                        key={hex}
                                        type="button"
                                        onClick={() =>
                                          onUpdateCustomGlb(selectedGlbEntry.id, { glbColorHex: hex })
                                        }
                                        className={`flex items-center gap-1 px-1.5 py-0.5 rounded-sm border text-[9.5px] ${
                                          active
                                            ? 'bg-[#2a3159] border-[#7888d4] text-white font-semibold'
                                            : 'bg-[#120f0c] border-[#4b3d25] text-[#cbb88c] hover:text-white'
                                        }`}
                                      >
                                        <span
                                          className="w-2.5 h-2.5 rounded-sm border border-black/60 inline-block shrink-0"
                                          style={{ backgroundColor: hex }}
                                        />
                                        {label}
                                      </button>
                                    );
                                  })}
                                  <label className="flex items-center gap-1 px-1.5 py-0.5 rounded-sm border border-[#4b3d25] bg-[#120f0c] text-[#cbb88c] hover:text-white cursor-pointer text-[9.5px]">
                                    <span>{L('Otro', 'Custom', 'Altul')}</span>
                                    <input
                                      type="color"
                                      value={selectedGlbEntry.glbColorHex ?? '#ffffff'}
                                      onChange={(e) =>
                                        onUpdateCustomGlb(selectedGlbEntry.id, {
                                          glbColorHex: e.target.value,
                                        })
                                      }
                                      className="w-4 h-4 bg-transparent border-0 p-0 cursor-pointer"
                                    />
                                  </label>
                                </div>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-[10px]">
                                {(glbEquipTab === 'weapon'
                                  ? ([
                                      ['weaponOffsetX', L('Arma X', 'Weapon X', 'Armă X'), -0.45, 0.45, 0.002, 3],
                                      ['weaponOffsetY', L('Arma Y', 'Weapon Y', 'Armă Y'), -0.45, 0.45, 0.002, 3],
                                      ['weaponOffsetZ', L('Arma Z', 'Weapon Z', 'Armă Z'), -0.45, 0.45, 0.002, 3],
                                      ['weaponScale', L('Escala Arma', 'Wpn Scale', 'Scară Armă'), 0.4, 2.2, 0.01, 2],
                                      ['weaponRotX', 'Rot X', -180, 180, 1, 0],
                                      ['weaponRotY', 'Rot Y', -180, 180, 1, 0],
                                      ['weaponRotZ', 'Rot Z', -180, 180, 1, 0],
                                    ] as const)
                                  : glbEquipTab === 'shield'
                                    ? ([
                                        ['shieldOffsetX', L('Escudo X', 'Shield X', 'Scut X'), -0.6, 0.6, 0.002, 3],
                                        ['shieldOffsetY', L('Escudo Y', 'Shield Y', 'Scut Y'), -0.6, 0.6, 0.002, 3],
                                        ['shieldOffsetZ', L('Escudo Z', 'Shield Z', 'Scut Z'), -0.6, 0.6, 0.002, 3],
                                        ['shieldScale', L('Escala Esc.', 'Shd Scale', 'Scară Scut'), 0.3, 2.5, 0.01, 2],
                                        ['shieldRotX', 'Rot X', -180, 180, 1, 0],
                                        ['shieldRotY', 'Rot Y', -180, 180, 1, 0],
                                        ['shieldRotZ', 'Rot Z', -180, 180, 1, 0],
                                      ] as const)
                                    : ([
                                        ['wingsOffsetX', L('Alas X', 'Wings X', 'Aripi X'), -1.2, 1.2, 0.002, 3],
                                        ['wingsOffsetY', L('Alas Y', 'Wings Y', 'Aripi Y'), -1.2, 1.2, 0.002, 3],
                                        ['wingsOffsetZ', L('Alas Z', 'Wings Z', 'Aripi Z'), -1.2, 1.2, 0.002, 3],
                                        ['wingsScale', L('Escala Alas', 'Wings Scale', 'Scară Aripi'), 0.3, 2.5, 0.01, 2],
                                        ['wingsRotX', 'Rot X', -180, 180, 1, 0],
                                        ['wingsRotY', 'Rot Y', -180, 180, 1, 0],
                                        ['wingsRotZ', 'Rot Z', -180, 180, 1, 0],
                                      ] as const)
                                ).map(([field, label, min, max, step, dec]) => {
                                  const isScaleField =
                                    field === 'weaponScale' ||
                                    field === 'shieldScale' ||
                                    field === 'wingsScale';
                                  const val =
                                    (selectedGlbEntry[field] as number | undefined) ??
                                    (isScaleField ? 1 : 0);
                                  const clampStep = (next: number) =>
                                    Math.round(Math.max(min, Math.min(max, next)) * 1000) / 1000;
                                  return (
                                    <div key={field} className="flex items-center gap-1">
                                      <span className="text-[#cbb88c] w-16 shrink-0">{label}</span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onUpdateCustomGlb(selectedGlbEntry.id, {
                                            [field]: clampStep(val - step),
                                          })
                                        }
                                        className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                        aria-label={`- ${label}`}
                                      >
                                        -
                                      </button>
                                      <input
                                        type="range"
                                        min={min}
                                        max={max}
                                        step={step}
                                        value={val}
                                        onChange={(e) =>
                                          onUpdateCustomGlb(selectedGlbEntry.id, {
                                            [field]: Number(e.target.value),
                                          })
                                        }
                                        className="flex-1 min-w-0 accent-[#60a5fa]"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onUpdateCustomGlb(selectedGlbEntry.id, {
                                            [field]: clampStep(val + step),
                                          })
                                        }
                                        className="w-5 h-5 flex items-center justify-center rounded-sm border border-[#59472b] bg-[#16120d] text-[#fde68a] hover:border-[#d8b057] font-bold leading-none shrink-0"
                                        aria-label={`+ ${label}`}
                                      >
                                        +
                                      </button>
                                      <span className="font-shaiya-num text-white w-11 text-right shrink-0">
                                        {dec === 0 ? `${Math.round(val)}°` : val.toFixed(dec)}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-[#4b3d24]">
                    {selectedGlbEntry && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectCustomGlb?.(
                            appearance.customGlbCostume?.id === selectedGlbEntry.id
                              ? null
                              : selectedGlbEntry.id
                          )
                        }
                        className="shaiya-btn px-3 py-1 text-[11px] rounded-sm font-semibold"
                      >
                        {appearance.customGlbCostume?.id === selectedGlbEntry.id
                          ? L('Quitar del personaje', 'Unequip', 'Scoate costumul')
                          : L('Equipar en mundo', 'Equip in world', 'Echipează în lume')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onClose('mall')}
                      className="shaiya-btn px-3 py-1 text-[11px] rounded-sm"
                    >
                      {t('common.close')}
                    </button>
                  </div>
                </div>
              ) : (
                <>

              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={mallSearch}
                  onChange={(e) => setMallSearch(e.target.value)}
                  placeholder={t('mall.searchPlaceholder')}
                  className="flex-1 shaiya-subbox px-2 py-1 text-[11px] text-white placeholder-[#8e7d60] focus:outline-none focus:border-[#d8b057]"
                />
                <span className="text-[10px] font-shaiya-num text-[#cbb88c] shrink-0">
                  {filteredMall.length} {L('prod.', 'items', 'prod.')}
                </span>
              </div>

              {/* 2–3 Column Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-[210px] overflow-y-auto shaiya-scroll pr-0.5">
                {filteredMall.length === 0 && (
                  <div className="col-span-full py-6 text-center text-[11px] text-[#cbb88b]">
                    {L('Sin coincidencias en esta pestaña.', 'No matching items in this tab.', 'Nicio potrivire în această filă.')}
                  </div>
                )}
                {filteredMall.map((item) => {
                  const selected = selectedMallItem?.id === item.id;
                  const reqLvl = item.reqLevel ?? 1;
                  const itemEquipped =
                    (item.wingsId && appearance.wingsId === item.wingsId) ||
                    (item.costumeId && appearance.costumeId === item.costumeId) ||
                    (item.petId && appearance.petId === item.petId) ||
                    (item.mountId && appearance.mounted && appearance.mountId === item.mountId);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedMallId(item.id)}
                      className={`flex items-center gap-2 p-1.5 rounded-sm border text-left transition-colors ${
                        selected
                          ? 'bg-[#2a2216] border-[#d8b057]'
                          : 'bg-[#120f0c] border-[#4b3d25] hover:border-[#8e713c]'
                      }`}
                    >
                      <div
                        className="w-9 h-9 shrink-0 rounded-sm border border-[#725a30] flex items-center justify-center overflow-hidden p-0.5"
                        style={{ backgroundColor: '#1b1610' }}
                      >
                        <ItemSpriteIcon
                          sheet={item.spriteSheet}
                          cell={item.spriteCell}
                          accent={item.accent}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-[#e2b95b] font-medium truncate">
                          {translateItemName(item.name, lang)}
                        </div>
                        <div className="flex items-center justify-between text-[10px] gap-1">
                          <span className="text-white font-shaiya-num truncate">
                            {item.price === 0 ? '0 AP' : `${item.price.toLocaleString()} AP`}
                          </span>
                          {itemEquipped ? (
                            <span className="text-[9.5px] font-bold text-[#4ade80] shrink-0">EQ</span>
                          ) : reqLvl > 1 ? (
                            <span className="text-[#ef4444] font-semibold shrink-0">( {t('common.levelShort')} {reqLvl} )</span>
                          ) : (
                            item.bundleItems && item.bundleItems.length > 1 && (
                              <span className="text-[#93c5fd] font-shaiya-num shrink-0">
                                {item.bundleItems.length} {L('obj.', 'items', 'ob.')}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bundle Preview Panel (up to 24 bundled items in 4 columns) */}
              {selectedMallItem && (
                <div className="shaiya-subbox p-2 rounded-sm space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#fde68a] truncate">
                      {translateItemName(selectedMallItem.name, lang)}
                      {selectedMallItem.productCode ? ` · ${selectedMallItem.productCode}` : ''}
                    </span>
                    <span className="text-[10px] text-[#cbb88c] shrink-0">
                      {selectedMallItem.bundleItems && selectedMallItem.bundleItems.length > 0
                        ? L(
                            `Incluye (${selectedMallItem.bundleItems.length} objetos)`,
                            `Includes (${selectedMallItem.bundleItems.length} items)`,
                            `Include (${selectedMallItem.bundleItems.length} obiecte)`
                          )
                        : L('Artículo individual', 'Single item', 'Articol individual')}
                    </span>
                  </div>
                  {selectedMallItem.bundleItems && selectedMallItem.bundleItems.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 max-h-[82px] overflow-y-auto shaiya-scroll pr-0.5">
                      {selectedMallItem.bundleItems.slice(0, 24).map((bi, bIdx) => (
                        <div
                          key={`${bi.itemId}-${bIdx}`}
                          className="flex items-center gap-1.5 px-1.5 py-0.5 rounded-sm bg-black/50 border border-[#4a3c23] text-[9.5px]"
                          title={`${translateItemName(bi.name, lang)} x${bi.qty}`}
                        >
                          <div className="w-5 h-5 shrink-0 flex items-center justify-center overflow-hidden">
                            <ItemSpriteIcon sheet={bi.spriteSheet} cell={bi.spriteCell} accent="#d8b760" />
                          </div>
                          <span className="truncate text-[#e5dcc5] flex-1">{translateItemName(bi.name, lang)}</span>
                          {bi.qty > 1 && (
                            <span className="font-shaiya-num text-[#ffd86b] shrink-0">x{bi.qty}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10.5px] text-[#cbb88c] leading-snug">
                      {translateItemDescription(selectedMallItem.description, lang)}
                    </p>
                  )}
                </div>
              )}

              {/* Action Footer + Gift Modal */}
              {giftModalOpen && selectedMallItem && (
                <div className="shaiya-subbox p-2 rounded-sm border border-[#d8b057] flex items-center gap-1.5">
                  <input
                    type="text"
                    value={giftTargetInput}
                    onChange={(e) => setGiftTargetInput(e.target.value)}
                    placeholder={t('mall.giftToPlaceholder')}
                    className="flex-1 min-w-0 px-2 py-1 rounded-sm bg-[#120e09] border border-[#6e562b] text-[11px] text-white"
                  />
                  <button
                    type="button"
                    disabled={!giftTargetInput.trim() || player.apPoints < selectedMallItem.price}
                    onClick={() => {
                      onGiftMallItem?.(selectedMallItem, giftTargetInput.trim());
                      setGiftTargetInput('');
                      setGiftModalOpen(false);
                    }}
                    className="shaiya-btn px-2.5 py-1 text-[10.5px] rounded-sm font-semibold disabled:opacity-40"
                  >
                    {t('common.send')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGiftModalOpen(false)}
                    className="shaiya-btn px-2 py-1 text-[10.5px] rounded-sm"
                  >
                    {t('common.cancel')}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-1.5 pt-1 border-t border-[#4b3d24]">
                {isSelectedCosmetic && selectedMallItem && (
                  <button
                    type="button"
                    onClick={() => onBuyMallItem(selectedMallItem, true)}
                    className="shaiya-btn px-3 py-1 text-[11px] rounded-sm font-semibold"
                  >
                    {isSelectedCosmeticEquipped
                      ? t('common.remove')
                      : L('Equipar ahora', 'Equip now', 'Echipează acum')}
                  </button>
                )}
                {selectedMallItem?.productCode && onGiftMallItem && (
                  <button
                    type="button"
                    disabled={player.apPoints < selectedMallItem.price}
                    onClick={() => setGiftModalOpen((v) => !v)}
                    className="shaiya-btn px-3 py-1 text-[11px] rounded-sm disabled:opacity-40"
                  >
                    {t('mall.giftBtn')}
                  </button>
                )}
                <button
                  type="button"
                  disabled={!selectedMallItem || player.apPoints < selectedMallItem.price}
                  onClick={() => selectedMallItem && onBuyMallItem(selectedMallItem, false)}
                  className="shaiya-btn px-3 py-1 text-[11px] rounded-sm font-semibold disabled:opacity-40"
                >
                  {isSelectedCosmetic
                    ? L('Comprar / Bolsa', 'Buy / Bag', 'Cumpără / Sac')
                    : t('common.buy')}
                </button>
                <button
                  type="button"
                  onClick={() => onClose('mall')}
                  className="shaiya-btn px-3 py-1 text-[11px] rounded-sm"
                >
                  {t('common.close')}
                </button>
              </div>
                </>
              )}
            </div>
          </div>
        </WindowFrame>
      )}

      {/* 3. SKILL [K] */}
      {windowStates.skill === 'open' && (
        <WindowFrame
          id="skill"
          title={`${t('dock.skill')} · ${translateClassName(player.className, lang)} [K]`}
          iconSrc="/shaiya/ui/dock_skill.png"
          zIndex={getZ('skill')}
          defaultPos={{ x: Math.max(40, window.innerWidth - 335), y: 175 }}
          widthClass="w-[310px]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-[#c5b38c] truncate">
                {t('status.classLabel')}:{' '}
                <strong className="text-[#f3cf72]">{translateClassName(player.className, lang)}</strong>
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[#d8b760]">{t('skill.pointsLabel')}</span>
                <span className="shaiya-subbox px-2.5 py-0.5 font-shaiya-num text-[#fde68a] font-bold">
                  {player.usableSkillPoints} {t('common.pointsShort')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[28px_1fr] gap-1.5">
              {/* Vertical Category Tabs (Passive / Basic / Combat / Special) */}
              <div className="flex flex-col gap-1">
                {SKILL_TABS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSkillTab(cat)}
                    className={`py-2 px-0.5 rounded-sm border text-[10px] leading-none flex items-center justify-center [writing-mode:vertical-rl] rotate-180 ${
                      skillTab === cat
                        ? 'bg-[#463620] border-[#d3aa52] text-[#fff2cc] font-semibold'
                        : 'bg-[#17130f] border-[#4b3c23] text-[#ab9b7b]'
                    }`}
                  >
                    {cat === 'Actions' ? L('Acciones', 'Actions', 'Acțiuni') : t(`skill.tab.${cat}`)}
                  </button>
                ))}
              </div>

              {/* Skill & Basic Actions List */}
              <div className="space-y-1.5 max-h-[280px] overflow-y-auto shaiya-scroll pr-0.5">
                {skillTab === 'Actions'
                  ? BASIC_ACTION_ITEMS.map((act) => {
                      const actRef = makeBasicActionRef(act.id);
                      const curIdx = hotbarSlots.indexOf(actRef);
                      return (
                        <div
                          key={`win-act-${act.id}`}
                          draggable={Boolean(onAssignSkillSlot)}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/shaiya-skill', actRef);
                          }}
                          className="flex items-center gap-2 p-1.5 shaiya-subbox rounded-sm"
                        >
                          <button
                            type="button"
                            onClick={() => onCastSkill(actRef)}
                            className="relative w-10 h-10 shrink-0 rounded-sm bg-[#16120d] border border-[#7c6335] flex items-center justify-center hover:border-[#f0c766] overflow-hidden"
                            title={L('Ejecutar acción', 'Use action', 'Folosește acțiunea')}
                          >
                            <img
                              src={act.iconSrc}
                              alt=""
                              aria-hidden="true"
                              draggable={false}
                              className="w-8 h-8 object-contain"
                            />
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="text-[11.5px] font-medium text-[#f5ecd8] truncate">
                              {t(act.labelKey)}
                            </div>
                            <div className="text-[10px] text-[#94a3b8] truncate">
                              {L('Acción básica', 'Basic action', 'Acțiune de bază')}
                              {act.hotkey ? ` · [${act.hotkey}]` : ''}
                            </div>
                          </div>

                          {onAssignSkillSlot && (
                            <select
                              aria-label={t('skill.assignBtn')}
                              value={curIdx >= 0 ? String(curIdx) : ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (val !== '') {
                                  onAssignSkillSlot(actRef, Number(val));
                                }
                              }}
                              title={L('Asignar acción a casilla (1-20)', 'Assign action to slot (1-20)', 'Atribuie acțiunea unui slot (1-20)')}
                              className="w-11 bg-[#14100b] border border-[#5a4726] rounded-sm text-[9px] font-shaiya-num text-[#f3cf72] px-0.5 py-0.5 shrink-0"
                            >
                              <option value="">+{t('skill.assignBtn')}</option>
                              {Array.from({ length: 20 }, (_, sIdx) => (
                                <option key={sIdx} value={String(sIdx)}>
                                  #{sIdx + 1}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })
                  : skills
                      .filter((s) => s.category === skillTab)
                      .map((sk) => {
                        const skLoc = translateSkill(sk, lang);
                        const isMaxed = Boolean(sk.maxLevel && sk.level >= sk.maxLevel);
                        const canUpgrade = !isMaxed && player.usableSkillPoints >= sk.pointCost;
                        const reachLabel =
                          sk.combatMode === 'melee'
                            ? L(`Cuerpo (${sk.rangeMeters}m)`, `Melee (${sk.rangeMeters}m)`, `Apropiere (${sk.rangeMeters}m)`)
                            : sk.rangeMeters > 0
                              ? `${sk.rangeMeters}m`
                              : sk.combatMode === 'heal'
                                ? L('Curación', 'Heal', 'Vindecare')
                                : L('Pasiva/Aura', 'Passive/Aura', 'Pasivă/Aură');
                        const powerLabel =
                          sk.id === 'ampliar_bolsa' || sk.sqlSkillId === 4
                            ? L(
                                `Bolsas B1–B${Math.min(5, 2 + sk.level)}`,
                                `Bags B1–B${Math.min(5, 2 + sk.level)}`,
                                `Saci B1–B${Math.min(5, 2 + sk.level)}`
                              )
                            : sk.damageBase > 0
                              ? L(`Daño ${sk.damageBase}`, `Dmg ${sk.damageBase}`, `Daune ${sk.damageBase}`)
                              : sk.healAmount
                                ? `+${sk.healAmount} HP`
                                : sk.buffAtk
                                  ? `+${sk.buffAtk} ATK`
                                  : sk.buffDef
                                    ? `+${sk.buffDef} DEF`
                                    : null;

                        return (
                          <div
                            key={sk.id}
                            draggable={Boolean(onAssignSkillSlot && sk.category !== 'Passive')}
                            onDragStart={(e) => {
                              if (sk.category !== 'Passive') {
                                e.dataTransfer.setData('text/shaiya-skill', sk.id);
                              }
                            }}
                            className="flex items-center gap-2 p-1.5 shaiya-subbox rounded-sm"
                            title={skLoc.description}
                          >
                            <button
                              type="button"
                              onClick={() => onCastSkill(sk.id)}
                              className="relative w-10 h-10 shrink-0 rounded-sm bg-[#16120d] border border-[#7c6335] flex items-center justify-center hover:border-[#f0c766] overflow-hidden"
                              title={L('Usar habilidad', 'Use skill', 'Folosește abilitatea')}
                            >
                              <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                              <span className="absolute bottom-0 right-0.5 text-[9px] font-shaiya-num font-bold text-[#fde68a] bg-black/80 px-0.5 rounded-tl">
                                {sk.level}
                              </span>
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="text-[11.5px] font-medium text-[#f5ecd8] truncate">
                                {skLoc.name}{' '}
                                <span className="text-[#f3cf72] text-[10px]">
                                  Lv{sk.level}
                                  {sk.maxLevel ? `/${sk.maxLevel}` : ''}
                                </span>
                              </div>
                              <div className="text-[10px] text-[#e05a5a] truncate">
                                {t('common.levelShort')}{sk.reqLevel} · <span className="text-[#c5b38c]">{reachLabel}</span>
                                {powerLabel ? <span className="text-[#86efac]"> · {powerLabel}</span> : null}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] font-shaiya-num mt-0.5">
                                {sk.mpCost > 0 && <span className="text-[#7dd3fc]">MP {sk.mpCost}</span>}
                                {sk.spCost > 0 && <span className="text-[#fde047]">SP {sk.spCost}</span>}
                                {sk.mpCost === 0 && sk.spCost === 0 && (
                                  <span className="text-[#94a3b8]">{L('Sin costo MP/SP', 'No MP/SP cost', 'Fără cost MP/SP')}</span>
                                )}
                                <span className="text-[#d8b760]">
                                  · {isMaxed ? 'MAX' : `${t('skill.upgradeBtn')}: ${sk.pointCost} ${t('common.pointsShort')}`}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={!canUpgrade}
                                onClick={() => onUpgradeSkill(sk.id)}
                                className={`w-6 h-6 shaiya-btn text-[10px] flex items-center justify-center rounded-sm shrink-0 ${
                                  !canUpgrade ? 'opacity-40 cursor-not-allowed' : ''
                                }`}
                                title={
                                  isMaxed
                                    ? L('Nivel máximo', 'Max level', 'Nivel maxim')
                                    : canUpgrade
                                      ? L(`Subir nivel (${sk.pointCost} pt)`, `Upgrade (${sk.pointCost} pt)`, `Crește nivelul (${sk.pointCost} pct)`)
                                      : L(`Requiere ${sk.pointCost} pt`, `Requires ${sk.pointCost} pt`, `Necesită ${sk.pointCost} pct`)
                                }
                              >
                                {isMaxed ? '✓' : '▲'}
                              </button>
                              {onAssignSkillSlot && (
                                <select
                                  aria-label={t('skill.assignBtn')}
                                  value={(() => {
                                    const curIdx = hotbarSlots.indexOf(sk.id);
                                    return curIdx >= 0 ? String(curIdx) : '';
                                  })()}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    if (val !== '') {
                                      onAssignSkillSlot(sk.id, Number(val));
                                    }
                                  }}
                                  title={L('Asignar habilidad a casilla (1-20)', 'Assign skill to slot (1-20)', 'Atribuie abilitatea unui slot (1-20)')}
                                  className="w-11 bg-[#14100b] border border-[#5a4726] rounded-sm text-[9px] font-shaiya-num text-[#f3cf72] px-0.5 py-0.5"
                                >
                                  <option value="">+{t('skill.assignBtn')}</option>
                                  {Array.from({ length: 20 }, (_, sIdx) => (
                                    <option key={sIdx} value={String(sIdx)}>
                                      #{sIdx + 1}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </div>
                          </div>
                        );
                      })}
              </div>
            </div>
          </div>
        </WindowFrame>
      )}

      {/* 4. INVENTORY [I] — GAMEUSA PAPERDOLL + BAGS 1-5 + INSPECTOR */}
      {windowStates.inventory === 'open' && (() => {
        const bagItemsSource = filteredInventory.filter((item) => {
          if (invBagNum === 0) return !item.equipped;
          const b = item.bag ?? 1;
          if (item.equipped && b === 0) return false;
          return b === invBagNum || (invBagNum === 1 && b === 0 && !item.equipped);
        });
        const useFixedBagCoords = invBagNum >= 1 && invFilter === 'all';
        const totalBagPages = useFixedBagCoords ? 1 : Math.max(1, Math.ceil(bagItemsSource.length / 24));
        const safeInvPage = Math.min(invPage, totalBagPages - 1);
        const gridSlots: (InventoryItem | undefined)[] = Array.from({ length: 24 }, (_, cellIdx) => {
          if (useFixedBagCoords) {
            const exact = bagItemsSource.find((it) => it.bagSlot === cellIdx);
            if (exact) return exact;
            const unindexed = bagItemsSource.filter(
              (it) => typeof it.bagSlot !== 'number' || it.bagSlot < 0 || it.bagSlot >= 24
            );
            let freePos = 0;
            for (let s = 0; s < cellIdx; s++) {
              if (!bagItemsSource.some((it) => it.bagSlot === s)) freePos++;
            }
            if (!bagItemsSource.some((it) => it.bagSlot === cellIdx)) {
              return unindexed[freePos];
            }
            return undefined;
          }
          return bagItemsSource[safeInvPage * 24 + cellIdx];
        });

        const insp =
          inventory.find((i) => i.id === inspectedInvId) ??
          inventory.find((i) => i.equipped) ??
          inventory[0] ??
          null;
        const inspIsGear = Boolean(insp && isEquipmentKind(insp.kind));

        return (
        <WindowFrame
          id="inventory"
          title={t('win.inventory')}
          iconSrc="/shaiya/ui/dock_inventory.png"
          zIndex={getZ('inventory')}
          defaultPos={{ x: 54, y: 88 }}
          widthClass="w-[min(595px,96vw)]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="grid grid-cols-1 min-[540px]:grid-cols-[248px_1fr] gap-2.5 items-start">
            {/* LEFT COLUMN: AUTHENTIC GAMEUSA INVENTORY PANEL (17-SLOT PAPERDOLL + TABS I..V + 6x4 BAG + GOLD) */}
            <div className="w-[248px] max-w-full mx-auto shrink-0 select-none">
              <div className="relative w-full aspect-[254/509] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_20px_rgba(0,0,0,0.85)]">
                <img
                  src="/shaiya/ui/inven_panel.png"
                  alt={t('win.inventory')}
                  className="w-full h-full object-fill block pointer-events-none select-none"
                  draggable={false}
                />

                {/* 17 Equipment Slots aligned over GameUSA silhouette */}
                {EQUIP_DOLL_SLOTS.map((es) => {
                  const slotLabel = t(es.labelKey);
                  const eqItem = resolveEquipDollItem(inventory, es);
                  const isSel = Boolean(eqItem && insp?.id === eqItem.id);
                  return (
                    <button
                      key={`eqdoll-${es.slot}`}
                      type="button"
                      onClick={() => {
                        if (!eqItem) return;
                        setInspectedInvId(eqItem.id);
                        onUseInventoryItem(eqItem.id);
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        if (eqItem) setInspectedInvId(eqItem.id);
                      }}
                      style={{
                        left: `${es.xPct}%`,
                        top: `${es.yPct}%`,
                        width: `${es.wPct}%`,
                        height: `${es.hPct}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      title={
                        eqItem
                          ? `${slotLabel}: ${translateItemName(eqItem.name, lang)} (${L('Clic para quitar', 'Click to unequip', 'Clic pentru a scoate')})`
                          : `${slotLabel} (${L('Vacío', 'Empty', 'Gol')})`
                      }
                      className={`absolute rounded-[2px] flex items-center justify-center transition-all ${
                        eqItem
                          ? isSel
                            ? 'ring-2 ring-[#fde047] bg-[#1c160c]/80'
                            : 'ring-1 ring-[#d8b057]/75 bg-[#120e09]/70 hover:ring-[#fde68a]'
                          : 'bg-transparent hover:bg-white/10'
                      }`}
                    >
                      {eqItem && (
                        <>
                          <div className="w-[88%] h-[88%] flex items-center justify-center overflow-hidden">
                            <ItemSpriteIcon
                              sheet={eqItem.spriteSheet}
                              cell={eqItem.spriteCell}
                              accent={eqItem.accent}
                            />
                          </div>
                          {(eqItem.enchantLevel ?? 0) > 0 && (
                            <span className="absolute -bottom-1 -right-0.5 px-0.5 rounded bg-black/90 text-[7px] font-bold font-shaiya-num text-[#4ade80] leading-none">
                              +{eqItem.enchantLevel}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}

                {/* Roman Numeral Bag Tabs I..V aligned directly on inven_panel.png */}
                <div
                  className="absolute grid grid-cols-5"
                  style={{ left: '4.5%', top: '56.4%', width: '91%', height: '5.1%' }}
                >
                  {([1, 2, 3, 4, 5] as const).map((b) => {
                    const active = invBagNum === b;
                    const locked = b > unlockedBags;
                    return (
                      <button
                        key={`inven-tab-${b}`}
                        type="button"
                        onClick={() => {
                          setInvBagNum(b);
                          setInvPage(0);
                        }}
                        onDragOver={(e) => {
                          if (!locked && draggedInvId && onMoveInventoryItem) e.preventDefault();
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          const droppedId = draggedInvId || e.dataTransfer.getData('text/plain');
                          if (!locked && droppedId && onMoveInventoryItem) {
                            onMoveInventoryItem(droppedId, b);
                            setInvBagNum(b);
                            setDraggedInvId(null);
                          }
                        }}
                        title={
                          locked
                            ? L(
                                `Bolsa ${b} (Bloqueada — Ampliar Bolsa Nv.${b - 2})`,
                                `Bag ${b} (Locked — Upgrade Bag Lv.${b - 2})`,
                                `Sac ${b} (Blocat — Extindere Sac Nv.${b - 2})`
                              )
                            : `${L('Bolsa', 'Bag', 'Sac')} ${b}`
                        }
                        className={`relative h-full transition-colors ${
                          active
                            ? locked
                              ? 'bg-[#7f1d1d]/40 border-b-2 border-[#f87171]'
                              : 'bg-[#e8b954]/25 border-b-2 border-[#fde047] shadow-[inset_0_0_8px_rgba(253,224,71,0.3)]'
                            : locked
                              ? 'bg-black/55 hover:bg-black/35'
                              : 'hover:bg-white/10'
                        }`}
                      >
                        {locked && (
                          <span className="absolute right-0.5 top-0 text-[8px] leading-none text-[#fca5a5] drop-shadow-[0_1px_1px_#000]">
                            🔒
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 6x4 Bag Grid (24 Slots) aligned directly over dark sockets */}
                <div
                  className="absolute grid grid-cols-6 grid-rows-4 gap-[2px]"
                  style={{ left: '4.6%', top: '61.7%', width: '90.8%', height: '29.6%' }}
                >
                  {invBagNum > unlockedBags ? (
                    <div className="col-span-6 row-span-4 bg-black/82 border border-[#7c2d12] rounded-[2px] flex flex-col items-center justify-center p-2 text-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#fca5a5]">
                        🔒 {L(`Bolsa B${invBagNum} bloqueada`, `Bag B${invBagNum} locked`, `Sacul B${invBagNum} blocat`)}
                      </span>
                      <span className="text-[9.5px] text-[#ded2b6] leading-tight">
                        {L(
                          `Requiere Ampliar Bolsa Nv.${invBagNum - 2} en Pasivas [K].`,
                          `Requires Upgrade Bag Lv.${invBagNum - 2} in Passive [K].`,
                          `Necesită Extindere Sac Nv.${invBagNum - 2} în Pasive [K].`
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSkillTab('Passive');
                          onOpenWindow('skill');
                        }}
                        className="shaiya-btn px-2 py-1 rounded-sm text-[9.5px] font-semibold text-[#fde68a]"
                      >
                        {L('Abrir Pasivas [K]', 'Open Passive [K]', 'Deschide Pasive [K]')}
                      </button>
                    </div>
                  ) : (
                    gridSlots.map((item, cIdx) => {
                      const selected = Boolean(item && insp?.id === item.id);
                      const canDropInSlot = invBagNum >= 1 && Boolean(onMoveInventoryItem);
                      return (
                        <button
                          key={item ? `${item.id}-${cIdx}` : `empty-${cIdx}`}
                          type="button"
                          draggable={Boolean(item && !item.equipped && invBagNum >= 1)}
                          onDragStart={(e) => {
                            if (!item || item.equipped) return;
                            setDraggedInvId(item.id);
                            setInspectedInvId(item.id);
                            e.dataTransfer.setData('text/plain', item.id);
                          }}
                          onDragEnd={() => setDraggedInvId(null)}
                          onDragOver={(e) => {
                            if (canDropInSlot && draggedInvId) e.preventDefault();
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            const droppedId = draggedInvId || e.dataTransfer.getData('text/plain');
                            if (canDropInSlot && droppedId && onMoveInventoryItem) {
                              onMoveInventoryItem(droppedId, invBagNum, cIdx);
                              setDraggedInvId(null);
                            }
                          }}
                          onClick={() => {
                            if (!item) return;
                            setInspectedInvId(item.id);
                            onUseInventoryItem(item.id);
                          }}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            if (item) setInspectedInvId(item.id);
                          }}
                          title={
                            item
                              ? `${translateItemName(item.name, lang)} — ${translateItemDescription(item.description, lang)}`
                              : L('Ranura vacía (arrastra aquí)', 'Empty slot (drag here)', 'Slot gol')
                          }
                          className={`relative w-full h-full rounded-[2px] flex items-center justify-center transition-all overflow-hidden ${
                            item
                              ? selected
                                ? 'ring-2 ring-[#fde047] bg-[#2f2310]/85'
                                : item.equipped
                                  ? 'ring-1 ring-[#4ade80] bg-[#172818]/75'
                                  : 'bg-[#120f0b]/60 hover:ring-1 hover:ring-[#e2b95b]'
                              : draggedInvId && canDropInSlot
                                ? 'hover:bg-[#e8b954]/20 border border-dashed border-[#8e6f38]/50'
                                : 'hover:bg-white/5'
                          }`}
                        >
                          {item && (
                            <>
                              <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                                <ItemSpriteIcon
                                  sheet={item.spriteSheet}
                                  cell={item.spriteCell}
                                  accent={item.accent}
                                />
                              </div>
                              {item.qty > 1 && (
                                <span className="absolute bottom-0 right-0.5 text-[8px] font-bold font-shaiya-num text-[#ffd86b] drop-shadow-[0_1px_1px_#000] leading-none">
                                  {item.qty}
                                </span>
                              )}
                              {(item.enchantLevel ?? 0) > 0 && (
                                <span className="absolute top-0 left-0.5 text-[7px] font-bold font-shaiya-num text-[#4ade80] drop-shadow-[0_1px_1px_#000] leading-none">
                                  +{item.enchantLevel}
                                </span>
                              )}
                            </>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Bottom Gold Readout bar */}
                <div
                  className="absolute flex items-center justify-end px-2 pointer-events-none"
                  style={{ left: '47.5%', top: '93.7%', width: '48%', height: '4.1%' }}
                >
                  <span className="font-shaiya-num text-[10.5px] font-bold text-[#ffd86b] truncate drop-shadow-[0_1px_1px_#000]">
                    {player.gold.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: FILTERS + INSPECTOR + LAPIS SOCKETS + QUICK FORGE LINKS */}
            <div className="space-y-2 min-w-0">
              <div className="shaiya-subbox p-1.5 rounded-sm space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px]">
                  <span className="text-[#d8b760] font-semibold">
                    {t('inv.paperdollTitle')} (17) ·{' '}
                    <span className="text-[#86efac]">
                      {inventory.filter((i) => i.equipped).length} {t('inv.activeInWorld')}
                    </span>{' '}
                    ·{' '}
                    <span className="text-[#93c5fd] font-shaiya-num">
                      {L('Bolsas', 'Bags', 'Saci')} {unlockedBags}/5 ({unlockedBags * 24})
                    </span>
                  </span>
                  {totalBagPages > 1 && (
                    <div className="flex items-center gap-1 font-shaiya-num">
                      <button
                        type="button"
                        onClick={() => setInvPage((p) => Math.max(0, p - 1))}
                        disabled={safeInvPage === 0}
                        className="shaiya-btn px-1.5 py-0.5 rounded-sm disabled:opacity-40"
                      >
                        ◀
                      </button>
                      <span className="text-[#fde68a]">
                        {safeInvPage + 1}/{totalBagPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setInvPage((p) => Math.min(totalBagPages - 1, p + 1))}
                        disabled={safeInvPage >= totalBagPages - 1}
                        className="shaiya-btn px-1.5 py-0.5 rounded-sm disabled:opacity-40"
                      >
                        ▶
                      </button>
                    </div>
                  )}
                </div>

                {/* Bag Selector & Filters */}
                <div className="flex flex-wrap items-center gap-1">
                  {([0, 1, 2, 3, 4, 5] as const).map((b) => {
                    const locked = b > unlockedBags;
                    return (
                      <button
                        key={`bag-pill-${b}`}
                        type="button"
                        onClick={() => {
                          setInvBagNum(b);
                          setInvPage(0);
                        }}
                        onDragOver={(e) => {
                          if (b >= 1 && !locked && draggedInvId && onMoveInventoryItem) e.preventDefault();
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          const droppedId = draggedInvId || e.dataTransfer.getData('text/plain');
                          if (b >= 1 && !locked && droppedId && onMoveInventoryItem) {
                            onMoveInventoryItem(droppedId, b);
                            setInvBagNum(b);
                            setDraggedInvId(null);
                          }
                        }}
                        className={`px-1.5 py-0.5 text-[9.5px] rounded-sm border font-shaiya-num ${
                          invBagNum === b
                            ? locked
                              ? 'bg-[#451a1a] border-[#f87171] text-[#fecaca] font-semibold'
                              : 'bg-[#3e2f16] border-[#d8ad4c] text-[#fff2cc] font-semibold'
                            : locked
                              ? 'bg-[#120e0b] border-[#3d2626] text-[#8f7272]'
                              : 'bg-[#16120d] border-[#433621] text-[#b4a482]'
                        }`}
                      >
                        {b === 0 ? t('inv.filter.all') : locked ? `🔒B${b}` : `B${b}`}
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  {invFilterTabsLoc.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setInvFilter(tab.id);
                        setInvPage(0);
                      }}
                      className={`px-1.5 py-0.5 text-[9.5px] rounded-sm border ${
                        invFilter === tab.id
                          ? 'bg-[#2a3159] border-[#7888d4] text-white font-semibold'
                          : 'bg-[#16120d] border-[#433621] text-[#b4a482] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {(invFilter === 'costume' || customGlbCostumes.length > 0) && (
                <div className="shaiya-subbox p-1.5 rounded-sm space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-[#fde68a]">
                      {L('Trajes .GLB (PC)', '.GLB Costumes (PC)', 'Costume .GLB (PC)')} · {customGlbCostumes.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={triggerGlbFileUpload}
                        className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm text-[#fde68a]"
                      >
                        + {t('mall.glbUploadBtn')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMallTab('CustomGlb');
                          onOpenWindow('mall');
                        }}
                        className="shaiya-btn px-1.5 py-0.5 text-[9.5px] rounded-sm"
                      >
                        {L('Ajustes', 'Settings', 'Setări')}
                      </button>
                    </div>
                  </div>
                  {customGlbCostumes.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {customGlbCostumes.map((glb) => {
                        const eq = appearance.customGlbCostume?.id === glb.id;
                        return (
                          <button
                            key={`inv-glb-${glb.id}`}
                            type="button"
                            onClick={() => onSelectCustomGlb?.(eq ? null : glb.id)}
                            className={`px-2 py-0.5 text-[9.5px] rounded-sm border ${
                              eq
                                ? 'bg-[#2f2412] border-[#f4c553] text-[#4ade80] font-semibold'
                                : 'bg-[#120f0c] border-[#4b3d25] text-[#e5dcc5] hover:border-[#d8b057]'
                            }`}
                          >
                            {eq ? 'EQ · ' : 'GLB · '}
                            {glb.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Selected Item Details & Forge Links */}
              {insp ? (
                <div className="shaiya-subbox p-2 rounded-sm space-y-2 border border-[#6e562b]">
                  <div className="flex items-start gap-2">
                    <div className="relative w-10 h-10 rounded-sm border border-[#8e6f38] bg-[#14100b] flex items-center justify-center shrink-0 p-0.5">
                      <ItemSpriteIcon sheet={insp.spriteSheet} cell={insp.spriteCell} accent={insp.accent} />
                      {insp.equipped && (
                        <span className="absolute -top-1 -left-1 px-1 rounded bg-[#14532d] border border-[#4ade80] text-[7.5px] font-bold text-[#86efac]">
                          EQ
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11.5px] font-bold text-[#fde68a] truncate">
                        {translateItemName(insp.name, lang)}
                        {insp.enchantLevel ? ` [+${insp.enchantLevel}]` : ''}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] text-[#cbb88c]">
                        <span>{translateSlotKind(insp.kind, lang)}</span>
                        {insp.reqLevel ? (
                          <span className="font-shaiya-num text-[#fca5a5]">
                            {t('common.levelShort')}{insp.reqLevel}
                          </span>
                        ) : null}
                        {insp.craftName && (
                          <span className="text-[#93c5fd] font-shaiya-num">{insp.craftName}</span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#ded2b6] leading-snug mt-0.5">
                        {translateItemDescription(insp.description, lang)}
                      </p>
                      {(insp.atkBonus || insp.defBonus || insp.statBonuses) && (() => {
                        const sb = insp.statBonuses;
                        const chips: string[] = [];
                        if (insp.atkBonus) chips.push(`ATQ +${insp.atkBonus}`);
                        if (insp.defBonus) chips.push(`DEF +${insp.defBonus}`);
                        if (sb?.atk) chips.push(`ATQ +${sb.atk}`);
                        if (sb?.magic) chips.push(`MAG +${sb.magic}`);
                        if (sb?.def) chips.push(`DEF +${sb.def}`);
                        if (sb?.resist) chips.push(`RES +${sb.resist}`);
                        if (sb?.str) chips.push(`STR +${sb.str}`);
                        if (sb?.rec) chips.push(`REC +${sb.rec}`);
                        if (sb?.int) chips.push(`INT +${sb.int}`);
                        if (sb?.wis) chips.push(`WIS +${sb.wis}`);
                        if (sb?.dex) chips.push(`DEX +${sb.dex}`);
                        if (sb?.luc) chips.push(`LUC +${sb.luc}`);
                        if (sb?.maxHp) chips.push(`HP +${sb.maxHp}`);
                        if (sb?.maxMp) chips.push(`MP +${sb.maxMp}`);
                        if (sb?.maxSp) chips.push(`SP +${sb.maxSp}`);
                        if (sb?.speedPct) chips.push(`Vel.Mov +${sb.speedPct}%`);
                        if (sb?.atkSpeedPct) chips.push(`Vel.Atq +${sb.atkSpeedPct}%`);
                        if (chips.length === 0) return null;
                        return (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {chips.map((c, idx) => (
                              <span
                                key={`stat-chip-${idx}`}
                                className="px-1.5 py-0.2 bg-[#1e160d] border border-[#6e5428] rounded-sm text-[9px] text-[#86efac] font-shaiya-num"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Durability + Recreate Bonus */}
                  {(inspIsGear || insp.recreateBonus) && (
                    <div className="grid grid-cols-2 gap-1.5 text-[9.5px]">
                      <div className="bg-black/45 border border-[#443620] rounded-sm px-1.5 py-1 flex items-center justify-between">
                        <span className="text-[#cbb88c]">{L('Durab.', 'Durab.', 'Durab.')}</span>
                        <span className="font-shaiya-num text-[#86efac]">
                          {insp.quality ?? 500}/{insp.maxDurability ?? 500}
                        </span>
                      </div>
                      <div className="bg-black/45 border border-[#443620] rounded-sm px-1.5 py-1 flex items-center justify-between truncate">
                        <span className="text-[#93c5fd] truncate">
                          {insp.recreateBonus || L('Sin recrear', 'Standard', 'Standard')}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* 6 Lapis Sockets Display */}
                  {inspIsGear && (
                    <div className="space-y-1">
                      <div className="text-[9.5px] text-[#d8b760] font-semibold">
                        {L('Ranuras Lapis (6)', 'Lapis Sockets (6)', 'Sloturi Lapis (6)')}
                      </div>
                      <div className="grid grid-cols-6 gap-1">
                        {Array.from({ length: 6 }, (_, s) => {
                          const gVal = insp.gems?.[s] ?? 0;
                          const meta = gVal > 0 ? resolveShaiyaItemMeta(30, gVal) : null;
                          return (
                            <div
                              key={`insp-gem-${s}`}
                              title={
                                meta
                                  ? `${L('Ranura', 'Socket', 'Slot')} ${s + 1}: ${meta.name || `Lapis #${gVal}`}`
                                  : `${L('Ranura', 'Socket', 'Slot')} ${s + 1}: ${L('Vacía', 'Empty', 'Liber')}`
                              }
                              className={`h-7 rounded-sm border flex items-center justify-center text-[9px] p-0.5 ${
                                gVal > 0
                                  ? 'bg-[#173357] border-[#60a5fa] text-[#bfdbfe] shadow-[inset_0_0_6px_rgba(96,165,250,0.45)]'
                                  : 'bg-[#100d09] border-[#3d301c] text-[#5e5138]'
                              }`}
                            >
                              {meta ? (
                                <div className="w-full h-full flex items-center justify-center overflow-hidden">
                                  <ItemSpriteIcon sheet={meta.sheet} cell={meta.cell} accent="#38bdf8" />
                                </div>
                              ) : (
                                <span className="font-shaiya-num">○</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Move across Bags B1–B5 */}
                  {!insp.equipped && onMoveInventoryItem && (
                    <div className="flex flex-wrap items-center gap-1 text-[9.5px]">
                      <span className="text-[#cbb88c]">
                        {L('Mover a Bolsa:', 'Move to Bag:', 'Mută în Sac:')}
                      </span>
                      {([1, 2, 3, 4, 5] as const).map((b) => {
                        const curBag = typeof insp.bag === 'number' && insp.bag >= 1 ? insp.bag : 1;
                        const locked = b > unlockedBags;
                        const isCur = curBag === b;
                        return (
                          <button
                            key={`move-bag-${b}`}
                            type="button"
                            onClick={() => {
                              if (locked) {
                                setSkillTab('Passive');
                                onOpenWindow('skill');
                              } else {
                                onMoveInventoryItem(insp.id, b);
                              }
                            }}
                            title={
                              locked
                                ? L(
                                    `Bolsa B${b} bloqueada — Sube Ampliar Bolsa en Pasivas [K]`,
                                    `Bag B${b} locked — Upgrade Bag in Passive [K]`,
                                    `Sac B${b} blocat — Crește Extindere Sac [K]`
                                  )
                                : L(`Mover a Bolsa B${b}`, `Move to Bag B${b}`, `Mută în Sac B${b}`)
                            }
                            className={`px-1.5 py-0.5 rounded-sm border font-shaiya-num ${
                              isCur
                                ? 'bg-[#3e2f16] border-[#d8ad4c] text-[#fde68a] font-bold'
                                : locked
                                  ? 'bg-[#120e0b] border-[#3d2626] text-[#9b7a7a] hover:border-[#f87171]'
                                  : 'bg-[#16120d] border-[#4b3c23] text-[#d6c8aa] hover:border-[#eab308]'
                            }`}
                          >
                            {locked ? `🔒B${b}` : `B${b}`}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Item Action Row */}
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    <ShaiyaBlueBtn
                      type="button"
                      onClick={() => onUseInventoryItem(insp.id)}
                      className="flex-1 min-h-[30px] px-2 rounded-sm text-[10.5px]"
                    >
                      {insp.equipped
                        ? t('common.remove')
                        : insp.kind === 'consumable' || insp.kind === 'rune' || insp.kind.startsWith('potion_')
                          ? L('Usar', 'Use', 'Folosește')
                          : t('common.equip')}
                    </ShaiyaBlueBtn>
                    {inspIsGear && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSmithGearId(insp.id);
                            setSmithTab('link');
                            onOpenWindow('blacksmith');
                          }}
                          className="shaiya-btn px-2 py-1 rounded-sm text-[10px] font-semibold"
                        >
                          {t('bs.tab.enlazar')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSmithGearId(insp.id);
                            setSmithTab('enchant');
                            onOpenWindow('blacksmith');
                          }}
                          className="shaiya-btn px-2 py-1 rounded-sm text-[10px] font-semibold"
                        >
                          {t('bs.tab.encantar')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSmithGearId(insp.id);
                            setSmithTab('recreate');
                            onOpenWindow('blacksmith');
                          }}
                          className="shaiya-btn px-2 py-1 rounded-sm text-[10px] font-semibold"
                        >
                          {t('bs.tab.recrear')}
                        </button>
                      </>
                    )}
                    {!insp.equipped && (
                      <button
                        type="button"
                        onClick={() => onSellItem(insp.id)}
                        className="shaiya-btn px-2 py-1 rounded-sm text-[10px] text-[#fca5a5]"
                      >
                        {t('bs.tab.vender')}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="shaiya-subbox p-3 rounded-sm text-[10.5px] text-[#b4a482]">
                  {t('inv.bagHint')}
                </div>
              )}

              {/* Compact overflow summary if items exist across other bags */}
              <div className="flex items-center justify-between text-[10px] text-[#cbb88c] px-1">
                <span>{t('inv.bagHint')}</span>
                <span className="font-shaiya-num text-[#ffd86b]">
                  {bagItemsSource.length} {L('obj.', 'items', 'ob.')}
                </span>
              </div>
            </div>
          </div>
        </WindowFrame>
        );
      })()}

      {/* 5. QUEST [U] — TWO-PANE SHAIYA MISSION JOURNAL */}
      {windowStates.quest === 'open' && (() => {
        const activeQuest = quests.find((q) => q.id === selectedQuestId) ?? quests[0] ?? null;
        const activeQuestLoc = activeQuest ? translateQuest(activeQuest, lang) : null;
        return (
        <WindowFrame
          id="quest"
          title={t('win.quest')}
          iconSrc="/shaiya/ui/dock_quest.png"
          zIndex={getZ('quest')}
          defaultPos={{ x: 130, y: 120 }}
          widthClass="w-[min(540px,96vw)]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-[215px_1fr] gap-2">
              {/* Left Mission List (quest_panel style) */}
              <div className="shaiya-subbox p-1.5 rounded-sm space-y-1 max-h-[260px] overflow-y-auto shaiya-scroll">
                {quests.map((q) => {
                  const qLoc = translateQuest(q, lang);
                  const isSel = activeQuest?.id === q.id;
                  const mark =
                    q.status === 'turned_in'
                      ? '✓'
                      : q.status === 'ready' || (q.status === 'active' && q.progress >= q.goal)
                        ? '?'
                        : q.status === 'active'
                          ? '•'
                          : '!';
                  const markCol =
                    q.status === 'turned_in'
                      ? 'text-[#9ca3af]'
                      : mark === '?'
                        ? 'text-[#4ade80]'
                        : mark === '!'
                          ? 'text-[#60a5fa]'
                          : 'text-[#fde68a]';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedQuestId(q.id)}
                      className={`w-full text-left px-2 py-1.5 rounded-sm border transition-colors flex items-center justify-between gap-1.5 ${
                        isSel
                          ? 'bg-[#362814] border-[#ebc262] text-[#fff2cc]'
                          : 'bg-[#120e0a] border-[#3d301c] text-[#d6c8aa] hover:border-[#8e6f38]'
                      }`}
                    >
                      <span className="truncate text-[11px] font-medium">
                        <span className={`font-bold mr-1 ${markCol}`}>{mark}</span>
                        {qLoc.title}
                      </span>
                      <span className="font-shaiya-num text-[10px] text-[#cbb88c] shrink-0">
                        {q.progress}/{q.goal}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Selected Mission Dossier */}
              {activeQuest && activeQuestLoc && (() => {
                const isDone = activeQuest.status === 'turned_in';
                const isReady =
                  activeQuest.status === 'ready' ||
                  (activeQuest.status === 'active' && activeQuest.progress >= activeQuest.goal);
                const statusBadge = isDone
                  ? { label: t('quest.completed'), cls: 'text-[#9ca3af] border-[#4b5563]' }
                  : isReady
                    ? { label: t('npc.questDoneBadge'), cls: 'text-[#4ade80] border-[#22c55e]/60' }
                    : activeQuest.status === 'active'
                      ? { label: t('quest.inProgress'), cls: 'text-[#fde68a] border-[#eab308]/60' }
                      : { label: `${t('quest.available')} (!)`, cls: 'text-[#60a5fa] border-[#3b82f6]/60' };
                const pct = Math.min(100, (activeQuest.progress / Math.max(1, activeQuest.goal)) * 100);
                return (
                  <div className="shaiya-subbox p-2.5 rounded-sm flex flex-col justify-between gap-2 border border-[#6e562b]">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2 border-b border-[#4b3d24] pb-1.5">
                        <div className="min-w-0">
                          <div className="font-bold text-[12.5px] text-[#fde68a] truncate">
                            {activeQuestLoc.title}
                          </div>
                          <div className="text-[10.5px] text-[#c2b291]">
                            {translateMapName(activeQuest.zone, lang)} · {activeQuest.giver}
                          </div>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded-sm border bg-black/50 text-[9.5px] font-semibold shrink-0 ${statusBadge.cls}`}>
                          {statusBadge.label}
                        </span>
                      </div>

                      <div className="text-[11px] text-[#e5dac2] leading-relaxed bg-[#14100b]/80 border border-[#3d301c] p-2 rounded-sm">
                        {activeQuestLoc.description}
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-[#cbb88c]">
                          <span>{L('Progreso', 'Progress', 'Progres')}</span>
                          <span className="font-shaiya-num text-white">
                            {activeQuest.progress}/{activeQuest.goal}
                          </span>
                        </div>
                        <div className="h-2.5 bg-black/70 border border-[#4b3d24] rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#2e6b9e] to-[#60a5fa]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1.5 border-t border-[#4b3d24]">
                      <div className="w-8 h-8 rounded-sm border border-[#7c6131] bg-[#16110b] flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src="/shaiya/ui/quest_itemslot.png"
                          alt={t('quest.reward')}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[9.5px] uppercase tracking-wider text-[#d8b760] font-semibold">
                          {t('quest.reward')}
                        </div>
                        <div className="text-[11px] font-semibold text-[#86efac] truncate">
                          {activeQuestLoc.rewardText}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </WindowFrame>
        );
      })()}

      {/* 6. GUILD & MAIL */}
      {windowStates.guild === 'open' && (
        <WindowFrame
          id="guild"
          title={t('win.guild')}
          iconSrc="/shaiya/ui/dock_guild.png"
          zIndex={getZ('guild')}
          defaultPos={{ x: 180, y: 150 }}
          widthClass="w-[310px]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2.5">
            {!guild.created ? (
              <div className="shaiya-subbox p-2.5 rounded-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#f3cf72] font-semibold">{t('guild.noGuildTitle')}</span>
                  <span className="font-shaiya-num text-[10.5px] text-[#ffd86b]">5,000 {t('common.gold')}</span>
                </div>
                <p className="text-[10.5px] text-[#cbb993]">
                  {t('guild.noGuildDesc')}
                </p>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    maxLength={20}
                    value={guildNameInput}
                    onChange={(e) => setGuildNameInput(e.target.value)}
                    placeholder={t('guild.namePlaceholder')}
                    className="flex-1 min-w-0 px-2 py-1 rounded-sm bg-[#120e09] border border-[#6e562b] text-[#f5ecd8] text-[11px] focus:outline-none focus:border-[#f0c766]"
                  />
                  <button
                    type="button"
                    disabled={guildNameInput.trim().length < 3 || player.gold < 5000}
                    onClick={() => {
                      onCreateGuild(guildNameInput.trim());
                      setGuildNameInput('');
                    }}
                    className="shaiya-btn px-3 py-1 rounded-sm text-[11px] font-semibold shrink-0 disabled:opacity-40"
                  >
                    {L('Crear', 'Create', 'Creează')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="shaiya-subbox p-2.5 rounded-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[#f3cf72] font-semibold">{t('win.guild')}: {guild.name}</div>
                    <div className="text-[10.5px] text-[#cbb993]">
                      {t('guild.rankLabel')}: {translateGuildRank(guild.rank, lang)} · {t('common.online')}:{' '}
                      {guild.members.filter((m) => m.online).length}/{guild.members.length}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onLeaveGuild}
                    className="px-2 py-1 rounded-sm bg-[#5a1f1b] border border-[#a9443b] text-[#fecaca] text-[10px] hover:border-[#f87171]"
                  >
                    {t('guild.disbandBtn')}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-[#d8b760]">{t('guild.noticeLabel')}</div>
                  <div className="flex gap-1">
                    <input
                      type="text"
                      maxLength={60}
                      value={guildNoticeDraft}
                      onChange={(e) => setGuildNoticeDraft(e.target.value)}
                      className="flex-1 min-w-0 px-2 py-0.5 rounded-sm bg-[#120e09] border border-[#5e4a25] text-[#ede2c8] text-[10.5px]"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateGuildNotice(guildNoticeDraft)}
                      className="shaiya-btn px-2 py-0.5 rounded-sm text-[10px]"
                    >
                      {t('common.save')}
                    </button>
                  </div>
                </div>

                <div className="space-y-1 max-h-28 overflow-y-auto shaiya-scroll">
                  {guild.members.map((m) => (
                    <div
                      key={m.name}
                      className="flex items-center justify-between text-[10.5px] px-1.5 py-0.5 bg-black/35 rounded-sm"
                    >
                      <span className={m.online ? 'text-[#e9f5db]' : 'text-[#7c7466]'}>
                        {m.online ? '● ' : '○ '}
                        {m.name} <span className="text-[#c8b282]">({translateClassName(m.className, lang)})</span>
                      </span>
                      <span className="text-[10px] text-[#a6987a]">
                        {t('common.levelShort')}{m.level} · {translateGuildRank(m.role, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="shaiya-subbox p-2 rounded-sm space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="text-[#e6c675] font-semibold text-[11px]">{t('im.title')}</div>
                <button
                  type="button"
                  onClick={() => {
                    onRefreshItemMail?.();
                    onOpenWindow('itemmail');
                  }}
                  className="shaiya-btn px-2 py-0.5 rounded-sm text-[10px] font-semibold"
                >
                  {t('win.itemmail')} ({itemMailEntries.length})
                </button>
              </div>
              <div className="text-[11px] text-[#d9d0bb]">
                {itemMailEntries.length > 0
                  ? L(
                      `Tienes ${itemMailEntries.length} objeto(s) enviados por el servidor listos para reclamar.`,
                      `You have ${itemMailEntries.length} server gift item(s) ready to claim.`,
                      `Ai ${itemMailEntries.length} obiect(e) de la server gata de revendicat.`
                    )
                  : `• ${t('im.empty')}`}
              </div>
            </div>
          </div>
        </WindowFrame>
      )}

      {/* 7. BLACKSMITH / HERRERO (GAMEUSA FORGE PANELS: REPARAR · ENLAZAR · EXTRAER · ENCANTAR · VENDER · RECREAR) */}
      {windowStates.blacksmith === 'open' && (() => {
        const gearList = inventory.filter((i) => isEquipmentKind(i.kind));
        const lapisList = inventory.filter((i) => i.kind === 'lapis' || i.itemType === 30);
        const lapisiaList = inventory.filter(
          (i) =>
            (i.kind === 'lapisia' || i.itemType === 95) &&
            !/lapis\s*lv/i.test(i.name) &&
            !(i.itemType === 95 && [15, 16, 17, 64].includes(i.itemTypeId ?? 0))
        );
        const isEnchantCharmItem = (i: InventoryItem) =>
          (i.itemType === 100 && [32, 33, 34, 82, 139, 154, 155, 156, 247, 248].includes(i.itemTypeId ?? 0)) ||
          (i.itemType === 101 && [132].includes(i.itemTypeId ?? 0)) ||
          (i.itemType === 95 && [15, 16, 17, 64].includes(i.itemTypeId ?? 0)) ||
          i.effect === 57 ||
          i.effect === 103 ||
          /amuleto de suerte|remedio buena suerte|suministro|encanto|charm|crowley|operador/i.test(i.name);
        const enchantCharmList = inventory.filter((i) => isEnchantCharmItem(i));
        const isExtractHammerItem = (i: InventoryItem) =>
          i.effect === 58 ||
          (i.itemType === 44 && i.itemTypeId === 237) ||
          (i.itemType === 100 && (i.itemTypeId === 140 || i.itemTypeId === 141)) ||
          /extrac/i.test(i.name);
        const isLinkHammerItem = (i: InventoryItem) =>
          !isExtractHammerItem(i) &&
          (i.kind === 'hammer' ||
            ((i.itemType === 44 || i.itemType === 100) &&
              (i.effect === 36 ||
                i.effect === 69 ||
                [49, 82, 192, 193, 194, 195, 196, 197, 198, 199, 234, 238, 251].includes(i.itemTypeId ?? 0))) ||
            /martillo enlaz|linking hammer/i.test(i.name));
        const linkHammers = inventory.filter((i) => isLinkHammerItem(i));
        const extractHammers = inventory.filter((i) => isExtractHammerItem(i));
        const isRecreateRuneItem = (i: InventoryItem) =>
          (i.itemType === 100 && [171, 202, 241].includes(i.itemTypeId ?? 0)) ||
          (i.itemType === 101 && (i.itemTypeId ?? 0) >= 1 && (i.itemTypeId ?? 0) <= 6) ||
          ((i.kind === 'rune' || (i.effect ?? 0) >= 62 && (i.effect ?? 0) <= 68) && /recrea/i.test(i.name));
        const isPerfectRecreateRuneItem = (i: InventoryItem) =>
          (i.itemType === 100 && i.itemTypeId === 202) || /recrea.*perfect|perfect.*recrea/i.test(i.name);
        const recreateRunes = inventory.filter((i) => isRecreateRuneItem(i));
        const standardRecreateRunes = recreateRunes.filter((i) => !isPerfectRecreateRuneItem(i));
        const totalStandardRecreateCount = standardRecreateRunes.reduce((sum, r) => sum + r.qty, 0);
        const perfectRecreateCount = recreateRunes
          .filter((i) => isPerfectRecreateRuneItem(i))
          .reduce((sum, r) => sum + r.qty, 0);

        // NO auto-fallbacks (?? list[0]) so every slot can be explicitly added and removed like PC Shaiya
        const activeGear = gearList.find((g) => g.id === selectedSmithGearId) ?? null;
        const activeLapis = lapisList.find((l) => l.id === selectedSmithLapisId) ?? null;
        const activeLinkHammer = linkHammers.find((h) => h.id === selectedSmithLinkHammerId) ?? null;
        const activeExtractHammer = extractHammers.find((h) => h.id === selectedSmithExtractHammerId) ?? null;
        const activeLapisia = lapisiaList.find((l) => l.id === selectedSmithLapisiaId) ?? null;
        const activeEnchantCharm = enchantCharmList.find((c) => c.id === selectedSmithEnchantCharmId) ?? null;
        const activeRecreateRune = recreateRunes.find((r) => r.id === selectedSmithRecreateRuneId) ?? null;

        const activeGearLvl = activeGear?.enchantLevel ?? 0;
        const activeEnchantMaxed = activeGearLvl >= 20;
        const activeEnchantCost = 1500 + activeGearLvl * 900;
        const activeIsPerfectLapisia = Boolean(
          activeLapisia &&
            (/perfect/i.test(activeLapisia.name) ||
              (activeLapisia.itemType === 95 && (activeLapisia.itemTypeId ?? 0) >= 22 && (activeLapisia.itemTypeId ?? 0) <= 61))
        );
        const activeBaseEnchantChance = Math.max(35, 95 - activeGearLvl * 3);
        const activeEnchantChance = Math.min(
          100,
          activeBaseEnchantChance + (activeIsPerfectLapisia ? 20 : 0) + (activeEnchantCharm ? 15 : 0)
        );
        const activeSellableInv = inventory.filter((i) => !i.equipped);
        const activeSellItem = activeSellableInv.find((i) => i.id === selectedSmithSellItemId) ?? null;
        const getUnitSellPrice = (item: InventoryItem) =>
          item.sellPrice ??
          (item.kind === 'weapon'
            ? 950
            : item.kind === 'armor'
              ? 800
              : item.kind === 'shield' || item.kind === 'helmet'
                ? 650
                : item.kind === 'ring' || item.kind === 'necklace' || item.kind === 'bracelet' || item.kind === 'cloak'
                  ? 720
                  : 120);

        const isOnlineSession = networkMode === 'online';
        const isGmAccount = shaiyaClient.getPrivilege() >= 1;
        const PERFECT_CRAFT_GOLD = 25000;

        return (
          <WindowFrame
            id="blacksmith"
            title={`${t('win.blacksmith')} — ${t('bs.tab.reparar')} · Lapis · ${t('bs.tab.encantar')}`}
            iconSrc="/shaiya/ui/dock_blacksmith.png"
            iconDual={false}
            zIndex={getZ('blacksmith')}
            defaultPos={{ x: 135, y: 74 }}
            widthClass="w-[min(670px,96vw)]"
            onFocus={onFocus}
            onMinimize={onMinimize}
            onClose={onClose}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 shaiya-subbox px-2.5 py-1.5 text-[11px]">
                <div className="flex items-center gap-2">
                  <img
                    src="/shaiya/ui/npc_face_2.png"
                    alt={t('win.blacksmith')}
                    className="w-7 h-7 rounded-full border border-[#c8a254] object-cover shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-[#fde68a] leading-tight">
                      {L('Forja del Herrero · Teos', 'Blacksmith Forge · Teos', 'Forja Fierarului · Teos')}
                    </div>
                    <div className="text-[9.5px] text-[#cbb88c]">
                      {L('Enlazar · Extraer · Encantar · Vender · Recrear', 'Link · Extract · Enchant · Sell · Recreate', 'Lapis · Extragere · Încântare · Vânzare · Recreare')}
                    </div>
                  </div>
                </div>
                <span className="font-shaiya-num text-[#ffd86b] font-bold">
                  {player.gold.toLocaleString()} {t('common.gold')}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
                {(
                  [
                    { id: 'repair', label: t('bs.tab.reparar') },
                    { id: 'link', label: t('bs.tab.enlazar') },
                    { id: 'extract', label: t('bs.tab.extraer') },
                    { id: 'enchant', label: t('bs.tab.encantar') },
                    { id: 'sell', label: t('bs.tab.vender') },
                    { id: 'recreate', label: t('bs.tab.recrear') },
                  ] as const
                ).map((bt) => (
                  <button
                    key={bt.id}
                    type="button"
                    onClick={() => setSmithTab(bt.id)}
                    className={`py-1.5 rounded-sm border text-[10.5px] font-semibold transition-colors ${
                      smithTab === bt.id
                        ? 'bg-[#3e2f16] border-[#ebc262] text-[#fff2cc]'
                        : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c] hover:text-white'
                    }`}
                  >
                    {bt.label}
                  </button>
                ))}
              </div>

              {/* ── REPARAR ── */}
              {smithTab === 'repair' && (
                <div className="grid grid-cols-1 sm:grid-cols-[215px_1fr] gap-2.5 items-start">
                  <div className="w-[215px] max-w-full mx-auto space-y-1.5">
                    <div className="relative w-full aspect-[251/370] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                      <img
                        src="/shaiya/ui/repair_panel.png"
                        alt={t('bs.tab.reparar')}
                        className="w-full h-full object-fill block pointer-events-none"
                        draggable={false}
                      />
                      <div className="absolute inset-x-3 bottom-3 space-y-1.5 bg-black/75 border border-[#6e562b] p-2 rounded-sm">
                        <div className="text-[10px] text-[#ded2b6] text-center">
                          {gearList.length} {L('piezas equipables', 'gear pieces', 'piese echipament')}
                        </div>
                        <ShaiyaBlueBtn
                          type="button"
                          onClick={() => onRepairItem?.('all')}
                          className="w-full py-1.5 rounded-sm text-[11px]"
                        >
                          {L('Reparar Todo', 'Repair All', 'Repară Tot')}
                        </ShaiyaBlueBtn>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1 max-h-[290px] overflow-y-auto shaiya-scroll pr-0.5">
                    {gearList.map((item) => {
                      const q = item.quality ?? 500;
                      const maxQ = item.maxDurability ?? 500;
                      return (
                        <div key={item.id} className="shaiya-subbox p-2 rounded-sm flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-8 h-8 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0">
                              <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-[#f5ecd8] truncate">
                                {translateItemName(item.name, lang)}
                                {item.enchantLevel ? ` [+${item.enchantLevel}]` : ''}
                              </div>
                              <div className="text-[10px] font-shaiya-num text-[#86efac]">
                                {L('Durabilidad', 'Durability', 'Durabilitate')}: {q}/{maxQ}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRepairItem?.(item.id)}
                            className="shaiya-btn px-2.5 py-1 rounded-sm text-[10.5px] font-semibold shrink-0"
                          >
                            {t('bs.repairOneBtn')}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ── ENLAZAR / EXTRAER (AUTHENTIC PC rapis_link.png) ── */}
              {(smithTab === 'link' || smithTab === 'extract') && (() => {
                const activeHammer = smithTab === 'link' ? activeLinkHammer : activeExtractHammer;
                const clearActiveHammer = () =>
                  smithTab === 'link' ? setSelectedSmithLinkHammerId('') : setSelectedSmithExtractHammerId('');
                const socketedCount = activeGear ? (activeGear.gems ?? []).filter((g) => g > 0).length : 0;
                const selectedSocketGem = activeGear ? (activeGear.gems?.[selectedSmithSocketIdx] ?? 0) : 0;
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-[232px_1fr] gap-2.5 items-start">
                    {/* LEFT: GAMEUSA rapis_link.png */}
                    <div className="w-[232px] max-w-full mx-auto select-none">
                      <div className="relative w-full aspect-[254/481] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                        <img
                          src="/shaiya/ui/rapis_link.png"
                          alt={smithTab === 'link' ? 'Enlazar Lapis' : 'Extraer Lapis'}
                          className="w-full h-full object-fill block pointer-events-none"
                          draggable={false}
                        />

                        {/* Mode Badge */}
                        <div className="absolute top-1.5 inset-x-0 flex justify-center pointer-events-none">
                          <span className="px-2 py-0.5 rounded-sm bg-black/70 border border-[#7c6334]/70 text-[9px] font-bold tracking-wide text-[#fde68a] uppercase">
                            {smithTab === 'link'
                              ? L('Enlazar Lapis', 'Link Lapis', 'Montare Lapis')
                              : L('Extraer Lapis', 'Extract Lapis', 'Extragere Lapis')}
                          </span>
                        </div>

                        {/* Top Ornate Item Socket — click to remove */}
                        <button
                          type="button"
                          onClick={() => activeGear && setSelectedSmithGearId('')}
                          style={{ left: '47.8%', top: '14.4%', width: '17%', height: '9%', transform: 'translate(-50%, -50%)' }}
                          className={`group absolute rounded-[2px] flex items-center justify-center bg-[#120e09]/80 transition-all ${
                            activeGear ? 'ring-1 ring-[#ebc262] hover:ring-[#f87171] cursor-pointer' : 'ring-1 ring-[#6e562b]/60 cursor-default'
                          }`}
                          title={
                            activeGear
                              ? `${translateItemName(activeGear.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                              : L('Coloca un equipo desde la lista', 'Place gear from the list', 'Pune echipamentul din listă')
                          }
                        >
                          {activeGear ? (
                            <>
                              <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                                <ItemSpriteIcon sheet={activeGear.spriteSheet} cell={activeGear.spriteCell} accent={activeGear.accent} />
                              </div>
                              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                                ×
                              </span>
                            </>
                          ) : (
                            <span className="text-[7.5px] text-[#857454] text-center leading-tight">+</span>
                          )}
                        </button>

                        {/* 6 Lapis Sockets — clicking SELECTS socket (never fires blindly!) */}
                        <div
                          className="absolute grid grid-cols-6 gap-[3px]"
                          style={{ left: '1.5%', top: '35.3%', width: '92.5%', height: '7.9%' }}
                        >
                          {Array.from({ length: 6 }, (_, s) => {
                            const gVal = activeGear?.gems?.[s] ?? 0;
                            const isTarget = selectedSmithSocketIdx === s;
                            const meta = gVal > 0 ? resolveShaiyaItemMeta(30, gVal) : null;
                            const previewLapis = smithTab === 'link' && isTarget && activeLapis ? activeLapis : null;
                            return (
                              <button
                                key={`rapis-sock-${s}`}
                                type="button"
                                onClick={() => setSelectedSmithSocketIdx(s)}
                                title={
                                  meta
                                    ? `${L('Ranura', 'Socket', 'Slot')} #${s + 1}: ${meta.name || `Lapis #${gVal}`}`
                                    : `${L('Ranura', 'Socket', 'Slot')} #${s + 1}: ${L('Vacía', 'Empty', 'Liber')}`
                                }
                                className={`relative w-full h-full rounded-[2px] flex items-center justify-center transition-all ${
                                  isTarget
                                    ? 'bg-[#253c5d] ring-2 ring-[#fde047] shadow-[0_0_8px_rgba(253,224,71,0.85)] z-10'
                                    : gVal > 0
                                      ? 'bg-[#17365e]/90 ring-1 ring-[#60a5fa] hover:ring-[#fde047]'
                                      : 'bg-[#120e09]/45 hover:ring-1 hover:ring-[#fde68a]/60'
                                }`}
                              >
                                {previewLapis ? (
                                  <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden opacity-95 ring-1 ring-dashed ring-[#38bdf8] rounded-[2px]">
                                    <ItemSpriteIcon sheet={previewLapis.spriteSheet} cell={previewLapis.spriteCell} accent={previewLapis.accent} />
                                  </div>
                                ) : meta ? (
                                  <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                                    <ItemSpriteIcon sheet={meta.sheet} cell={meta.cell} accent="#38bdf8" />
                                  </div>
                                ) : (
                                  <span className={`text-[8.5px] font-bold font-shaiya-num ${isTarget ? 'text-[#fde047]' : 'text-[#9ca3af]/60'}`}>
                                    {s + 1}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Staged Lapis indicator in Link mode */}
                        {smithTab === 'link' && (
                          <div className="absolute inset-x-3 top-[49.5%] flex items-center justify-center">
                            {activeLapis ? (
                              <button
                                type="button"
                                onClick={() => setSelectedSmithLapisId('')}
                                className="flex items-center gap-1.5 bg-black/80 border border-[#38bdf8]/70 hover:border-[#f87171] rounded-sm px-2 py-0.5 text-[9.5px] text-[#e0f2fe] max-w-full"
                                title={L('Clic para quitar el lapis seleccionado', 'Click to remove selected lapis', 'Click pt eliminare')}
                              >
                                <div className="w-4 h-4 shrink-0 overflow-hidden">
                                  <ItemSpriteIcon sheet={activeLapis.spriteSheet} cell={activeLapis.spriteCell} accent={activeLapis.accent} />
                                </div>
                                <span className="truncate">{translateItemName(activeLapis.name, lang)}</span>
                                <span className="text-[#f87171] font-bold shrink-0">×</span>
                              </button>
                            ) : (
                              <span className="bg-black/70 border border-[#4b3c23] rounded-sm px-2 py-0.5 text-[9px] text-[#a89975]">
                                {L('Elige un Lapis del inventario', 'Pick a Lapis from inventory', 'Alege un Lapis din inventar')}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Linking / Extraction Hammer Socket — click to remove */}
                        <button
                          type="button"
                          onClick={() => activeHammer && clearActiveHammer()}
                          style={{ left: '47.8%', top: '62.5%', width: '14%', height: '7.5%', transform: 'translate(-50%, -50%)' }}
                          className={`group absolute rounded-[2px] flex items-center justify-center bg-[#120e09]/80 transition-all ${
                            activeHammer ? 'ring-1 ring-[#facc15] hover:ring-[#f87171] cursor-pointer' : 'ring-1 ring-[#8e6f38]/60 cursor-default'
                          }`}
                          title={
                            activeHammer
                              ? `${translateItemName(activeHammer.name, lang)} — ${L('Clic para quitar martillo', 'Click to remove hammer', 'Click pt eliminare ciocan')}`
                              : L('Martillo GM opcional', 'Optional GM Hammer', 'Ciocan GM opțional')
                          }
                        >
                          {activeHammer ? (
                            <>
                              <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                                <ItemSpriteIcon
                                  sheet={activeHammer.spriteSheet}
                                  cell={activeHammer.spriteCell}
                                  accent={activeHammer.accent}
                                />
                              </div>
                              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                                ×
                              </span>
                            </>
                          ) : null}
                        </button>

                        {/* Hammer status caption */}
                        <div className="absolute inset-x-3 top-[71.5%] text-center pointer-events-none">
                          <span className="text-[8.5px] px-1.5 py-0.5 rounded-sm bg-black/70 text-[#d6c8aa] border border-[#4b3c23]/70">
                            {activeHammer
                              ? `${translateItemName(activeHammer.name, lang).slice(0, 22)}`
                              : smithTab === 'link'
                                ? L('Sin martillo (opcional)', 'No hammer (optional)', 'Fără ciocan (opțional)')
                                : L('Sin extractor (opcional)', 'No extractor (optional)', 'Fără extractor (opțional)')}
                          </span>
                        </div>

                        {/* Bottom Action CTA */}
                        <div className="absolute inset-x-3 bottom-2.5 space-y-1">
                          {smithTab === 'link' ? (
                            <ShaiyaBlueBtn
                              type="button"
                              disabled={!activeGear || !activeLapis || !onLinkLapis}
                              onClick={() =>
                                activeGear &&
                                activeLapis &&
                                onLinkLapis?.(activeLapis.id, activeGear.id, activeLinkHammer?.id, selectedSmithSocketIdx)
                              }
                              className="w-full py-1.5 rounded-sm text-[11px]"
                            >
                              {!activeGear
                                ? L('Coloca un equipo', 'Place gear', 'Pune echipament')
                                : !activeLapis
                                  ? L('Coloca un Lapis', 'Place a Lapis', 'Pune un Lapis')
                                  : selectedSocketGem > 0
                                    ? L(`Reemplazar #${selectedSmithSocketIdx + 1}`, `Replace #${selectedSmithSocketIdx + 1}`, `Înlocuiește #${selectedSmithSocketIdx + 1}`)
                                    : L(`Enlazar en #${selectedSmithSocketIdx + 1}`, `Link in #${selectedSmithSocketIdx + 1}`, `Montează în #${selectedSmithSocketIdx + 1}`)}
                            </ShaiyaBlueBtn>
                          ) : (
                            <div className="space-y-1">
                              <ShaiyaBlueBtn
                                type="button"
                                disabled={!activeGear || selectedSocketGem <= 0 || !onExtractLapis}
                                onClick={() =>
                                  activeGear &&
                                  selectedSocketGem > 0 &&
                                  onExtractLapis?.(activeGear.id, selectedSmithSocketIdx, activeExtractHammer?.id)
                                }
                                className="w-full py-1 rounded-sm text-[10.5px]"
                              >
                                {L(`Extraer #${selectedSmithSocketIdx + 1}`, `Extract #${selectedSmithSocketIdx + 1}`, `Extrage #${selectedSmithSocketIdx + 1}`)}
                              </ShaiyaBlueBtn>
                              <button
                                type="button"
                                disabled={!activeGear || socketedCount === 0 || !onExtractLapis}
                                onClick={() => activeGear && onExtractLapis?.(activeGear.id, 'all', activeExtractHammer?.id)}
                                className="shaiya-btn w-full py-1 rounded-sm text-[10px] font-semibold disabled:opacity-35"
                              >
                                {L(`Extraer Todos (${socketedCount})`, `Extract All (${socketedCount})`, `Extrage Toate (${socketedCount})`)}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* RIGHT: INVENTORY PICKERS */}
                    <div className="space-y-2 min-w-0">
                      {/* 1. Gear Picker */}
                      <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#d8b760] font-semibold">
                            {t('bs.selectGearLabel')} ({gearList.length})
                          </span>
                          {activeGear && (
                            <button
                              type="button"
                              onClick={() => setSelectedSmithGearId('')}
                              className="text-[9.5px] text-[#f87171] hover:underline"
                            >
                              {L('Quitar equipo', 'Remove gear', 'Scoate echipament')}
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 gap-1 max-h-[110px] overflow-y-auto shaiya-scroll pr-0.5">
                          {gearList.map((g) => {
                            const selected = activeGear?.id === g.id;
                            return (
                              <button
                                key={`smith-g-${g.id}`}
                                type="button"
                                onClick={() => {
                                  if (selected) {
                                    setSelectedSmithGearId('');
                                    return;
                                  }
                                  setSelectedSmithGearId(g.id);
                                  const firstIdx =
                                    smithTab === 'extract'
                                      ? g.gems?.findIndex((v) => v > 0)
                                      : g.gems?.findIndex((v) => v <= 0);
                                  setSelectedSmithSocketIdx(firstIdx !== undefined && firstIdx >= 0 ? firstIdx : 0);
                                }}
                                className={`flex items-center justify-between gap-2 p-1.5 rounded-sm border text-left ${
                                  selected
                                    ? 'bg-[#2f2310] border-[#ebc262] text-[#fff2cc]'
                                    : 'bg-[#120e0a] border-[#3d301c] text-[#d6c8aa] hover:border-[#8e6f38]'
                                }`}
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <div className="w-6 h-6 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden">
                                    <ItemSpriteIcon sheet={g.spriteSheet} cell={g.spriteCell} accent={g.accent} />
                                  </div>
                                  <span className="text-[10.5px] font-medium truncate">
                                    {translateItemName(g.name, lang)}
                                    {g.enchantLevel ? ` [+${g.enchantLevel}]` : ''}
                                  </span>
                                </div>
                                <span className="text-[9px] font-shaiya-num text-[#93c5fd] shrink-0">
                                  {(g.gems ?? []).filter((x) => x > 0).length}/6
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {smithTab === 'link' ? (
                        <div className="shaiya-subbox p-2 rounded-sm space-y-2">
                          {/* 2. Lapis Picker (from inventory) */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-[#d8b760] font-semibold">
                                {t('bs.selectLapisLabel')} ({lapisList.length})
                              </span>
                              {activeLapis && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedSmithLapisId('')}
                                  className="text-[9.5px] text-[#f87171] hover:underline"
                                >
                                  {L('Quitar lapis', 'Remove lapis', 'Scoate lapis')}
                                </button>
                              )}
                            </div>
                            <div className="max-h-[125px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                              {lapisList.length === 0 ? (
                                <div className="text-[10px] text-[#b4a482] py-2 text-center">{t('bs.noLapis')}</div>
                              ) : (
                                lapisList.map((l) => {
                                  const sel = activeLapis?.id === l.id;
                                  return (
                                    <button
                                      key={`smith-lapis-${l.id}`}
                                      type="button"
                                      onClick={() => setSelectedSmithLapisId(sel ? '' : l.id)}
                                      className={`w-full p-1.5 rounded-sm border flex items-center justify-between gap-2 text-left transition-colors ${
                                        sel ? 'bg-[#17304d] border-[#38bdf8] text-[#e0f2fe]' : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                      }`}
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <div className="w-6 h-6 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                          <ItemSpriteIcon sheet={l.spriteSheet} cell={l.spriteCell} accent={l.accent} />
                                        </div>
                                        <span className="text-[10.5px] font-medium truncate">{translateItemName(l.name, lang)}</span>
                                      </div>
                                      <span className="text-[9.5px] font-shaiya-num text-[#93c5fd] shrink-0">
                                        x{l.qty} {sel ? '✓' : ''}
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </div>

                          {/* 3. GM Linking Hammer Picker (put & remove cleanly) */}
                          <div className="space-y-1 pt-1 border-t border-[#3e311d]">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-[#d8b760] font-semibold">
                                {L('Martillo Enlazador / GM:', 'Linking / GM Hammer:', 'Ciocan Montare / GM:')}
                              </span>
                              {activeLinkHammer && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedSmithLinkHammerId('')}
                                  className="text-[9.5px] text-[#f87171] hover:underline"
                                >
                                  {L('Quitar martillo', 'Remove hammer', 'Scoate ciocan')}
                                </button>
                              )}
                            </div>
                            <div className="max-h-[90px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                              {linkHammers.length === 0 ? (
                                <div className="text-[9.5px] text-[#a89975] px-1">
                                  {L('No tienes martillos enlazadores en el inventario.', 'No linking hammers in inventory.', 'Nu ai ciocane în inventar.')}
                                </div>
                              ) : (
                                linkHammers.map((h) => {
                                  const sel = activeLinkHammer?.id === h.id;
                                  return (
                                    <button
                                      key={`smith-hammer-${h.id}`}
                                      type="button"
                                      onClick={() => setSelectedSmithLinkHammerId(sel ? '' : h.id)}
                                      className={`w-full p-1.5 rounded-sm border flex items-center justify-between gap-2 text-left ${
                                        sel ? 'bg-[#2a2112] border-[#facc15] text-[#fef9c3]' : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                      }`}
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <div className="w-5 h-5 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                          <ItemSpriteIcon sheet={h.spriteSheet} cell={h.spriteCell} accent={h.accent} />
                                        </div>
                                        <span className="text-[10px] font-medium truncate">{translateItemName(h.name, lang)}</span>
                                      </div>
                                      <span className="text-[9px] font-shaiya-num text-[#ffd86b] shrink-0">
                                        x{h.qty} {sel ? '✓' : ''}
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="shaiya-subbox p-2 rounded-sm space-y-2">
                          {/* GM Extraction Hammer Picker (put & remove cleanly) */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-[#d8b760] font-semibold">
                                {L('Martillo Extractor / GM:', 'Extraction / GM Hammer:', 'Ciocan Extragere / GM:')}
                              </span>
                              {activeExtractHammer && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedSmithExtractHammerId('')}
                                  className="text-[9.5px] text-[#f87171] hover:underline"
                                >
                                  {L('Quitar martillo', 'Remove hammer', 'Scoate ciocan')}
                                </button>
                              )}
                            </div>
                            <div className="max-h-[90px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                              {extractHammers.length === 0 ? (
                                <div className="text-[9.5px] text-[#a89975] px-1">
                                  {L('No tienes martillos extractores en el inventario.', 'No extraction hammers in inventory.', 'Nu ai ciocane extractoare.')}
                                </div>
                              ) : (
                                extractHammers.map((h) => {
                                  const sel = activeExtractHammer?.id === h.id;
                                  return (
                                    <button
                                      key={`smith-ext-hammer-${h.id}`}
                                      type="button"
                                      onClick={() => setSelectedSmithExtractHammerId(sel ? '' : h.id)}
                                      className={`w-full p-1.5 rounded-sm border flex items-center justify-between gap-2 text-left ${
                                        sel ? 'bg-[#2a2112] border-[#facc15] text-[#fef9c3]' : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                      }`}
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <div className="w-5 h-5 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                          <ItemSpriteIcon sheet={h.spriteSheet} cell={h.spriteCell} accent={h.accent} />
                                        </div>
                                        <span className="text-[10px] font-medium truncate">{translateItemName(h.name, lang)}</span>
                                      </div>
                                      <span className="text-[9px] font-shaiya-num text-[#38bdf8] shrink-0">
                                        x{h.qty} {sel ? '✓' : ''}
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </div>

                          {/* Socket list */}
                          {activeGear && (
                            <div className="grid grid-cols-2 gap-1 pt-1 border-t border-[#3e311d]">
                              {(activeGear.gems ?? [0, 0, 0, 0, 0, 0]).map((gVal, idx) => {
                                const meta = gVal > 0 ? resolveShaiyaItemMeta(30, gVal) : null;
                                const isSel = selectedSmithSocketIdx === idx;
                                return (
                                  <button
                                    key={`ext-${idx}`}
                                    type="button"
                                    onClick={() => setSelectedSmithSocketIdx(idx)}
                                    className={`py-1 px-1.5 rounded-sm border text-[10px] flex items-center justify-between gap-1 text-left ${
                                      isSel
                                        ? 'bg-[#2b446b] border-[#fde047] text-white'
                                        : gVal > 0
                                          ? 'bg-[#120e09] border-[#3b82f6]/70 text-[#bfdbfe]'
                                          : 'bg-[#100d08] border-[#3d301c] text-[#6b7280]'
                                    }`}
                                  >
                                    <span className="font-bold text-[#fde047]">#{idx + 1}</span>
                                    {meta ? (
                                      <div className="flex items-center gap-1 min-w-0 flex-1 truncate">
                                        <div className="w-4 h-4 overflow-hidden shrink-0 flex items-center justify-center">
                                          <ItemSpriteIcon sheet={meta.sheet} cell={meta.cell} accent="#38bdf8" />
                                        </div>
                                        <span className="truncate text-[9.5px]">{meta.name}</span>
                                      </div>
                                    ) : (
                                      <span className="flex-1 text-[9.5px]">{L('Vacía', 'Empty', 'Gol')}</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* ── ENCANTAR (AUTHENTIC PC enchant_panel.png: LAPISIA + ENCANTO + ITEM) ── */}
              {smithTab === 'enchant' && (
                <div className="grid grid-cols-1 sm:grid-cols-[232px_1fr] gap-2.5 items-start">
                  {/* LEFT: GAMEUSA enchant_panel.png */}
                  <div className="w-[232px] max-w-full mx-auto select-none">
                    <div className="relative w-full aspect-[249/505] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                      <img
                        src="/shaiya/ui/enchant_panel.png"
                        alt="Enchant"
                        className="w-full h-full object-fill block pointer-events-none"
                        draggable={false}
                      />

                      {/* Lapisia Slot (top-left) — click to remove */}
                      <button
                        type="button"
                        onClick={() => activeLapisia && setSelectedSmithLapisiaId('')}
                        style={{ left: '25.0%', top: '25.0%', width: '15.5%', height: '7.8%', transform: 'translate(-50%, -50%)' }}
                        className={`group absolute rounded-[2px] flex items-center justify-center bg-[#120e09]/80 transition-all ${
                          activeLapisia ? 'ring-1 ring-[#60a5fa] hover:ring-[#f87171] cursor-pointer' : 'ring-1 ring-[#60a5fa]/40 cursor-default'
                        }`}
                        title={
                          activeLapisia
                            ? `${translateItemName(activeLapisia.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                            : L('Coloca una Lapisia del inventario', 'Place a Lapisia from inventory', 'Pune o Lapisia din inventar')
                        }
                      >
                        {activeLapisia ? (
                          <>
                            <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                              <ItemSpriteIcon sheet={activeLapisia.spriteSheet} cell={activeLapisia.spriteCell} accent={activeLapisia.accent} />
                            </div>
                            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                              ×
                            </span>
                          </>
                        ) : (
                          <span className="text-[9px] text-[#60a5fa]/60">+</span>
                        )}
                      </button>

                      {/* Enchant / Charm Slot (top-right) — click to remove */}
                      <button
                        type="button"
                        onClick={() => activeEnchantCharm && setSelectedSmithEnchantCharmId('')}
                        style={{ left: '72.5%', top: '25.0%', width: '15.5%', height: '7.8%', transform: 'translate(-50%, -50%)' }}
                        className={`group absolute rounded-[2px] flex items-center justify-center bg-[#120e09]/80 transition-all ${
                          activeEnchantCharm ? 'ring-1 ring-[#f59e0b] hover:ring-[#f87171] cursor-pointer' : 'ring-1 ring-[#d8b057]/40 cursor-default'
                        }`}
                        title={
                          activeEnchantCharm
                            ? `${translateItemName(activeEnchantCharm.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                            : L('Coloca un Encanto / Amuleto (opcional o del inventario)', 'Place an Enchant / Charm from inventory', 'Pune un Farmec / Amuletă din inventar')
                        }
                      >
                        {activeEnchantCharm ? (
                          <>
                            <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                              <ItemSpriteIcon sheet={activeEnchantCharm.spriteSheet} cell={activeEnchantCharm.spriteCell} accent={activeEnchantCharm.accent} />
                            </div>
                            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                              ×
                            </span>
                          </>
                        ) : (
                          <span className="text-[9px] text-[#d8b057]/60">+</span>
                        )}
                      </button>

                      {/* Target Item Slot (center) — click to remove */}
                      <button
                        type="button"
                        onClick={() => activeGear && setSelectedSmithGearId('')}
                        style={{ left: '48.5%', top: '56.8%', width: '16%', height: '8%', transform: 'translate(-50%, -50%)' }}
                        className={`group absolute rounded-[2px] flex items-center justify-center bg-[#120e09]/85 transition-all ${
                          activeGear ? 'ring-1 ring-[#ebc262] hover:ring-[#f87171] cursor-pointer' : 'ring-1 ring-[#ebc262]/40 cursor-default'
                        }`}
                        title={
                          activeGear
                            ? `${translateItemName(activeGear.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                            : L('Coloca el equipo a encantar', 'Place gear to enchant', 'Pune echipamentul')
                        }
                      >
                        {activeGear ? (
                          <>
                            <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                              <ItemSpriteIcon sheet={activeGear.spriteSheet} cell={activeGear.spriteCell} accent={activeGear.accent} />
                            </div>
                            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                              ×
                            </span>
                          </>
                        ) : (
                          <span className="text-[9px] text-[#ebc262]/60">+</span>
                        )}
                      </button>

                      {/* 3 Bottom Readout Bars */}
                      <div
                        className="absolute flex items-center justify-center text-[9.5px] font-shaiya-num text-[#fde68a] font-semibold truncate px-1"
                        style={{ left: '6%', top: '76.8%', width: '88%', height: '3.2%' }}
                      >
                        {activeGear
                          ? activeEnchantMaxed
                            ? 'MAX [+20]'
                            : `${translateItemName(activeGear.name, lang).slice(0, 14)} +${activeGearLvl} → +${activeGearLvl + 1}`
                          : L('Sin equipo', 'No gear', 'Fără echipament')}
                      </div>
                      <div
                        className="absolute flex items-center justify-center text-[9.5px] font-shaiya-num text-[#86efac]"
                        style={{ left: '6%', top: '81.1%', width: '88%', height: '3.2%' }}
                      >
                        {activeEnchantMaxed ? t('bs.enchantMax') : `${L('Éxito', 'Rate', 'Rată')}: ${activeEnchantChance}%${activeEnchantCharm ? ' (+15%)' : ''}`}
                      </div>
                      <div
                        className="absolute flex items-center justify-center text-[9.5px] font-shaiya-num text-[#ffd86b]"
                        style={{ left: '6%', top: '85.4%', width: '88%', height: '3.2%' }}
                      >
                        {activeEnchantMaxed ? '—' : `${activeEnchantCost.toLocaleString()} ${t('common.gold')}`}
                      </div>

                      <div className="absolute inset-x-3 bottom-2">
                        <ShaiyaBlueBtn
                          type="button"
                          disabled={!activeGear || !activeLapisia || activeEnchantMaxed || player.gold < activeEnchantCost}
                          onClick={() =>
                            activeGear &&
                            activeLapisia &&
                            onEnchantItem(activeGear.id, activeLapisia.id, activeEnchantCharm?.id)
                          }
                          className="w-full py-1.5 rounded-sm text-[10.5px]"
                        >
                          {activeEnchantMaxed
                            ? 'MAX'
                            : !activeGear
                              ? L('Coloca Equipo', 'Place Gear', 'Pune Echipament')
                              : !activeLapisia
                                ? L('Coloca Lapisia', 'Place Lapisia', 'Pune Lapisia')
                                : formatUiText(lang, 'bs.enchantBtn', { next: activeGearLvl + 1 })}
                        </ShaiyaBlueBtn>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: LAPISIA + ENCANTO + GEAR PICKERS */}
                  <div className="space-y-2 min-w-0">
                    {/* Lapisia Picker */}
                    <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#60a5fa] font-semibold">
                          1. {L('Lapisia (Requerida):', 'Lapisia (Required):', 'Lapisia (Necesară):')} ({lapisiaList.length})
                        </span>
                        {activeLapisia && (
                          <button type="button" onClick={() => setSelectedSmithLapisiaId('')} className="text-[9.5px] text-[#f87171] hover:underline">
                            {L('Quitar', 'Remove', 'Scoate')}
                          </button>
                        )}
                      </div>
                      <div className="max-h-[82px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                        {lapisiaList.length === 0 ? (
                          <div className="text-[10px] text-[#f87171]/90 py-1 px-1">
                            {L('No tienes Lapisias en el inventario.', 'No Lapisias in inventory.', 'Nu ai Lapisia în inventar.')}
                          </div>
                        ) : (
                          lapisiaList.map((l) => {
                            const sel = activeLapisia?.id === l.id;
                            return (
                              <button
                                key={`enc-lap-${l.id}`}
                                type="button"
                                onClick={() => setSelectedSmithLapisiaId(sel ? '' : l.id)}
                                className={`w-full p-1 rounded-sm border flex items-center justify-between gap-2 text-left ${
                                  sel ? 'bg-[#17304d] border-[#60a5fa] text-[#e0f2fe]' : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                }`}
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <div className="w-5 h-5 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden">
                                    <ItemSpriteIcon sheet={l.spriteSheet} cell={l.spriteCell} accent={l.accent} />
                                  </div>
                                  <span className="text-[10px] truncate">{translateItemName(l.name, lang)}</span>
                                </div>
                                <span className="text-[9px] font-shaiya-num text-[#93c5fd] shrink-0">x{l.qty} {sel ? '✓' : ''}</span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Enchant / Charm Picker */}
                    <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#fbbf24] font-semibold">
                          2. {L('Encanto / Amuleto:', 'Enchant / Charm:', 'Farmec / Amuletă:')} ({enchantCharmList.length})
                        </span>
                        {activeEnchantCharm && (
                          <button type="button" onClick={() => setSelectedSmithEnchantCharmId('')} className="text-[9.5px] text-[#f87171] hover:underline">
                            {L('Quitar', 'Remove', 'Scoate')}
                          </button>
                        )}
                      </div>
                      <div className="max-h-[75px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                        {enchantCharmList.length === 0 ? (
                          <div className="text-[9.5px] text-[#a89975] py-1 px-1">
                            {L('Opcional: Amuleto de Suerte, Remedio o Suministro del inventario (+15% éxito).', 'Optional: Lucky Charm or Supply from inventory (+15% rate).', 'Opțional: Amuletă de Noroc din inventar (+15%).')}
                          </div>
                        ) : (
                          enchantCharmList.map((c) => {
                            const sel = activeEnchantCharm?.id === c.id;
                            return (
                              <button
                                key={`enc-charm-${c.id}`}
                                type="button"
                                onClick={() => setSelectedSmithEnchantCharmId(sel ? '' : c.id)}
                                className={`w-full p-1 rounded-sm border flex items-center justify-between gap-2 text-left ${
                                  sel ? 'bg-[#3b2c12] border-[#f59e0b] text-[#fef3c7]' : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                }`}
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <div className="w-5 h-5 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden">
                                    <ItemSpriteIcon sheet={c.spriteSheet} cell={c.spriteCell} accent={c.accent} />
                                  </div>
                                  <span className="text-[10px] truncate">{translateItemName(c.name, lang)}</span>
                                </div>
                                <span className="text-[9px] font-shaiya-num text-[#fde68a] shrink-0">x{c.qty} {sel ? '✓' : ''}</span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Gear Picker */}
                    <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#d8b760] font-semibold">
                          3. {t('bs.selectGearLabel')} ({gearList.length})
                        </span>
                        {activeGear && (
                          <button type="button" onClick={() => setSelectedSmithGearId('')} className="text-[9.5px] text-[#f87171] hover:underline">
                            {L('Quitar', 'Remove', 'Scoate')}
                          </button>
                        )}
                      </div>
                      <div className="space-y-1 max-h-[135px] overflow-y-auto shaiya-scroll pr-0.5">
                        {gearList.map((item) => {
                          const lvl = item.enchantLevel ?? 0;
                          const maxed = lvl >= 20;
                          const isSel = activeGear?.id === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedSmithGearId(isSel ? '' : item.id)}
                              className={`w-full p-1.5 rounded-sm flex items-center justify-between gap-2 text-left border ${
                                isSel ? 'border-[#ebc262] bg-[#2a2112]/90 text-white' : 'border-[#4b3c23] bg-[#120e09] text-[#d6c8aa] hover:border-[#8e6f38]'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <div className="w-6 h-6 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                  <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[10.5px] font-semibold truncate">
                                    {translateItemName(item.name, lang)}{' '}
                                    {lvl > 0 && <span className="text-[#4ade80]">[+{lvl}]</span>}
                                  </div>
                                  <div className="text-[9px] text-[#cbb88c]">
                                    {maxed ? t('bs.enchantMax') : `+${lvl} → +${lvl + 1}`}
                                  </div>
                                </div>
                              </div>
                              <span className="text-[9.5px] font-shaiya-num text-[#fde68a] shrink-0">{isSel ? '✓' : ''}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── VENDER (AUTHENTIC PC 6x5 market_vendor.png GRID) ── */}
              {smithTab === 'sell' && (
                <div className="grid grid-cols-1 sm:grid-cols-[232px_1fr] gap-2.5 items-start">
                  {/* LEFT: GAMEUSA market_vendor.png with interactive 6x5 = 30 slot grid */}
                  <div className="w-[232px] max-w-full mx-auto select-none">
                    <div className="relative w-full aspect-[255/357] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                      <img
                        src="/shaiya/ui/market_vendor.png"
                        alt={t('bs.tab.vender')}
                        className="w-full h-full object-fill block pointer-events-none"
                        draggable={false}
                      />
                      <div className="absolute inset-x-3 top-[17.5%] text-center pointer-events-none">
                        <span className="text-[9px] text-[#fde68a] font-semibold truncate block">
                          {activeSellItem
                            ? `${translateItemName(activeSellItem.name, lang)} (+${(getUnitSellPrice(activeSellItem) * Math.min(selectedSmithSellQty, activeSellItem.qty)).toLocaleString()} G)`
                            : L('Selecciona un objeto para vender', 'Select an item to sell', 'Selectează un obiect')}
                        </span>
                      </div>
                      <div
                        className="absolute grid grid-cols-6 grid-rows-5 gap-[2px]"
                        style={{ left: '5%', top: '28.5%', width: '90%', height: '53.5%' }}
                      >
                        {Array.from({ length: 30 }, (_, idx) => {
                          const item = activeSellableInv[idx];
                          const isSel = item && activeSellItem?.id === item.id;
                          return (
                            <button
                              key={`vendor-slot-${idx}`}
                              type="button"
                              disabled={!item}
                              onClick={() => {
                                if (!item) return;
                                setSelectedSmithSellItemId(item.id);
                                setSelectedSmithSellQty(1);
                              }}
                              title={item ? `${translateItemName(item.name, lang)} x${item.qty}` : undefined}
                              className={`relative rounded-[2px] flex items-center justify-center transition-all ${
                                isSel
                                  ? 'ring-2 ring-[#fde047] bg-[#3b2d13]/85 z-10'
                                  : item
                                    ? 'hover:ring-1 hover:ring-[#ebc262] bg-transparent'
                                    : 'bg-transparent cursor-default'
                              }`}
                            >
                              {item && (
                                <>
                                  <div className="w-[82%] h-[82%] flex items-center justify-center overflow-hidden">
                                    <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                                  </div>
                                  {item.qty > 1 && (
                                    <span className="absolute bottom-0 right-0.5 text-[8px] font-bold text-[#fde68a] leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,1)]">
                                      {item.qty}
                                    </span>
                                  )}
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <div className="absolute inset-x-3 bottom-2.5 flex items-center gap-1.5">
                        {activeSellItem && activeSellItem.qty > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSmithSellQty((q) => (q >= activeSellItem.qty ? 1 : activeSellItem.qty))
                            }
                            className="shaiya-btn px-2 py-1 rounded-sm text-[9.5px] font-semibold shrink-0"
                          >
                            {Math.min(selectedSmithSellQty, activeSellItem.qty) >= activeSellItem.qty
                              ? `x${activeSellItem.qty}`
                              : 'x1'}
                          </button>
                        )}
                        <ShaiyaBlueBtn
                          type="button"
                          disabled={!activeSellItem}
                          onClick={() => {
                            if (!activeSellItem) return;
                            const qty = Math.max(1, Math.min(activeSellItem.qty, selectedSmithSellQty));
                            onSellItem(activeSellItem.id, qty);
                            if (qty >= activeSellItem.qty) setSelectedSmithSellItemId('');
                            setSelectedSmithSellQty(1);
                          }}
                          className="flex-1 py-1 rounded-sm text-[10.5px]"
                        >
                          {L('Vender', 'Sell', 'Vinde')}
                        </ShaiyaBlueBtn>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: SELL LIST */}
                  <div className="space-y-1.5 max-h-[295px] overflow-y-auto shaiya-scroll pr-0.5">
                    {activeSellableInv.length === 0 ? (
                      <div className="shaiya-subbox p-3 text-center text-[#b4a482]">
                        {L('No hay objetos desequipados para vender.', 'No unequipped items to sell.', 'Nu ai obiecte disponibile.')}
                      </div>
                    ) : (
                      activeSellableInv.map((item) => {
                        const unitPrice = getUnitSellPrice(item);
                        const isSel = activeSellItem?.id === item.id;
                        return (
                          <div
                            key={item.id}
                            onClick={() => {
                              setSelectedSmithSellItemId(item.id);
                              setSelectedSmithSellQty(1);
                            }}
                            className={`shaiya-subbox p-2 rounded-sm flex items-center justify-between gap-2 cursor-pointer border ${
                              isSel ? 'border-[#ebc262] bg-[#2a2112]/80' : 'border-[#4b3c23]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <div className="w-7 h-7 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-semibold text-[#f5ecd8] truncate">
                                  {translateItemName(item.name, lang)}
                                  {item.enchantLevel ? ` [+${item.enchantLevel}]` : ''}
                                  {item.qty > 1 ? ` x${item.qty}` : ''}
                                </div>
                                <div className="text-[10px] text-[#cbb88c]">
                                  {L(`Precio NPC: +${unitPrice.toLocaleString()} Oro`, `NPC Price: +${unitPrice.toLocaleString()} Gold`, `Preț NPC: +${unitPrice.toLocaleString()} Aur`)}
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSellItem(item.id, 1);
                              }}
                              className="shaiya-btn px-2.5 py-1 rounded-sm text-[10px] font-semibold shrink-0"
                            >
                              {t('bs.tab.vender')} x1
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* ── RECREAR + CREAR RUNA PERFECTA (100:202) ── */}
              {smithTab === 'recreate' && (
                <div className="space-y-2">
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setRecreateSubTab('recreate')}
                      className={`flex-1 py-1 rounded-sm border text-[10.5px] font-semibold ${
                        recreateSubTab === 'recreate'
                          ? 'bg-[#2a2112] border-[#ebc262] text-[#fff2cc]'
                          : 'bg-[#14100b] border-[#4b3c23] text-[#cbb88c]'
                      }`}
                    >
                      {L('Recrear Equipo', 'Recreate Gear', 'Recreare Echipament')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRecreateSubTab('perfect')}
                      className={`flex-1 py-1 rounded-sm border text-[10.5px] font-semibold ${
                        recreateSubTab === 'perfect'
                          ? 'bg-[#362810] border-[#facc15] text-[#fef08a]'
                          : 'bg-[#14100b] border-[#4b3c23] text-[#cbb88c]'
                      }`}
                    >
                      {L('Crear Runa Perfecta (100:202)', 'Craft Perfect Rune (100:202)', 'Creare Rună Perfectă')}
                    </button>
                  </div>

                  {recreateSubTab === 'recreate' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-[232px_1fr] gap-2.5 items-start">
                      {/* LEFT: PC Shaiya Recreation Frame */}
                      <div className="w-[232px] max-w-full mx-auto select-none">
                        <div className="rounded-sm overflow-hidden border border-[#7c6334] bg-gradient-to-b from-[#2b241d] via-[#1b1611] to-[#120e0a] shadow-[0_6px_18px_rgba(0,0,0,0.85)] p-3 space-y-3">
                          <div className="text-center text-[11px] font-bold tracking-wide text-[#fde68a] border-b border-[#5b4728] pb-1">
                            {L('Recreación de Equipo', 'Item Recreation', 'Recreare Echipament')}
                          </div>

                          {/* Slot 1: Recreation Rune (required, clickable to remove) */}
                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => activeRecreateRune && setSelectedSmithRecreateRuneId('')}
                              className={`group relative w-12 h-12 rounded-sm bg-[#0f0c08] flex items-center justify-center transition-all ${
                                activeRecreateRune
                                  ? 'border-2 border-[#38bdf8] hover:border-[#f87171] shadow-[0_0_10px_rgba(56,189,248,0.4)]'
                                  : 'border border-dashed border-[#60a5fa]/60'
                              }`}
                              title={
                                activeRecreateRune
                                  ? `${translateItemName(activeRecreateRune.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                                  : L('Coloca una Runa de Recreación', 'Place a Recreation Rune', 'Pune o Rună de Recreare')
                              }
                            >
                              {activeRecreateRune ? (
                                <>
                                  <div className="w-9 h-9 flex items-center justify-center overflow-hidden">
                                    <ItemSpriteIcon sheet={activeRecreateRune.spriteSheet} cell={activeRecreateRune.spriteCell} accent={activeRecreateRune.accent} />
                                  </div>
                                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    ×
                                  </span>
                                </>
                              ) : (
                                <span className="text-[11px] text-[#60a5fa]/60">+</span>
                              )}
                            </button>
                            <span className="text-[9.5px] font-semibold text-[#93c5fd]">
                              {activeRecreateRune ? translateItemName(activeRecreateRune.name, lang).slice(0, 24) : L('Runa de Recreación', 'Recreation Rune', 'Rună de Recreare')}
                            </span>
                          </div>

                          <div className="flex justify-center text-[#d8b760] text-xs font-bold leading-none">↓</div>

                          {/* Slot 2: Gear Item (required, clickable to remove) */}
                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => activeGear && setSelectedSmithGearId('')}
                              className={`group relative w-12 h-12 rounded-sm bg-[#0f0c08] flex items-center justify-center transition-all ${
                                activeGear
                                  ? 'border-2 border-[#ebc262] hover:border-[#f87171] shadow-[0_0_10px_rgba(235,194,98,0.35)]'
                                  : 'border border-dashed border-[#ebc262]/60'
                              }`}
                              title={
                                activeGear
                                  ? `${translateItemName(activeGear.name, lang)} — ${L('Clic para quitar', 'Click to remove', 'Click pt eliminare')}`
                                  : L('Coloca el equipo a recrear', 'Place gear to recreate', 'Pune echipamentul')
                              }
                            >
                              {activeGear ? (
                                <>
                                  <div className="w-9 h-9 flex items-center justify-center overflow-hidden">
                                    <ItemSpriteIcon sheet={activeGear.spriteSheet} cell={activeGear.spriteCell} accent={activeGear.accent} />
                                  </div>
                                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7f1d1d] border border-[#f87171] text-[9px] leading-none text-white flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    ×
                                  </span>
                                </>
                              ) : (
                                <span className="text-[11px] text-[#ebc262]/60">+</span>
                              )}
                            </button>
                            <span className="text-[9.5px] font-semibold text-[#fde68a]">
                              {activeGear ? translateItemName(activeGear.name, lang).slice(0, 24) : L('Equipo', 'Gear Item', 'Echipament')}
                            </span>
                          </div>

                          {/* Current Bonus Display */}
                          <div className="bg-black/75 border border-[#4b3c23] rounded-sm px-2 py-1 text-center space-y-0.5">
                            <div className="text-[9.5px] text-[#93c5fd] truncate">
                              {activeGear?.recreateBonus
                                ? activeGear.recreateBonus
                                : L('Sin bonus recreado', 'No recreated bonus', 'Fără bonus recreat')}
                            </div>
                            <div className="text-[9px] font-shaiya-num text-[#ffd86b]">
                              {L('Coste: 2,000 Oro', 'Cost: 2,000 Gold', 'Cost: 2,000 Aur')}
                            </div>
                          </div>

                          <ShaiyaBlueBtn
                            type="button"
                            disabled={!activeGear || !activeRecreateRune || player.gold < 2000}
                            onClick={() => activeGear && activeRecreateRune && onRecreateItem(activeGear.id, activeRecreateRune.id)}
                            className="w-full py-1.5 rounded-sm text-[11px]"
                          >
                            {!activeRecreateRune
                              ? L('Coloca una Runa', 'Place a Rune', 'Pune o Rună')
                              : !activeGear
                                ? L('Coloca Equipo', 'Place Gear', 'Pune Echipament')
                                : t('bs.recreateBtn')}
                          </ShaiyaBlueBtn>
                        </div>
                      </div>

                      {/* RIGHT: RECREATION RUNES + GEAR LIST */}
                      <div className="space-y-2 min-w-0">
                        <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-[#93c5fd] font-semibold">
                              1. {L('Runas de Recreación (Requerida):', 'Recreation Runes (Required):', 'Rune de Recreare:')} ({recreateRunes.length})
                            </span>
                            {activeRecreateRune && (
                              <button type="button" onClick={() => setSelectedSmithRecreateRuneId('')} className="text-[9.5px] text-[#f87171] hover:underline">
                                {L('Quitar', 'Remove', 'Scoate')}
                              </button>
                            )}
                          </div>
                          <div className="max-h-[115px] overflow-y-auto shaiya-scroll space-y-1 pr-0.5">
                            {recreateRunes.length === 0 ? (
                              <div className="text-[10px] text-[#f87171]/90 py-1 px-1">
                                {L('No tienes Runas de Recreación (100:171, 100:241, 100:202 o 101:1-6).', 'No Recreation Runes in inventory.', 'Nu ai Rune de Recreare în inventar.')}
                              </div>
                            ) : (
                              recreateRunes.map((r) => {
                                const sel = activeRecreateRune?.id === r.id;
                                const isPerf = isPerfectRecreateRuneItem(r);
                                return (
                                  <button
                                    key={`rec-rune-${r.id}`}
                                    type="button"
                                    onClick={() => setSelectedSmithRecreateRuneId(sel ? '' : r.id)}
                                    className={`w-full p-1.5 rounded-sm border flex items-center justify-between gap-2 text-left ${
                                      sel
                                        ? isPerf
                                          ? 'bg-[#3b2d10] border-[#facc15] text-[#fef08a]'
                                          : 'bg-[#17304d] border-[#38bdf8] text-[#e0f2fe]'
                                        : 'bg-[#120e09] border-[#4a3c23] text-[#d6c8aa] hover:border-[#8e6f38]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <div className="w-5 h-5 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden">
                                        <ItemSpriteIcon sheet={r.spriteSheet} cell={r.spriteCell} accent={r.accent} />
                                      </div>
                                      <span className="text-[10px] font-medium truncate">
                                        {translateItemName(r.name, lang)}
                                      </span>
                                    </div>
                                    <span className="text-[9px] font-shaiya-num text-[#fde68a] shrink-0">x{r.qty} {sel ? '✓' : ''}</span>
                                  </button>
                                );
                              })
                            )}
                          </div>
                        </div>

                        <div className="shaiya-subbox p-2 rounded-sm space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-[#d8b760] font-semibold">
                              2. {t('bs.selectGearLabel')} ({gearList.length})
                            </span>
                            {activeGear && (
                              <button type="button" onClick={() => setSelectedSmithGearId('')} className="text-[9.5px] text-[#f87171] hover:underline">
                                {L('Quitar', 'Remove', 'Scoate')}
                              </button>
                            )}
                          </div>
                          <div className="space-y-1 max-h-[145px] overflow-y-auto shaiya-scroll pr-0.5">
                            {gearList.map((item) => {
                              const isSel = activeGear?.id === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setSelectedSmithGearId(isSel ? '' : item.id)}
                                  className={`w-full p-1.5 rounded-sm flex items-center justify-between gap-2 text-left border ${
                                    isSel ? 'border-[#ebc262] bg-[#2a2112]/80 text-white' : 'border-[#4b3c23] bg-[#120e09] text-[#d6c8aa] hover:border-[#8e6f38]'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <div className="w-6 h-6 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                                      <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-[10.5px] font-semibold truncate">
                                        {translateItemName(item.name, lang)}
                                        {item.enchantLevel ? ` [+${item.enchantLevel}]` : ''}
                                      </div>
                                      <div className="text-[9px] text-[#93c5fd] truncate">
                                        {item.recreateBonus
                                          ? `Bonus: ${item.recreateBonus}`
                                          : L('Sin atributo recreado', 'No recreated bonus', 'Fără atribut recreat')}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-[9.5px] text-[#fde68a] shrink-0">{isSel ? '✓' : ''}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Sub-tab: Create Perfect Recreation Rune (100:202) */
                    <div className="grid grid-cols-1 sm:grid-cols-[215px_1fr] gap-2.5 items-start">
                      <div className="w-[215px] max-w-full mx-auto select-none">
                        <div className="relative w-full aspect-[246/440] rounded-sm overflow-hidden border border-[#7c6334] shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                          <img
                            src="/shaiya/ui/recreate_panel.png"
                            alt="Crear Runa Perfecta"
                            className="w-full h-full object-fill block pointer-events-none"
                            draggable={false}
                          />
                          {/* 3 standard rune slots mapped into the 3 top slots */}
                          {[28.5, 49.8, 71.2].map((leftPct, idx) => {
                            const hasSlot = totalStandardRecreateCount > idx;
                            return (
                              <div
                                key={`perf-slot-${idx}`}
                                style={{ left: `${leftPct}%`, top: '23.4%', width: '17.5%', height: '10%', transform: 'translate(-50%, -50%)' }}
                                className={`absolute rounded-[2px] flex items-center justify-center bg-[#0f0c08]/85 ${
                                  hasSlot ? 'ring-1 ring-[#38bdf8]' : 'ring-1 ring-[#5b4728]'
                                }`}
                              >
                                {hasSlot ? (
                                  <div className="w-[82%] h-[82%] flex items-center justify-center overflow-hidden">
                                    <ItemSpriteIcon sheet="icon_somo2" cell={137} accent="#38bdf8" />
                                  </div>
                                ) : (
                                  <span className="text-[9px] text-[#6b7280]">{idx + 1}</span>
                                )}
                              </div>
                            );
                          })}
                          {/* Center Catalyst: Gold / Essence */}
                          <div
                            style={{ left: '50%', top: '47.9%', width: '16.5%', height: '9.3%', transform: 'translate(-50%, -50%)' }}
                            className="absolute rounded-[2px] flex items-center justify-center bg-[#0f0c08]/85 ring-1 ring-[#d8b057]"
                          >
                            <span className="text-[8.5px] font-bold font-shaiya-num text-[#ffd86b]">25K</span>
                          </div>
                          {/* Bottom Result: Perfect Recreation Rune (100:202) */}
                          <div
                            style={{ left: '50%', top: '74.5%', width: '18.5%', height: '10.2%', transform: 'translate(-50%, -50%)' }}
                            className="absolute rounded-[2px] flex items-center justify-center bg-[#0f0c08]/90 ring-2 ring-[#facc15] shadow-[0_0_12px_rgba(250,204,21,0.5)]"
                          >
                            <div className="w-[86%] h-[86%] flex items-center justify-center overflow-hidden">
                              <ItemSpriteIcon sheet="icon_somo2" cell={208} accent="#facc15" />
                            </div>
                          </div>
                          <div className="absolute inset-x-3 bottom-2">
                            <ShaiyaBlueBtn
                              type="button"
                              disabled={
                                !onCraftPerfectRecreateRune ||
                                (isOnlineSession
                                  ? !isGmAccount
                                  : totalStandardRecreateCount < 3 || player.gold < PERFECT_CRAFT_GOLD)
                              }
                              onClick={() => onCraftPerfectRecreateRune?.()}
                              className="w-full py-1.5 rounded-sm text-[10.5px]"
                            >
                              {isOnlineSession
                                ? isGmAccount
                                  ? L('Crear (GM 100:202)', 'Create (GM 100:202)', 'Creare (GM 100:202)')
                                  : L('Solo Tienda / GM', 'Mall / GM Only', 'Doar Mall / GM')
                                : L('Crear Runa Perfecta', 'Craft Perfect Rune', 'Creare Rună Perfectă')}
                            </ShaiyaBlueBtn>
                          </div>
                        </div>
                      </div>

                      <div className="shaiya-subbox p-2.5 rounded-sm space-y-2 text-[10.5px]">
                        <div className="font-bold text-[#fde047]">
                          {L('Fusión: Runa de Recreación Perfecta (100:202)', 'Fusion: Perfect Recreation Rune (100:202)', 'Fuziune: Rună de Recreare Perfectă')}
                        </div>
                        <p className="text-[#d6c8aa] leading-relaxed">
                          {L(
                            'La Runa de Recreación Perfecta garantiza estadísticas naranjas mucho más altas al recrear tu equipo.',
                            'The Perfect Recreation Rune grants higher orange stat rolls when recreating gear.',
                            'Runa de Recreare Perfectă oferă statistici portocalii mai mari.'
                          )}
                        </p>
                        <div className="bg-[#120e09] border border-[#4b3c23] rounded-sm p-2 space-y-1">
                          <div className="flex justify-between">
                            <span className="text-[#cbb88c]">{L('Runas normales:', 'Standard runes:', 'Rune normale:')}</span>
                            <span className={totalStandardRecreateCount >= 3 ? 'text-[#86efac] font-bold' : 'text-[#f87171]'}>
                              {totalStandardRecreateCount}/3
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#cbb88c]">{L('Coste de fusión:', 'Fusion cost:', 'Cost fuziune:')}</span>
                            <span className={player.gold >= PERFECT_CRAFT_GOLD ? 'text-[#fde68a] font-bold' : 'text-[#f87171]'}>
                              {PERFECT_CRAFT_GOLD.toLocaleString()} {t('common.gold')}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#cbb88c]">{L('Runas Perfectas actuales:', 'Perfect Runes owned:', 'Rune Perfecte deținute:')}</span>
                            <span className="text-[#facc15] font-bold">{perfectRecreateCount}</span>
                          </div>
                        </div>
                        {isOnlineSession && (
                          <div className="bg-[#2b1d12] border border-[#a16207]/70 rounded-sm p-2 text-[9.5px] text-[#fde68a]">
                            {isGmAccount
                              ? L(
                                  'Tu cuenta tiene permisos GM: el botón enviará la orden 0xF702 al servidor para crear 1x Recreación Perfecta (100:202).',
                                  'Your account has GM privileges: clicking sends 0xF702 to create 1x Perfect Recreation Rune (100:202).',
                                  'Contul are permisiuni GM: butonul trimite 0xF702.'
                                )
                              : L(
                                  'Nota: el servidor Shaiya online no expone paquete nativo de fusión para crear 100:202. Puedes conseguirla en la Tienda, NPC o con GM.',
                                  'Note: the online Shaiya server does not expose a native crafting packet for 100:202. Obtain it via Item Mall, NPC, or GM.',
                                  'Notă: serverul online nu are pachet nativ de fuziune pentru 100:202.'
                                )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </WindowFrame>
        );
      })()}

      {/* 8. ALMACÉN / WAREHOUSE (120 RANURAS · BAG 100) */}
      {windowStates.warehouse === 'open' && (
        <WindowFrame
          id="warehouse"
          title={`${t('win.warehouse')} (${warehouseItems.length}/120)`}
          iconSrc="/shaiya/ui/dock_warehouse.png"
          iconDual={false}
          zIndex={getZ('warehouse')}
          defaultPos={{ x: 185, y: 115 }}
          widthClass="w-[min(640px,96vw)]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={warehouseSearch}
                onChange={(e) => setWarehouseSearch(e.target.value)}
                placeholder={`${t('common.search')}...`}
                className="flex-1 shaiya-subbox px-2 py-1 text-[11px] text-white placeholder-[#8e7d60]"
              />
              <span className="font-shaiya-num text-[11px] text-[#ffd86b]">
                {player.gold.toLocaleString()} {t('common.gold')}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Vault Bag 100 */}
              <div className="shaiya-subbox p-2 rounded-sm space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#fde68a]">
                  <span>{t('wh.vaultTitle')} (Bag 100)</span>
                  <span className="font-shaiya-num text-[#86efac]">{warehouseItems.length}/120</span>
                </div>
                <div className="space-y-1 max-h-[245px] overflow-y-auto shaiya-scroll pr-0.5">
                  {warehouseItems.length === 0 ? (
                    <div className="py-8 text-center text-[11px] text-[#9e8e6e]">
                      {t('wh.vaultEmpty')}
                    </div>
                  ) : (
                    warehouseItems
                      .filter((w) => {
                        const q = warehouseSearch.trim().toLowerCase();
                        return (
                          !q ||
                          w.name.toLowerCase().includes(q) ||
                          translateItemName(w.name, lang).toLowerCase().includes(q)
                        );
                      })
                      .map((wItem) => (
                        <div key={wItem.id} className="flex items-center justify-between gap-2 p-1.5 rounded-sm bg-black/50 border border-[#4b3c23]">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-7 h-7 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0">
                              <ItemSpriteIcon sheet={wItem.spriteSheet} cell={wItem.spriteCell} accent={wItem.accent} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-[#f5ecd8] truncate">
                                {translateItemName(wItem.name, lang)} {wItem.qty > 1 ? `x${wItem.qty}` : ''}
                              </div>
                              <div className="text-[9.5px] font-shaiya-num text-[#cbb88c]">
                                {L('Ranura', 'Slot', 'Slot')} 100:{wItem.bagSlot ?? wItem.slot ?? 0}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onWithdrawWarehouse?.(wItem)}
                            className="shaiya-btn px-2 py-1 rounded-sm text-[10px] font-semibold shrink-0"
                          >
                            {t('wh.withdrawBtn')}
                          </button>
                        </div>
                      ))
                  )}
                </div>
              </div>

              {/* Player Bags to Deposit */}
              <div className="shaiya-subbox p-2 rounded-sm space-y-1.5">
                <div className="text-[11px] font-bold text-[#93c5fd]">{t('wh.invTitle')}</div>
                <div className="space-y-1 max-h-[245px] overflow-y-auto shaiya-scroll pr-0.5">
                  {inventory
                    .filter((i) => {
                      if (i.equipped) return false;
                      const q = warehouseSearch.trim().toLowerCase();
                      return (
                        !q ||
                        i.name.toLowerCase().includes(q) ||
                        translateItemName(i.name, lang).toLowerCase().includes(q)
                      );
                    })
                    .map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-2 p-1.5 rounded-sm bg-black/50 border border-[#4b3c23]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <div className="w-7 h-7 rounded-sm border border-[#6e562b] bg-[#14100b] flex items-center justify-center shrink-0">
                            <ItemSpriteIcon sheet={item.spriteSheet} cell={item.spriteCell} accent={item.accent} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#f5ecd8] truncate">
                              {translateItemName(item.name, lang)} {item.qty > 1 ? `x${item.qty}` : ''}
                            </div>
                            <div className="text-[9.5px] text-[#cbb88c] truncate">
                              {L('Bolsa', 'Bag', 'Sac')} {item.bag ?? 1}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={warehouseItems.length >= 120}
                          onClick={() => onDepositWarehouse?.(item)}
                          className="shaiya-btn px-2 py-1 rounded-sm text-[10px] font-semibold shrink-0 disabled:opacity-40"
                        >
                          {t('wh.depositBtn')}
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </WindowFrame>
      )}

      {/* 9. ITEMMAIL / BUZÓN DE PRODUCTOS DEL SERVIDOR */}
      {windowStates.itemmail === 'open' && (
        <WindowFrame
          id="itemmail"
          title={`${t('im.title')} (${itemMailEntries.length})`}
          iconSrc="/shaiya/ui/dock_itemmail.png"
          iconDual={false}
          zIndex={getZ('itemmail')}
          defaultPos={{ x: 220, y: 125 }}
          widthClass="w-[min(640px,96vw)]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 shaiya-subbox px-2.5 py-1.5">
              <div className="text-[11px] text-[#ded2b6]">
                {L(
                  'Objetos y productos enviados por el servidor a tu cuenta.',
                  'Items and server rewards delivered to your account.',
                  'Obiecte și recompense trimise de server în contul tău.'
                )}
              </div>
              <button
                type="button"
                onClick={() => onRefreshItemMail?.()}
                className="shaiya-btn px-2.5 py-1 rounded-sm text-[10.5px] font-semibold shrink-0"
              >
                {t('im.refreshBtn')}
              </button>
            </div>

            {itemMailEntries.length === 0 ? (
              <div className="shaiya-subbox p-6 text-center text-[11.5px] text-[#b4a482]">
                {t('im.empty')}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[300px] overflow-y-auto shaiya-scroll pr-0.5">
                {itemMailEntries.map((entry) => (
                  <div
                    key={`im-${entry.slot}-${entry.itemId}`}
                    className="shaiya-subbox p-2 rounded-sm border border-[#6e562b] flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-9 h-9 rounded-sm border border-[#8e6f38] bg-[#14100b] flex items-center justify-center shrink-0">
                        <ItemSpriteIcon sheet={entry.spriteSheet} cell={entry.spriteCell} accent={entry.accent} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11.5px] font-bold text-[#fde68a] truncate">
                          {translateItemName(entry.name, lang)}
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-shaiya-num text-[#cbb88c]">
                          <span>{formatUiText(lang, 'im.slotLabel', { slot: entry.slot })}</span>
                          <span className="text-[#86efac]">x{entry.count}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onTakeItemMail?.(entry.slot)}
                      className="w-full min-h-[34px] shaiya-btn rounded-sm text-[11px] font-bold"
                    >
                      {t('im.takeBtn')}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </WindowFrame>
      )}

      {/* 10. OPTIONS (WITH LANGUAGE SWITCHER) */}
      {windowStates.options === 'open' && (
        <WindowFrame
          id="options"
          title={t('win.options')}
          iconSrc="/shaiya/ui/dock_options.png"
          zIndex={getZ('options')}
          defaultPos={{ x: 210, y: 75 }}
          widthClass="w-[335px]"
          onFocus={onFocus}
          onMinimize={onMinimize}
          onClose={onClose}
        >
          <div className="space-y-2.5 text-[11px]">
            {/* Language Switcher */}
            <div className="shaiya-subbox px-2.5 py-2 space-y-1.5 border border-[#8e6f38]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#f3cf72]">
                  🌐 {t('lang.sectionTitle')}
                </span>
                <span className="text-[10px] text-[#86efac] font-semibold">
                  {LANGUAGE_OPTIONS.find((l) => l.code === lang)?.flag}{' '}
                  {LANGUAGE_OPTIONS.find((l) => l.code === lang)?.nativeName}
                </span>
              </div>
              <p className="text-[10px] text-[#cbb88c] leading-snug">
                {t('lang.sectionSubtitle')}
              </p>
              <div className="grid grid-cols-3 gap-1">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`py-1.5 px-1 rounded-sm border text-[10.5px] font-semibold flex items-center justify-center gap-1 transition-colors ${
                        active
                          ? 'bg-[#463620] border-[#ebc262] text-[#fff2cc]'
                          : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c] hover:text-white'
                      }`}
                    >
                      <span>{opt.flag}</span>
                      <span>{opt.nativeName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Resolution */}
            <div className="shaiya-subbox px-2.5 py-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#f3cf72]">{t('opt.resolutionTitle')}</span>
                <span className="text-[10px] text-[#cbb88c] uppercase">
                  {t(`opt.resolution.${resolutionPreset}`)}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {RESOLUTION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeResolution(opt.id)}
                    className={`py-1 rounded-sm border text-[10.5px] font-semibold ${
                      resolutionPreset === opt.id
                        ? 'bg-[#3e2f16] border-[#ebc262] text-[#fff2cc]'
                        : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c]'
                    }`}
                    title={`${opt.hint}`}
                  >
                    {t(`opt.resolution.${opt.id}`)}
                  </button>
                ))}
              </div>
            </div>

            {/* 3 Audio Volumes */}
            <div className="shaiya-subbox px-2.5 py-2 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#f3cf72]">{t('opt.audioTitle')}</span>
                <button
                  type="button"
                  onClick={onToggleMute}
                  className="shaiya-btn px-2 py-0.5 rounded-sm text-[10px]"
                >
                  {soundMuted ? t('opt.unmuteAll') : t('opt.muteAll')}
                </button>
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between text-[10.5px]">
                  <span>{t('opt.musicLabel')}</span>
                  <span className="font-shaiya-num text-[#fde68a]">
                    {Math.round(musicVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(musicVolume * 100)}
                  onChange={(e) => onChangeMusicVolume(Number(e.target.value) / 100)}
                  className="w-full accent-[#d4a94d]"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between text-[10.5px]">
                  <span>{t('opt.ambientLabel')}</span>
                  <span className="font-shaiya-num text-[#86efac]">
                    {Math.round(ambientVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(ambientVolume * 100)}
                  onChange={(e) => onChangeAmbientVolume(Number(e.target.value) / 100)}
                  className="w-full accent-[#4ade80]"
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex justify-between text-[10.5px]">
                  <span>{t('opt.sfxLabel')}</span>
                  <span className="font-shaiya-num text-[#fca5a5]">
                    {Math.round(sfxVolume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(sfxVolume * 100)}
                  onChange={(e) => onChangeSfxVolume(Number(e.target.value) / 100)}
                  className="w-full accent-[#f87171]"
                />
              </div>
            </div>

            {/* Quick NPC & Guild Menu */}
            <div className="shaiya-subbox px-2.5 py-2 space-y-1.5">
              <div className="font-semibold text-[#f3cf72]">{t('opt.quickAccessTitle')}</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenWindow('blacksmith')}
                  className="shaiya-btn px-2 py-1.5 rounded-sm text-[10.5px] font-semibold"
                >
                  {t('opt.btnBlacksmith')} ({t('bs.tab.encantar')})
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWindow('guild')}
                  className="shaiya-btn px-2 py-1.5 rounded-sm text-[10.5px] font-semibold"
                >
                  {t('opt.btnGuild')}
                </button>
              </div>
            </div>

            {/* Touch & Camera */}
            <div className="flex items-center justify-between shaiya-subbox px-2.5 py-1.5">
              <span>{t('opt.touchButtons')}</span>
              <button
                type="button"
                onClick={onToggleTouchControls}
                className="shaiya-btn px-2.5 py-1 rounded-sm text-[10.5px]"
              >
                {touchControlsEnabled ? t('common.on') : t('common.off')}
              </button>
            </div>

            <div className="shaiya-subbox px-2.5 py-1.5 space-y-0.5">
              <div className="flex justify-between">
                <span>{t('opt.cameraSensitivity')}</span>
                <span className="font-shaiya-num text-[#f3cf72]">
                  {cameraSensitivity.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.1}
                value={cameraSensitivity}
                onChange={(e) => onChangeSensitivity(Number(e.target.value))}
                className="w-full accent-[#d4a94d]"
              />
            </div>

            {/* Screen Orientation Toggle */}
            <div className="flex items-center justify-between shaiya-subbox px-2.5 py-2">
              <div className="space-y-0.5">
                <span className="font-semibold text-[#f3cf72]">{t('opt.screenOrientation')}</span>
                <p className="text-[10px] text-[#cbb88c]">
                  {screenOrientation === 'landscape' ? t('opt.orientation.landscape') : t('opt.orientation.portrait')}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleOrientation}
                className="shaiya-btn px-3 py-1.5 rounded-sm text-[10.5px] font-semibold flex items-center gap-1.5"
              >
                <span>🔄</span>
                <span>{t('opt.orientation.toggle')}</span>
              </button>
            </div>

            {/* Diagnostic Log Export (.txt) */}
            <div className="shaiya-subbox px-2.5 py-2 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#f3cf72]">
                  {L('Diagnóstico de Red (.txt)', 'Network Diagnostic (.txt)', 'Diagnostic Rețea (.txt)')}
                </span>
                <span className="text-[9.5px] text-[#cbb88c]">
                  {networkMode === 'online' ? 'ONLINE' : 'LOCAL'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                <button
                  type="button"
                  onClick={handleSaveWorldLog}
                  className="shaiya-btn py-1 px-1.5 rounded-sm text-[10px] font-semibold"
                >
                  {L('Guardar .txt', 'Save .txt', 'Salvează .txt')}
                </button>
                <button
                  type="button"
                  onClick={handleShareWorldLog}
                  className="shaiya-btn py-1 px-1.5 rounded-sm text-[10px] font-semibold"
                >
                  {L('Compartir', 'Share', 'Partajează')}
                </button>
                <button
                  type="button"
                  onClick={handleCopyWorldLog}
                  className="shaiya-btn py-1 px-1.5 rounded-sm text-[10px] font-semibold"
                >
                  {L('Copiar', 'Copy', 'Copiază')}
                </button>
              </div>
              {diagLogStatus && (
                <p className="text-[10px] text-[#fde68a] break-all leading-snug">{diagLogStatus}</p>
              )}
            </div>

            {onSyncPatchMobile && (
              <div className="shaiya-subbox px-2.5 py-2 space-y-1.5 border border-[#4a5c78]">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#93c5fd] text-[11px]">
                      🔄 {L('Actualizador patch_mobile', 'patch_mobile Updater', 'Actualizare patch_mobile')}
                    </div>
                    <p className="text-[9.5px] text-[#cbd5e1] truncate">
                      {patchSyncStatus || L('Sincroniza trajes .GLB, mapas y audio desde XAMPP', 'Sync .GLB costumes, maps and audio from XAMPP', 'Sincronizează .GLB și resurse')}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={patchSyncBusy}
                    onClick={onSyncPatchMobile}
                    className="shaiya-btn px-2.5 py-1 rounded-sm text-[10.5px] font-semibold shrink-0 disabled:opacity-50"
                  >
                    {patchSyncBusy ? L('Actualizando...', 'Updating...', 'Se actualizează...') : L('Actualizar', 'Update', 'Actualizează')}
                  </button>
                </div>
              </div>
            )}

            {/* Exit Controls */}
            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  onClose('options');
                  onExitToCharacterSelect();
                }}
                className="shaiya-btn py-1.5 rounded-sm text-[10.5px] font-semibold"
              >
                {t('opt.returnCharSelect')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose('options');
                  onExitGame();
                }}
                className="py-1.5 rounded-sm bg-gradient-to-b from-[#6e2420] to-[#3d110f] border border-[#b4534a] text-[#fee2e2] hover:border-[#f87171] text-[10.5px] font-semibold"
              >
                {t('opt.logoutAccount')}
              </button>
            </div>

            <div className="flex justify-center pt-0.5">
              <PWAInstallButton compact />
            </div>
          </div>
        </WindowFrame>
      )}
    </>
  );
};
