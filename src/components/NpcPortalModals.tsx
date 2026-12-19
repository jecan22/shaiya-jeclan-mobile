import React, { useEffect, useMemo, useState } from 'react';
import {
  translateClassName,
  translateItemDescription,
  translateItemName,
  translateMapName,
  translateMapRegion,
  translateNpc,
  translatePortal,
  translateQuest,
} from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { AppLanguage } from '../i18n/types';
import {
  getMapConfig,
  getNpcsForMap,
  getPortalsForMap,
  NpcDef,
  PortalDef,
  SHAIYA_MAPS,
  SHAIYA_MAPS_BY_ID,
  SHOP_CATALOG,
  ShopCatalogItem,
} from '../shaiya/npcPortalData';
import { findGateKeeper, type GateKeeperDestination } from '../shaiya/gatekeeperData';
import { MinimapMarker, QuestEntry } from '../types/shaiya';
import { ItemSpriteIcon } from './SkillIconSvg';

interface NpcDialogModalProps {
  npc: NpcDef;
  quests: QuestEntry[];
  playerGold: number;
  playerClass: string;
  onAcceptQuest: (questId: string) => void;
  onCompleteQuest: (questId: string) => void;
  onBuyShopItem: (item: ShopCatalogItem) => void;
  onOpenPortalMap: () => void;
  onOpenBlacksmith?: () => void;
  onOpenWarehouse?: () => void;
  onGateKeeperTravel?: (npc: NpcDef, dest: GateKeeperDestination) => void;
  onClose: () => void;
}

const MODAL_COPY = {
  es: {
    blackMarket: 'Mercado Negro',
    destNum: 'Destino',
    coord: 'Coord',
    worldAtlas: 'Abrir Atlas Mundial',
    mapsWord: 'Mapas',
    shopTab: 'Armería y Tienda',
    openForge: 'Abrir Forja y Lapis',
    openVault: 'Abrir Almacén (120)',
    openForgeFull: 'Abrir Forja del Herrero (Reparar · Enlazar · Extraer · Encantar)',
    openVaultFull: 'Abrir Bóveda del Almacén (120 Ranuras)',
    noPending: 'No tienes misiones pendientes con',
    openMapPortals: 'Abrir Mapa y Portales',
    checkPortals: 'Consultar Mapa de Portales',
    reward: 'Recompensa',
    acceptQuest: 'Aceptar Misión',
    inProgress: 'En progreso...',
    turnIn: 'Entregar y Reclamar',
    curClass: 'Clase actual:',
    shopHint: 'Al comprar armas o armaduras se equipan en tu modelo 3D.',
    closeDlg: 'Cerrar diálogo',
    localMap: 'Mapa Local',
    shaiyaWorld: 'Mundo Shaiya',
    dungeonsPvp: 'Mazmorras y PvP',
    atlasTitle: 'Atlas de Teos · Mundos de Shaiya',
    mapWord: 'Mapa',
    closeMap: 'Cerrar mapa',
    you: 'Tú',
    mobs: 'Mobs',
    npcs: 'NPCs',
    mapGates: 'Puertas de Mapa',
    backApulune: 'Volver a Apulune',
    noPortalsHint: 'Usa la pestaña Mundo Shaiya o Mazmorras para viajar a otra zona.',
    enterDot: 'Entrar ·',
    tpPortal: 'Teletransportar al Portal',
    luzNorthEast: 'Alianza de la Luz (Teos Norte/Este)',
    furiaSouthWest: 'Unión de la Furia (Teos Sur/Oeste)',
    portalsWord: 'portales',
    returnStartOf: 'Regresar al Inicio de',
    travelTo: 'Viajar a',
    dungeonsCount: 'Mazmorras',
    pvpBorders: 'Fronteras PvP',
    allMaps: 'Todos',
    searchPlaceholder: 'Buscar mapa o mazmorra...',
    dungeon3d: 'Mazmorra 3D',
    openField: 'Campo Abierto',
    startBtn: 'Inicio',
    enterBtn: 'Entrar',
    travelBtn: 'Viajar',
    factionLabels: {
      light: 'Alianza de la Luz',
      fury: 'Unión de la Furia',
      neutral: 'Territorio Neutral / PvP',
      dungeon: 'Mazmorra Instanciada',
    } as Record<string, string>,
  },
  en: {
    blackMarket: 'Black Market',
    destNum: 'Dest.',
    coord: 'Coords',
    worldAtlas: 'Open World Atlas',
    mapsWord: 'Maps',
    shopTab: 'Armory & Shop',
    openForge: 'Open Forge & Lapis',
    openVault: 'Open Warehouse (120)',
    openForgeFull: 'Open Blacksmith Forge (Repair · Link · Extract · Enchant)',
    openVaultFull: 'Open Warehouse Vault (120 Slots)',
    noPending: 'You have no pending quests with',
    openMapPortals: 'Open Map & Portals',
    checkPortals: 'View Portals Map',
    reward: 'Reward',
    acceptQuest: 'Accept Quest',
    inProgress: 'In progress...',
    turnIn: 'Turn In & Claim',
    curClass: 'Current class:',
    shopHint: 'Weapons and armor equip automatically onto your 3D character.',
    closeDlg: 'Close dialog',
    localMap: 'Local Map',
    shaiyaWorld: 'Shaiya World',
    dungeonsPvp: 'Dungeons & PvP',
    atlasTitle: 'Atlas of Teos · Shaiya Worlds',
    mapWord: 'Map',
    closeMap: 'Close map',
    you: 'You',
    mobs: 'Mobs',
    npcs: 'NPCs',
    mapGates: 'Map Gates',
    backApulune: 'Return to Apulune',
    noPortalsHint: 'Use the Shaiya World or Dungeons tab to travel to another zone.',
    enterDot: 'Enter ·',
    tpPortal: 'Teleport to Portal',
    luzNorthEast: 'Alliance of Light (North/East Teos)',
    furiaSouthWest: 'Union of Fury (South/West Teos)',
    portalsWord: 'portals',
    returnStartOf: 'Return to Start of',
    travelTo: 'Travel to',
    dungeonsCount: 'Dungeons',
    pvpBorders: 'PvP Borders',
    allMaps: 'All',
    searchPlaceholder: 'Search map or dungeon...',
    dungeon3d: '3D Dungeon',
    openField: 'Open Field',
    startBtn: 'Start',
    enterBtn: 'Enter',
    travelBtn: 'Travel',
    factionLabels: {
      light: 'Alliance of Light',
      fury: 'Union of Fury',
      neutral: 'Neutral / PvP Territory',
      dungeon: 'Instanced Dungeon',
    } as Record<string, string>,
  },
  ro: {
    blackMarket: 'Piața Neagră',
    destNum: 'Dest.',
    coord: 'Coord.',
    worldAtlas: 'Deschide Atlasul Lumii',
    mapsWord: 'Hărți',
    shopTab: 'Armurărie și Magazin',
    openForge: 'Deschide Forja și Lapis',
    openVault: 'Deschide Depozitul (120)',
    openForgeFull: 'Deschide Forja Fierarului (Repară · Montează · Extrage · Încântă)',
    openVaultFull: 'Deschide Seiful Depozitului (120 Locuri)',
    noPending: 'Nu ai misiuni în așteptare cu',
    openMapPortals: 'Deschide Harta și Portalurile',
    checkPortals: 'Consultă Harta Portalurilor',
    reward: 'Recompensă',
    acceptQuest: 'Acceptă Misiunea',
    inProgress: 'În desfășurare...',
    turnIn: 'Predă și Revendică',
    curClass: 'Clasă curentă:',
    shopHint: 'Armele și armurile cumpărate se echipează pe modelul tău 3D.',
    closeDlg: 'Închide dialogul',
    localMap: 'Harta Locală',
    shaiyaWorld: 'Lumea Shaiya',
    dungeonsPvp: 'Temnițe & PvP',
    atlasTitle: 'Atlasul Teos · Lumile Shaiya',
    mapWord: 'Harta',
    closeMap: 'Închide harta',
    you: 'Tu',
    mobs: 'Monștri',
    npcs: 'NPC-uri',
    mapGates: 'Porți de Hartă',
    backApulune: 'Înapoi la Apulune',
    noPortalsHint: 'Folosește fila Lumea Shaiya sau Temnițe pentru a călători în altă zonă.',
    enterDot: 'Intră ·',
    tpPortal: 'Teleportează la Portal',
    luzNorthEast: 'Alianța Luminii (Teos Nord/Est)',
    furiaSouthWest: 'Uniunea Furiei (Teos Sud/Vest)',
    portalsWord: 'portaluri',
    returnStartOf: 'Înapoi la Începutul',
    travelTo: 'Călătorește la',
    dungeonsCount: 'Temnițe',
    pvpBorders: 'Granițe PvP',
    allMaps: 'Toate',
    searchPlaceholder: 'Caută hartă sau temniță...',
    dungeon3d: 'Temniță 3D',
    openField: 'Câmp Deschis',
    startBtn: 'Start',
    enterBtn: 'Intră',
    travelBtn: 'Călătorește',
    factionLabels: {
      light: 'Alianța Luminii',
      fury: 'Uniunea Furiei',
      neutral: 'Teritoriu Neutru / PvP',
      dungeon: 'Temniță Instanțiată',
    } as Record<string, string>,
  },
};

function translateQuestRewardText(text: string, lang: AppLanguage): string {
  if (lang === 'es') return text;
  if (lang === 'en') return text.replace(/\bOro\b/g, 'Gold');
  return text.replace(/\bOro\b/g, 'Aur');
}

function resolveNpcPortraitUrl(npc: NpcDef): string {
  if (npc.role === 'merchant' || npc.npcType === 1) return '/shaiya/ui/npc_face_1.png';
  if (npc.role === 'blacksmith' || npc.npcType === 3) return '/shaiya/ui/npc_face_2.png';
  if (npc.role === 'warehouse' || npc.npcType === 6) return '/shaiya/ui/npc_face_3.png';
  if (npc.role === 'guide' || npc.npcType === 2) return '/shaiya/ui/npc_face_4.png';
  return '/shaiya/ui/npc_face_0.png';
}

export const NpcDialogModal: React.FC<NpcDialogModalProps> = ({
  npc,
  quests,
  playerGold,
  playerClass,
  onAcceptQuest,
  onCompleteQuest,
  onBuyShopItem,
  onOpenPortalMap,
  onOpenBlacksmith,
  onOpenWarehouse,
  onGateKeeperTravel,
  onClose,
}) => {
  const { lang, t } = useI18n();
  const c = MODAL_COPY[lang];
  const locNpc = useMemo(() => translateNpc(npc, lang), [lang, npc]);

  const gateKeeper =
    npc.role === 'guide' || npc.npcType === 2 ? findGateKeeper(npc.npcTypeId, npc.name) : undefined;
  const validGateDests = (gateKeeper?.destinations ?? []).filter((d) => d.mapId > 0 || d.name !== 'Mapa 0');
  const [tab, setTab] = useState<'talk' | 'shop' | 'gatekeeper'>(
    npc.role === 'merchant' ? 'shop' : validGateDests.length > 0 ? 'gatekeeper' : 'talk'
  );
  const [shopCategory, setShopCategory] = useState<'all' | 'potions' | 'brebajes' | 'blacksmith' | 'gear'>('all');
  const [closeHover, setCloseHover] = useState(false);
  const npcQuests = quests.filter((q) => q.npcId === npc.id && q.status !== 'turned_in');
  const npcPortrait = resolveNpcPortraitUrl(npc);
  const filteredShopCatalog = useMemo(
    () =>
      shopCategory === 'all'
        ? SHOP_CATALOG
        : SHOP_CATALOG.filter((it) => (it.category ?? 'gear') === shopCategory),
    [shopCategory]
  );

  return (
    <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center p-2.5 bg-black/55">
      <div className="shaiya-panel w-[min(520px,95vw)] max-h-[calc(100dvh-24px)] rounded-md flex flex-col overflow-hidden shadow-[0_16px_44px_rgba(0,0,0,0.88)]">
        {/* Header with Circular GameUSA NPC Portrait + btn_close sprite */}
        <div className="shaiya-header flex items-center justify-between px-3 py-2 shrink-0 gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={npcPortrait}
              alt={locNpc.name}
              className="w-10 h-10 rounded-full border-2 border-[#d8ad4c] object-cover shadow-[0_2px_8px_rgba(0,0,0,0.9)] shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#fde68a] truncate">{locNpc.name}</div>
              <div className="text-[10.5px] text-[#cbb88c] truncate">{locNpc.title}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            onMouseEnter={() => setCloseHover(true)}
            onMouseLeave={() => setCloseHover(false)}
            className="w-[26px] h-[26px] flex items-center justify-center rounded-sm bg-no-repeat shrink-0 transition-transform active:scale-95"
            style={{
              backgroundImage: `url('/shaiya/ui/btn_close.png')`,
              backgroundSize: '200% 100%',
              backgroundPosition: closeHover ? '100% 0%' : '0% 0%',
            }}
            aria-label={c.closeDlg}
            title={c.closeDlg}
          />
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-black/45 border-b border-[#4b3d24] text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTab('talk')}
              className={`min-h-[34px] px-3 rounded-sm border font-semibold ${
                tab === 'talk'
                  ? 'bg-[#3e2f16] border-[#d8ad4c] text-[#fff2cc]'
                  : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c]'
              }`}
            >
              {t('npc.tab.quests')} ({npcQuests.length})
            </button>
            {validGateDests.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('gatekeeper')}
                className={`min-h-[34px] px-3 rounded-sm border font-semibold ${
                  tab === 'gatekeeper'
                    ? 'bg-[#2a284f] border-[#93c5fd] text-[#e0f2fe]'
                    : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c]'
                }`}
              >
                {t('npc.tab.gatekeeper')} ({validGateDests.length})
              </button>
            )}
            {npc.role === 'merchant' && (
              <>
                <button
                  type="button"
                  onClick={() => setTab('shop')}
                  className={`min-h-[34px] px-3 rounded-sm border font-semibold ${
                    tab === 'shop'
                      ? 'bg-[#3e2f16] border-[#d8ad4c] text-[#fff2cc]'
                      : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c]'
                  }`}
                >
                  {c.shopTab}
                </button>
                {onOpenBlacksmith && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBlacksmith();
                    }}
                    className="min-h-[34px] px-2.5 rounded-sm border bg-[#2b1f10] border-[#a87b33] text-[#fde68a] hover:border-[#f4c553] font-semibold"
                  >
                    {t('npc.tab.blacksmith')}
                  </button>
                )}
              </>
            )}
            {npc.role === 'blacksmith' && onOpenBlacksmith && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBlacksmith();
                }}
                className="min-h-[34px] px-3 rounded-sm border bg-[#3e2f16] border-[#d8ad4c] text-[#fff2cc] font-semibold"
              >
                {c.openForge}
              </button>
            )}
            {npc.role === 'warehouse' && onOpenWarehouse && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWarehouse();
                }}
                className="min-h-[34px] px-3 rounded-sm border bg-[#293524] border-[#86efac] text-[#ecfdf5] font-semibold"
              >
                {c.openVault}
              </button>
            )}
          </div>
          <span className="font-shaiya-num text-[11px] text-[#ffd86b]">
            {playerGold.toLocaleString()} {t('common.gold')}
          </span>
        </div>

        {/* Body */}
        <div className="shaiya-scroll overflow-y-auto p-3 space-y-3 text-xs">
          <div
            className="relative overflow-hidden rounded-sm border border-[#7c6131] p-2.5"
            style={{
              backgroundImage: `linear-gradient(rgba(16,13,9,0.82), rgba(16,13,9,0.88)), url('/shaiya/ui/talk_panel_wide.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <p className="text-[#f3ead6] leading-relaxed italic drop-shadow-[0_1px_1px_#000]">
              “{gateKeeper?.welcome ? gateKeeper.welcome.replace(/\{c\d+\}|\{\/c\}|\\n/g, ' ') : locNpc.greeting}”
            </p>
          </div>

          {tab === 'gatekeeper' ? (
            <div className="space-y-2">
              {validGateDests.map((dest) => {
                const isBlackMarket = dest.mapId === 42;
                const canAfford = playerGold >= dest.cost;
                return (
                  <div
                    key={`gk-${dest.origIdx}-${dest.mapId}`}
                    className={`shaiya-subbox p-2.5 rounded-sm flex items-center justify-between gap-2 border ${
                      isBlackMarket ? 'border-[#f59e0b]/80 bg-[#2a200f]/75' : 'border-[#6e562b]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#fde68a] truncate">
                          {translateMapName(dest.name, lang)}
                        </span>
                        <span className="text-[10px] font-shaiya-num px-1.5 py-0.5 rounded bg-black/60 text-[#93c5fd] shrink-0">
                          M{dest.mapId}
                        </span>
                        {isBlackMarket && (
                          <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-[#f59e0b]/20 text-[#fde047] border border-[#f59e0b]/60">
                            {c.blackMarket}
                          </span>
                        )}
                      </div>
                      <div className="text-[10.5px] text-[#cbb88c] mt-0.5 font-shaiya-num">
                        {c.destNum} #{dest.origIdx} · {c.coord} ({Math.round(dest.x)}, {Math.round(dest.z)})
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => {
                        onGateKeeperTravel?.(npc, dest);
                        onClose();
                      }}
                      className="min-h-[40px] px-3 rounded-sm shaiya-btn font-bold text-[11px] shrink-0 disabled:opacity-40"
                    >
                      {dest.cost === 0 ? t('common.free') : `${dest.cost.toLocaleString()} ${t('common.gold')}`}
                    </button>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPortalMap();
                }}
                className="w-full min-h-[38px] rounded-sm shaiya-btn font-semibold text-xs"
              >
                {c.worldAtlas} ({SHAIYA_MAPS.length} {c.mapsWord})
              </button>
            </div>
          ) : tab === 'talk' ? (
            <div className="space-y-2">
              {npc.role === 'blacksmith' && onOpenBlacksmith && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBlacksmith();
                  }}
                  className="w-full min-h-[42px] rounded-sm shaiya-btn font-bold text-xs"
                >
                  {c.openForgeFull}
                </button>
              )}
              {npc.role === 'warehouse' && onOpenWarehouse && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWarehouse();
                  }}
                  className="w-full min-h-[42px] rounded-sm shaiya-btn font-bold text-xs"
                >
                  {c.openVaultFull}
                </button>
              )}
              {npcQuests.length === 0 ? (
                <div className="shaiya-subbox p-3 rounded-sm text-center text-[#c7b690] space-y-2">
                  <p>{c.noPending} {locNpc.name}.</p>
                  {npc.role === 'guide' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPortalMap();
                      }}
                      className="min-h-[40px] px-4 rounded-sm shaiya-btn font-semibold text-xs"
                    >
                      {c.openMapPortals}
                    </button>
                  )}
                </div>
              ) : (
                npcQuests.map((rawQ) => {
                  const q = translateQuest(rawQ, lang);
                  const isReady = q.status === 'ready' || (q.status === 'active' && q.progress >= q.goal);
                  return (
                    <div
                      key={q.id}
                      className="shaiya-subbox p-2.5 rounded-sm space-y-2 border border-[#7c6131]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#fde68a] text-[13px] flex items-center gap-1.5 min-w-0">
                          <span
                            className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold shrink-0 ${
                              isReady
                                ? 'bg-[#14532d] text-[#86efac] border border-[#22c55e]/60'
                                : q.status === 'available'
                                  ? 'bg-[#1e3a5f] text-[#93c5fd] border border-[#60a5fa]/60'
                                  : 'bg-[#3e2f16] text-[#fde68a] border border-[#d8b057]/60'
                            }`}
                          >
                            {isReady ? '?' : q.status === 'available' ? '!' : '•'}
                          </span>
                          <span className="truncate">{q.title}</span>
                        </span>
                        <span className="font-shaiya-num text-[11px] px-1.5 py-0.5 rounded bg-black/60 text-white shrink-0">
                          {q.progress}/{q.goal}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#e0d4b8] leading-snug bg-[#14100b]/80 border border-[#3d301c] p-2 rounded-sm">
                        {q.description}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] bg-black/45 border border-[#443620] px-2 py-1 rounded-sm">
                        <img
                          src="/shaiya/ui/quest_itemslot.png"
                          alt={c.reward}
                          className="w-6 h-6 object-contain shrink-0"
                        />
                        <span className="text-[#86efac] font-medium truncate">
                          {c.reward}: {translateQuestRewardText(q.rewardText, lang)}
                        </span>
                      </div>
                      <div className="pt-0.5 flex justify-end gap-2">
                        {q.status === 'available' && (
                          <button
                            type="button"
                            onClick={() => onAcceptQuest(q.id)}
                            style={{
                              backgroundImage: `url('/shaiya/ui/btn_blue.png')`,
                              backgroundSize: '100% 100%',
                            }}
                            className="min-h-[36px] px-4 rounded-sm border border-[#5a7ec2] text-[#f5efe0] font-bold text-xs hover:brightness-115 active:scale-95"
                          >
                            {c.acceptQuest}
                          </button>
                        )}
                        {q.status === 'active' && !isReady && (
                          <span className="px-3 py-1.5 rounded-sm bg-black/55 border border-[#5b4827] text-[11px] text-[#d4c49f]">
                            {c.inProgress}
                          </span>
                        )}
                        {isReady && (
                          <button
                            type="button"
                            onClick={() => onCompleteQuest(q.id)}
                            className="min-h-[36px] px-4 rounded-sm bg-gradient-to-b from-[#2f855a] to-[#1e563b] border border-[#68d391] text-white font-bold text-xs hover:brightness-110 active:scale-95"
                          >
                            {c.turnIn}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {npc.role === 'guide' && npcQuests.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortalMap();
                  }}
                  className="w-full min-h-[40px] rounded-sm shaiya-btn font-semibold text-xs"
                >
                  {c.checkPortals}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 shaiya-subbox px-2 py-1.5 rounded-sm border border-[#6e562b]">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-6 h-6 inline-block shrink-0 bg-no-repeat rounded-[2px]"
                    style={{
                      backgroundImage: `url('/shaiya/ui/dock_mall.png')`,
                      backgroundSize: 'contain',
                      backgroundPosition: 'center',
                    }}
                  />
                  <span className="text-[11px] text-[#cbb88c] truncate">
                    {c.curClass} <span className="text-[#fde68a] font-semibold">{translateClassName(playerClass, lang)}</span>
                  </span>
                </div>
                <span className="text-[10px] text-[#93c5fd] hidden sm:inline">{c.shopHint}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: 'all', es: 'Todo', en: 'All', ro: 'Tot' },
                    { id: 'potions', es: 'Pociones', en: 'Potions', ro: 'Poțiuni' },
                    { id: 'brebajes', es: 'Brebajes', en: 'Nostrums', ro: 'Elixire' },
                    { id: 'blacksmith', es: 'Lapis / Herrería', en: 'Lapis / Smith', ro: 'Lapis / Fierar' },
                    { id: 'gear', es: 'Equipo 3D', en: '3D Gear', ro: 'Echipament' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setShopCategory(cat.id)}
                    className={`px-2 py-1 rounded-sm border text-[10.5px] font-semibold ${
                      shopCategory === cat.id
                        ? 'bg-[#3e2f16] border-[#ebc262] text-[#fff2cc]'
                        : 'bg-[#17130f] border-[#4b3c23] text-[#cbb88c] hover:text-white'
                    }`}
                  >
                    {lang === 'en' ? cat.en : lang === 'ro' ? cat.ro : cat.es}
                  </button>
                ))}
              </div>
              {filteredShopCatalog.map((item) => {
                const canAfford = playerGold >= item.price;
                return (
                  <div
                    key={item.id}
                    className="shaiya-subbox p-2 rounded-sm flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-8 h-8 rounded-sm border border-[#725a30] bg-[#16110b] flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                        <ItemSpriteIcon
                          sheet={item.spriteSheet}
                          cell={item.spriteCell}
                          accent={item.accent}
                        />
                        {(item.qty ?? 1) > 1 && (
                          <span className="absolute -bottom-0.5 right-0.5 text-[8.5px] font-bold font-shaiya-num text-[#ffd66b] drop-shadow-[0_1px_1px_#000]">
                            x{item.qty}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-[#f5ecd8] truncate">
                          {translateItemName(item.name, lang)}
                        </div>
                        <div className="text-[10.5px] text-[#bfb08e] truncate">
                          {translateItemDescription(item.description, lang)}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyShopItem(item)}
                      className="min-h-[38px] px-3 rounded-sm shaiya-btn font-bold text-[11px] shrink-0 disabled:opacity-40"
                    >
                      {item.price.toLocaleString()} {t('common.gold')}
                    </button>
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

interface WorldMapPortalModalProps {
  open: boolean;
  mapId?: number;
  playerFaction?: 'luz' | 'furia';
  minimapUrl?: string;
  hHalf: number;
  playerPos: { x: number; z: number; yaw?: number };
  markers?: MinimapMarker[];
  activePortalId?: string | null;
  onTeleport: (portal: PortalDef) => void;
  onTravelMap?: (destMapId: number, destX?: number, destZ?: number, label?: string) => void;
  onClose: () => void;
}

export const WorldMapPortalModal: React.FC<WorldMapPortalModalProps> = ({
  open,
  mapId = 1,
  playerFaction = 'luz',
  minimapUrl,
  hHalf,
  playerPos,
  markers = [],
  activePortalId,
  onTeleport,
  onTravelMap,
  onClose,
}) => {
  const { lang, t } = useI18n();
  const c = MODAL_COPY[lang];

  const mapCfg = getMapConfig(mapId);
  const mapPortals = useMemo(() => getPortalsForMap(mapId), [mapId]);
  const mapNpcs = useMemo(() => getNpcsForMap(mapId), [mapId]);

  const [tab, setTab] = useState<'local' | 'world' | 'dungeons'>('local');
  const [selectedId, setSelectedId] = useState<string>(
    activePortalId || mapPortals[0]?.id || ''
  );
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [worldSide, setWorldSide] = useState<'luz' | 'furia'>(playerFaction);
  const [selectedWorldMapId, setSelectedWorldMapId] = useState<number>(mapId);
  const [directoryFilter, setDirectoryFilter] = useState<'dungeon' | 'pvp' | 'all'>('dungeon');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    setSelectedId((prev) => {
      if (activePortalId && mapPortals.some((p) => p.id === activePortalId)) {
        return activePortalId;
      }
      if (prev && mapPortals.some((p) => p.id === prev)) {
        return prev;
      }
      return mapPortals[0]?.id || '';
    });
    setSelectedWorldMapId(mapId);
  }, [open, mapId, activePortalId, mapPortals]);

  useEffect(() => {
    setWorldSide(playerFaction);
  }, [playerFaction]);

  const worldPinMaps = useMemo(
    () =>
      SHAIYA_MAPS.filter((m) =>
        worldSide === 'luz' ? m.wpLight !== null : m.wpDark !== null
      ),
    [worldSide]
  );

  const directoryMaps = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SHAIYA_MAPS.filter((m) => {
      if (directoryFilter === 'dungeon' && m.kind !== 'dungeon') return false;
      if (directoryFilter === 'pvp' && m.bgm !== 'pvp' && m.faction !== 'neutral') return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        translateMapName(m.name, lang).toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q) ||
        translateMapRegion(m.region, lang).toLowerCase().includes(q) ||
        String(m.id).includes(q)
      );
    });
  }, [directoryFilter, lang, searchTerm]);

  if (!open) return null;

  const rawSelectedPortal =
    mapPortals.find((p) => p.id === selectedId) ?? mapPortals[0] ?? null;
  const selectedPortal = rawSelectedPortal ? translatePortal(rawSelectedPortal, lang) : null;

  const selectedWorldMap =
    SHAIYA_MAPS_BY_ID[selectedWorldMapId] ?? worldPinMaps[0] ?? mapCfg;

  const effectiveHalf = Math.max(32, hHalf || mapCfg.hHalf);
  const normX = (x: number) =>
    Math.max(0.02, Math.min(0.98, (x + effectiveHalf) / (2 * effectiveHalf)));
  const normY = (z: number) =>
    Math.max(0.02, Math.min(0.98, 1 - (z + effectiveHalf) / (2 * effectiveHalf)));

  const toPct = (x: number, z: number) => ({
    left: `${normX(x) * 100}%`,
    top: `${normY(z) * 100}%`,
  });

  const pNormX = normX(playerPos.x);
  const pNormY = normY(playerPos.z);
  const playerPct = { left: `${pNormX * 100}%`, top: `${pNormY * 100}%` };
  const playerDeg = ((playerPos.yaw ?? 0) * 180) / Math.PI;

  const clampShift = (posNorm: number) => {
    const raw = (0.5 - posNorm) * mapZoom;
    const maxShift = (mapZoom - 1) * 0.5;
    return Math.max(-maxShift, Math.min(maxShift, raw)) * 100;
  };
  const panX = mapZoom > 1 ? clampShift(pNormX) : 0;
  const panY = mapZoom > 1 ? clampShift(pNormY) : 0;

  const mobMarkers = markers.filter((m) => m.kind === 'mob');
  const partyMarkers = markers.filter((m) => m.kind === 'party');
  const allyMarkers = markers.filter((m) => m.kind === 'ally');
  const enemyMarkers = markers.filter((m) => m.kind === 'enemy');

  const handlePortalTravelClick = (portal: PortalDef) => {
    onTeleport(portal);
    onClose();
  };

  return (
    <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center p-2 bg-black/70">
      <div className="shaiya-panel w-[min(820px,96vw)] max-h-[calc(100dvh-20px)] rounded-md flex flex-col overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,0.92)]">
        {/* Header */}
        <div className="shaiya-header flex items-center justify-between px-3 py-1.5 sm:py-2 shrink-0 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[#facc15] text-sm shrink-0">✦</span>
            <h2 className="font-shaiya-title text-xs sm:text-sm font-bold text-[#f6d57a] tracking-wide truncate">
              {tab === 'local'
                ? `${translateMapName(mapCfg.name, lang)} · ${c.mapWord} ${mapCfg.id} (${Math.round(playerPos.x + effectiveHalf)}, ${Math.round(playerPos.z + effectiveHalf)})`
                : tab === 'world'
                ? c.atlasTitle
                : c.dungeonsPvp}
            </h2>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {tab === 'local' && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setMapZoom((z) => (z >= 3.5 ? 1 : Number((z + 0.75).toFixed(2))))
                  }
                  className="h-7 px-2 rounded bg-[#2b2217] border border-[#8e6f38] text-[10.5px] font-semibold text-[#ffe17d] hover:border-[#f4c553]"
                >
                  Zoom {mapZoom.toFixed(1)}×
                </button>
                {mapZoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setMapZoom(1)}
                    className="h-7 px-2 rounded bg-[#1d1710] border border-[#6e562b] text-[10.5px] text-[#e5d5b0]"
                  >
                    1×
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-sm text-base font-bold text-[#e5cb84] hover:bg-[#5c2520]"
              aria-label={c.closeMap}
            >
              ×
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 border-b border-[#5a4726] bg-[#14100b] shrink-0">
          <button
            type="button"
            onClick={() => setTab('local')}
            className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              tab === 'local'
                ? 'border-[#f4c553] bg-[#2a2013] text-[#fde68a]'
                : 'border-transparent text-[#a39475] hover:text-[#e5d5b0]'
            }`}
          >
            {c.localMap} ({mapPortals.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('world')}
            className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              tab === 'world'
                ? 'border-[#f4c553] bg-[#2a2013] text-[#fde68a]'
                : 'border-transparent text-[#a39475] hover:text-[#e5d5b0]'
            }`}
          >
            {c.shaiyaWorld}
          </button>
          <button
            type="button"
            onClick={() => setTab('dungeons')}
            className={`py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              tab === 'dungeons'
                ? 'border-[#f4c553] bg-[#2a2013] text-[#fde68a]'
                : 'border-transparent text-[#a39475] hover:text-[#e5d5b0]'
            }`}
          >
            {c.dungeonsPvp}
          </button>
        </div>

        {/* TAB 1: LOCAL MAP & PORTALS */}
        {tab === 'local' && (
          <div className="grid grid-cols-1 min-[560px]:grid-cols-12 gap-2.5 sm:gap-3 p-2.5 sm:p-3 overflow-y-auto shaiya-scroll">
            <div className="min-[560px]:col-span-6 md:col-span-7 flex flex-col gap-1.5">
              <div className="relative w-full aspect-square max-h-[45dvh] min-[560px]:max-h-[calc(100dvh-138px)] md:max-h-[430px] rounded border-2 border-[#7c6131] bg-[#161b12] overflow-hidden select-none">
                <div
                  className="absolute inset-0 transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate(${panX}%, ${panY}%) scale(${mapZoom})`,
                    transformOrigin: 'center center',
                  }}
                >
                  {minimapUrl && (
                    <img
                      src={minimapUrl}
                      alt={translateMapName(mapCfg.name, lang)}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {mobMarkers.map((m) => {
                    const pos = toPct(m.x, m.z);
                    return (
                      <div
                        key={`mob-${m.id}`}
                        style={{ left: pos.left, top: pos.top }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#ef4444] border border-black/80 pointer-events-none"
                      />
                    );
                  })}

                  {partyMarkers.map((m) => {
                    const pos = toPct(m.x, m.z);
                    return (
                      <div
                        key={`party-${m.id}`}
                        title={`${t('chat.channel.grupo')}: ${m.name}`}
                        style={{ left: pos.left, top: pos.top }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#4ade80] border border-[#052e16] shadow pointer-events-none"
                      />
                    );
                  })}

                  {allyMarkers.map((m) => {
                    const pos = toPct(m.x, m.z);
                    return (
                      <div
                        key={`ally-${m.id}`}
                        title={m.name}
                        style={{ left: pos.left, top: pos.top }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#60a5fa] border border-[#082f49] shadow pointer-events-none"
                      />
                    );
                  })}

                  {enemyMarkers.map((m) => {
                    const pos = toPct(m.x, m.z);
                    return (
                      <div
                        key={`enemy-${m.id}`}
                        title={m.name}
                        style={{ left: pos.left, top: pos.top }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#f43f5e] border border-[#fef08a] shadow pointer-events-none"
                      />
                    );
                  })}

                  {mapNpcs.map((rawNpc) => {
                    const npc = translateNpc(rawNpc, lang);
                    const pos = toPct(npc.x, npc.z);
                    return (
                      <div
                        key={npc.id}
                        style={{ left: pos.left, top: pos.top }}
                        title={`${npc.name} ${npc.title}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#38bdf8] border border-black shadow pointer-events-none"
                      />
                    );
                  })}

                  {mapPortals.map((rawPortal) => {
                    const portal = translatePortal(rawPortal, lang);
                    const pos = toPct(portal.x, portal.z);
                    const isSel = selectedPortal?.id === portal.id;
                    const isCrossMap = portal.destMapId != null && portal.destMapId !== mapId;
                    return (
                      <button
                        key={portal.id}
                        type="button"
                        onClick={() => setSelectedId(portal.id)}
                        style={{ left: pos.left, top: pos.top }}
                        title={`${portal.name} (${portal.levelRange})`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-transform ${
                          isSel
                            ? 'w-7 h-7 bg-[#9333ea]/95 border-2 border-[#fde68a] scale-110 z-20 shadow-[0_0_14px_#c084fc]'
                            : isCrossMap
                            ? 'w-5.5 h-5.5 bg-[#0284c7]/90 border border-[#bae6fd] hover:scale-110 z-10'
                            : 'w-5 h-5 bg-[#6b21a8]/85 border border-[#e9d5ff] hover:scale-110 z-10'
                        }`}
                      >
                        <span className="text-[10px] text-white font-bold">✦</span>
                      </button>
                    );
                  })}

                  <div
                    style={{ left: playerPct.left, top: playerPct.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex flex-col items-center"
                  >
                    <span className="absolute w-8 h-8 -top-2 rounded-full bg-[#facc15]/25 border border-[#fde047]/80 animate-ping" />
                    <svg
                      viewBox="-10 -10 20 20"
                      className="w-5 h-5 drop-shadow-[0_1px_3px_rgba(0,0,0,1)]"
                      style={{ transform: `rotate(${playerDeg}deg)` }}
                    >
                      <polygon
                        points="0,-8 6,6 0,3 -6,6"
                        fill="#fde047"
                        stroke="#1c1406"
                        strokeWidth="1.6"
                      />
                    </svg>
                    <span className="mt-0.5 px-1 py-0 rounded bg-black/80 border border-[#facc15]/80 text-[8.5px] font-bold text-[#fde047] whitespace-nowrap">
                      {c.you}
                    </span>
                  </div>
                </div>

                <div className="absolute top-1.5 right-1.5 flex flex-col gap-1 z-30">
                  <button
                    type="button"
                    onClick={() =>
                      setMapZoom((z) => Math.min(4, Number((z + 0.75).toFixed(2))))
                    }
                    className="w-7 h-7 rounded bg-black/80 border border-[#8e6f38] text-sm font-bold text-[#ffe17d] flex items-center justify-center"
                    title="+"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMapZoom((z) => Math.max(1, Number((z - 0.75).toFixed(2))))
                    }
                    className="w-7 h-7 rounded bg-black/80 border border-[#8e6f38] text-sm font-bold text-[#ffe17d] flex items-center justify-center"
                    title="-"
                  >
                    –
                  </button>
                </div>

                <div className="absolute bottom-1.5 left-1.5 right-1.5 flex flex-wrap gap-2 bg-black/75 px-2 py-1 rounded text-[10px] text-[#e7d8b5] z-30">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#facc15]" /> {c.you}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#ef4444]" /> {c.mobs}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#38bdf8]" /> {c.npcs}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] border border-white" /> {c.mapGates}
                  </span>
                </div>
              </div>
            </div>

            <div className="min-[560px]:col-span-6 md:col-span-5 flex flex-col justify-between gap-2 text-xs">
              <div className="shaiya-subbox px-2.5 py-1.5 rounded-sm flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#fde68a] truncate">
                    {translateMapRegion(mapCfg.region, lang)}
                  </div>
                  <div className="text-[10px] text-[#cbb88c]">
                    {c.factionLabels[mapCfg.faction]} · {t('common.levelShort')} {mapCfg.levelRange}
                  </div>
                </div>
                {mapId !== 1 && onTravelMap && (
                  <button
                    type="button"
                    onClick={() => {
                      onTravelMap(1, -205, 510, 'Erina (Bosque Ráfaga)');
                      onClose();
                    }}
                    className="px-2 py-1 rounded-sm bg-[#2b2217] border border-[#8e6f38] text-[10px] font-bold text-[#fde68a] hover:border-[#f4c553] shrink-0"
                  >
                    {c.backApulune}
                  </button>
                )}
              </div>

              <div className="space-y-1.5 max-h-[160px] min-[560px]:max-h-[calc(100dvh-285px)] md:max-h-[215px] overflow-y-auto shaiya-scroll pr-0.5">
                {mapPortals.map((rawPortal) => {
                  const portal = translatePortal(rawPortal, lang);
                  const isSel = selectedPortal?.id === portal.id;
                  const isCross = portal.destMapId != null && portal.destMapId !== mapId;
                  return (
                    <button
                      key={portal.id}
                      type="button"
                      onClick={() => setSelectedId(portal.id)}
                      className={`w-full text-left p-2 rounded-sm border transition-colors min-h-[42px] ${
                        isSel
                          ? 'bg-[#36294a]/90 border-[#c084fc] text-white'
                          : 'bg-black/55 border-[#5a4726] text-[#d6c59f] hover:border-[#9e7c3e]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#fde68a] truncate">
                          {isCross ? '⛩ ' : '✦ '}
                          {portal.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-[#d8b4fe] shrink-0">
                          {portal.levelRange}
                        </span>
                      </div>
                      <div className="text-[10.5px] opacity-85 truncate">{portal.region}</div>
                    </button>
                  );
                })}
                {mapPortals.length === 0 && (
                  <div className="text-[11px] text-[#a39475] p-3 text-center border border-[#3d3019] rounded">
                    {c.noPortalsHint}
                  </div>
                )}
              </div>

              {selectedPortal && rawSelectedPortal && (
                <div className="shaiya-subbox p-2.5 rounded-sm space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#e9d5ff] truncate">
                      {selectedPortal.name}
                    </span>
                    <span className="font-shaiya-num text-[10.5px] text-[#cbb88c] shrink-0">
                      {Math.round(selectedPortal.x + effectiveHalf)},{' '}
                      {Math.round(selectedPortal.z + effectiveHalf)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#d8cbb0] leading-snug">
                    {selectedPortal.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handlePortalTravelClick(rawSelectedPortal)}
                    className="w-full min-h-[42px] mt-1 rounded-sm shaiya-btn font-shaiya-title font-bold text-xs uppercase tracking-wider"
                  >
                    {selectedPortal.destMapId != null && selectedPortal.destMapId !== mapId
                      ? `${c.enterDot} ${selectedPortal.name}`
                      : c.tpPortal}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: WORLD ATLAS (LIGHT / DARK) */}
        {tab === 'world' && (
          <div className="grid grid-cols-1 min-[580px]:grid-cols-12 gap-2.5 p-2.5 sm:p-3 overflow-y-auto shaiya-scroll">
            <div className="min-[580px]:col-span-7 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWorldSide('luz')}
                  className={`flex-1 py-1.5 px-2 rounded-sm border text-[11px] font-bold transition-colors ${
                    worldSide === 'luz'
                      ? 'bg-[#2a3b4c] border-[#7dd3fc] text-[#e0f2fe]'
                      : 'bg-black/50 border-[#5a4726] text-[#cbb88c]'
                  }`}
                >
                  {c.luzNorthEast}
                </button>
                <button
                  type="button"
                  onClick={() => setWorldSide('furia')}
                  className={`flex-1 py-1.5 px-2 rounded-sm border text-[11px] font-bold transition-colors ${
                    worldSide === 'furia'
                      ? 'bg-[#461e1e] border-[#f87171] text-[#fee2e2]'
                      : 'bg-black/50 border-[#5a4726] text-[#cbb88c]'
                  }`}
                >
                  {c.furiaSouthWest}
                </button>
              </div>

              <div className="relative w-full aspect-[5/4] rounded border-2 border-[#7c6131] bg-[#1a140c] overflow-hidden select-none">
                <img
                  src={
                    worldSide === 'luz'
                      ? '/shaiya/worldmap_light.webp'
                      : '/shaiya/worldmap_dark.webp'
                  }
                  alt={worldSide === 'luz' ? c.luzNorthEast : c.furiaSouthWest}
                  className="w-full h-full object-fill"
                />

                {worldPinMaps.map((m) => {
                  const wp = worldSide === 'luz' ? m.wpLight : m.wpDark;
                  if (!wp) return null;
                  const isCurrent = m.id === mapId;
                  const isSel = m.id === selectedWorldMap.id;
                  const isDun = m.kind === 'dungeon';
                  const isPvp = m.bgm === 'pvp';
                  return (
                    <button
                      key={`wp-${worldSide}-${m.id}`}
                      type="button"
                      onClick={() => setSelectedWorldMapId(m.id)}
                      style={{ left: `${wp[0]}%`, top: `${wp[1]}%` }}
                      title={`${translateMapName(m.name, lang)} (${m.levelRange})`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-transform ${
                        isSel
                          ? 'w-6 h-6 bg-[#f59e0b] border-2 border-white scale-115 z-30 shadow-[0_0_12px_#fde047]'
                          : isCurrent
                          ? 'w-5 h-5 bg-[#22c55e] border-2 border-white z-20'
                          : isDun
                          ? 'w-4 h-4 bg-[#9333ea]/90 border border-[#f3e8ff] hover:scale-125 z-10'
                          : isPvp
                          ? 'w-4 h-4 bg-[#dc2626]/90 border border-[#fecaca] hover:scale-125 z-10'
                          : 'w-4 h-4 bg-[#0284c7]/90 border border-[#e0f2fe] hover:scale-125 z-10'
                      }`}
                    >
                      <span className="text-[8px] font-bold text-white leading-none">
                        {isDun ? 'D' : isPvp ? '⚔' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-[580px]:col-span-5 flex flex-col justify-between gap-2 text-xs">
              <div className="space-y-1 max-h-[190px] min-[580px]:max-h-[250px] overflow-y-auto shaiya-scroll pr-0.5">
                {worldPinMaps.map((m) => {
                  const isSel = m.id === selectedWorldMap.id;
                  const isCurrent = m.id === mapId;
                  return (
                    <button
                      key={`wlist-${m.id}`}
                      type="button"
                      onClick={() => setSelectedWorldMapId(m.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-sm border transition-colors ${
                        isSel
                          ? 'bg-[#2f2414] border-[#f4c553] text-[#fffbeb]'
                          : 'bg-black/55 border-[#4e3e22] text-[#d6c59f] hover:border-[#8e6f38]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold truncate">
                          {isCurrent ? '● ' : ''}
                          {translateMapName(m.name, lang)}
                        </span>
                        <span className="text-[10px] text-[#f6d57a] shrink-0">
                          {m.levelRange}
                        </span>
                      </div>
                      <div className="text-[10px] opacity-80 truncate">
                        {translateMapRegion(m.region, lang)}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="shaiya-subbox p-2.5 rounded-sm space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#fde68a] truncate">
                    {translateMapName(selectedWorldMap.name, lang)}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-[#cbb88c] shrink-0">
                    {c.mapWord} {selectedWorldMap.id}
                  </span>
                </div>
                <div className="text-[10.5px] text-[#cbb88c]">
                  {c.factionLabels[selectedWorldMap.faction]} · {t('common.levelShort')} {selectedWorldMap.levelRange}
                </div>
                <div className="text-[10.5px] text-[#e5d5b0]">
                  {translateMapRegion(selectedWorldMap.region, lang)} · {selectedWorldMap.portals.length} {c.portalsWord} ·{' '}
                  {selectedWorldMap.npcs.length} {c.npcs}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onTravelMap?.(
                      selectedWorldMap.id,
                      selectedWorldMap.spawnX,
                      selectedWorldMap.spawnZ,
                      selectedWorldMap.name
                    );
                    onClose();
                  }}
                  className="w-full min-h-[42px] mt-1 rounded-sm shaiya-btn font-shaiya-title font-bold text-xs uppercase tracking-wider"
                >
                  {selectedWorldMap.id === mapId
                    ? `${c.returnStartOf} ${translateMapName(selectedWorldMap.name, lang)}`
                    : `${c.travelTo} ${translateMapName(selectedWorldMap.name, lang)}`}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DUNGEONS & PVP DIRECTORY */}
        {tab === 'dungeons' && (
          <div className="flex flex-col gap-2.5 p-2.5 sm:p-3 overflow-y-auto shaiya-scroll">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDirectoryFilter('dungeon')}
                className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-bold ${
                  directoryFilter === 'dungeon'
                    ? 'bg-[#36294a] border-[#c084fc] text-white'
                    : 'bg-black/55 border-[#5a4726] text-[#cbb88c]'
                }`}
              >
                {c.dungeonsCount} ({SHAIYA_MAPS.filter((m) => m.kind === 'dungeon').length})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter('pvp')}
                className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-bold ${
                  directoryFilter === 'pvp'
                    ? 'bg-[#461e1e] border-[#f87171] text-[#fee2e2]'
                    : 'bg-black/55 border-[#5a4726] text-[#cbb88c]'
                }`}
              >
                {c.pvpBorders}
              </button>
              <button
                type="button"
                onClick={() => setDirectoryFilter('all')}
                className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-bold ${
                  directoryFilter === 'all'
                    ? 'bg-[#2a2013] border-[#f4c553] text-[#fde68a]'
                    : 'bg-black/55 border-[#5a4726] text-[#cbb88c]'
                }`}
              >
                {c.allMaps} ({SHAIYA_MAPS.length})
              </button>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={c.searchPlaceholder}
                className="flex-1 min-w-[160px] h-8 px-2.5 rounded-sm bg-black/70 border border-[#5a4726] text-xs text-[#f3e5c8] placeholder:text-[#7c6e53] focus:outline-none focus:border-[#f4c553]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[54dvh] overflow-y-auto shaiya-scroll pr-0.5">
              {directoryMaps.map((m) => {
                const isCurrent = m.id === mapId;
                return (
                  <div
                    key={`dir-${m.id}`}
                    className={`p-2.5 rounded-sm border flex items-center justify-between gap-2.5 ${
                      isCurrent
                        ? 'bg-[#242a1a]/90 border-[#4ade80]'
                        : 'bg-black/60 border-[#5a4726]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-shaiya-num px-1.5 py-0.5 rounded bg-[#1d1710] border border-[#6e562b] text-[#f6d57a] shrink-0">
                          M{m.id}
                        </span>
                        <span className="font-bold text-xs text-[#fde68a] truncate">
                          {translateMapName(m.name, lang)}
                        </span>
                      </div>
                      <div className="text-[10.5px] text-[#cbb88c] truncate mt-0.5">
                        {translateMapRegion(m.region, lang)}
                      </div>
                      <div className="text-[10px] text-[#9e8e6e] mt-0.5">
                        {m.kind === 'dungeon' ? c.dungeon3d : c.openField} · {t('common.levelShort')}{' '}
                        {m.levelRange} · {m.portals.length} {c.portalsWord}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onTravelMap?.(m.id, m.spawnX, m.spawnZ, m.name);
                        onClose();
                      }}
                      className="min-h-[38px] px-3 rounded-sm shaiya-btn font-bold text-[11px] shrink-0"
                    >
                      {isCurrent ? c.startBtn : m.kind === 'dungeon' ? c.enterBtn : c.travelBtn}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
