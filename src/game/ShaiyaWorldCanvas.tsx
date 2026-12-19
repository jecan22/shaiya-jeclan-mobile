import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sfx } from '../audio/sfx';
import { ServerNpcState, shaiyaClient } from '../net/shaiyaClient';
import { loadShaiyaEndpoint } from '../net/shaiyaConfig';
import { FloatingJoystickState, FloatingJoystickWheel } from '../components/TouchOverlay';
import {
  armorPartNeedsRemap,
  ArmorSlotId,
  ArmorSlots,
  attackPrefixFor,
  ChrEntityInstance,
  ChrModelData,
  loadArmorPiece,
  loadChrModel,
  loadWeaponModel,
  readyClipFor,
  remapArmorPartToModel,
  WeaponModelData,
} from '../shaiya/chrLoader';
import { buildGlbCostumeInstance, GlbCostumeInstance } from '../shaiya/glbCostumeLoader';
import { ensureSharedGlbBuffer, getCustomGlbBuffer } from '../shaiya/glbCostumeStore';
import { loadShaiyaDungeon, ShaiyaDungeonData } from '../shaiya/dungeonLoader';
import { FX_KIND, loadShaiyaEffects, ShaiyaEffectsWorld } from '../shaiya/effectLoader';
import {
  EftRuntimePlayer,
  loadEftPack,
  resolveSkillEftPair,
  type SkillEftPair,
} from '../shaiya/eftPlayer';
import { SkfxRuntimePlayer, loadSkfxPack } from '../shaiya/skfxPlayer';
import { createDropModelLibrary, type BuiltDropVisual } from '../shaiya/dropModels';
import { MAP_ENV_FX } from '../shaiya/mapEnvFx';
import {
  getMapConfig,
  getNpcsForMap,
  getPortalsForMap,
  isFreePvpArenaMap,
  NpcDef,
  PortalDef,
} from '../shaiya/npcPortalData';
import { lookupNpcByType } from '../shaiya/npcQuestCatalog';
import { loadShaiyaObjects, ShaiyaObjectsWorld } from '../shaiya/objectLoader';
import { loadMapSpawns, MapSpawnsIndex, MOB_MODEL_URLS, MobModelKey } from '../shaiya/spawnLoader';
import { GroundDropEntity } from '../shaiya/mobDrops';
import { loadShaiyaTerrain, ShaiyaTerrainData } from '../shaiya/terrainLoader';
import {
  applyWingsAttachmentTransform,
  computeMountRiderPlacement,
  disposeThreeGroup,
  getCostumeArmorSpec,
  getMountElementColor,
  MOUNT_SPECS,
  PET_SPECS,
  WINGS_SPECS,
} from '../shaiya/cosmetics3d';
import {
  ArmorTier,
  CharacterPrefix,
  CostumeId,
  CustomGlbCostumeMeta,
  EmoteId,
  FactionId,
  MinimapMarker,
  MountId,
  PetId,
  ProjectedDropTag,
  ProjectedMobTag,
  ProjectedNpcTag,
  ProjectedPortalTag,
  QuestEntry,
  WingsId,
} from '../types/shaiya';
import { PlayerNetState, ProjectedRemotePlayerTag } from '../types/pvp';
import { getStoredLanguage } from '../i18n/I18nContext';
import { translateMapName } from '../i18n/gameEntities';
import { formatUiText } from '../i18n/uiStrings';

export interface AttackRequest {
  skillId: string;
  skillName?: string;
  damage: number;
  accent: string;
  rangeMeters: number;
  attackStyle: 'melee' | 'arrow' | 'magic';
}

export interface AutoCombatSnapshot {
  busy: boolean;
  manualMoving: boolean;
  sitting: boolean;
  swimming: boolean;
  playerX: number;
  playerZ: number;
  selectedMobAlive: boolean;
  selectedMobDist: number | null;
}

export interface WorldActionBridge {
  triggerAttack: (req: AttackRequest) => void;
  playPvpHitFx: (params: {
    attackerId: string;
    targetId: string;
    damage: number;
    style: 'melee' | 'arrow' | 'magic';
    skillId: string;
    accent?: string;
    isLocalAttacker: boolean;
    isLocalTarget: boolean;
    killed: boolean;
  }) => void;
  spawnHealEffect: (amount: number, skillId?: string) => void;
  playAllyHealFx?: (params: {
    targetId: string;
    amount: number;
    isLocalTarget: boolean;
  }) => void;
  spawnBuffEffect: (skillName: string, accent: string, skillId?: string) => void;
  toggleSit: () => void;
  triggerEmote: (emote: EmoteId) => void;
  jump: () => void;
  selectNearestMob: () => void;
  selectNearestMobWithin?: (
    radiusMeters: number,
    anchor?: { x: number; z: number } | null
  ) => boolean;
  walkTowardPoint?: (x: number, z: number) => void;
  getAutoCombatSnapshot?: () => AutoCombatSnapshot;
  teleportTo: (x: number, z: number, destMapId?: number) => void;
  pickupNearestDrop?: () => void;
  setServerNpcs?: (npcs: ServerNpcState[]) => void;
}

export interface PlayerAppearance {
  prefix: CharacterPrefix;
  weaponUrl: string;
  weaponClass: string;
  shieldUrl?: string;
  armorTier?: ArmorTier;
  helmetEnabled?: boolean;
  petId?: PetId | null;
  wingsId?: WingsId | null;
  costumeId?: CostumeId | null;
  customGlbCostume?: CustomGlbCostumeMeta | null;
  mountId?: MountId | null;
  mounted?: boolean;
  weaponEnchantLevel?: number;
}

interface ShaiyaWorldCanvasProps {
  started: boolean;
  dead?: boolean;
  mapId?: number;
  arrivalTrigger?: { x?: number; z?: number; seq: number } | null;
  joystickRef: React.MutableRefObject<{ x: number; y: number }>;
  floatingJoystickEnabled?: boolean;
  selectedMobId: number | null;
  remotePlayers?: PlayerNetState[];
  selectedRemotePlayerId?: string | null;
  activeDuelOpponentId?: string | null;
  partyMemberIds?: string[];
  localFaction?: FactionId;
  cameraSensitivity: number;
  resolutionScale?: number;
  moveSpeedMult?: number;
  appearance: PlayerAppearance;
  quests: QuestEntry[];
  onSelectMob: (mobId: number | null) => void;
  onSelectRemotePlayer?: (playerId: string | null) => void;
  onSelectNpc: (npc: NpcDef) => void;
  onOpenPortal: (portal: PortalDef) => void;
  onRequestMapTravel?: (destMapId: number, destX?: number, destZ?: number, label?: string) => void;
  onPlayerLocationTick?: (x: number, z: number) => void;
  onPlayerMove?: (x: number, y: number, z: number, yaw: number, anim?: PlayerNetState['anim'], force?: boolean) => void;
  onProjectedTags: (tags: ProjectedMobTag[]) => void;
  onProjectedRemotePlayers?: (tags: ProjectedRemotePlayerTag[]) => void;
  onProjectedWorldMarkers?: (npcs: ProjectedNpcTag[], portals: ProjectedPortalTag[]) => void;
  onMinimapUpdate: (player: { x: number; z: number; yaw: number }, markers: MinimapMarker[]) => void;
  onMinimapReady?: (url: string, hHalf: number) => void;
  onSwimStateChange?: (swimming: boolean) => void;
  onAutoDismount?: () => void;
  onEmoteFeedback?: (text: string) => void;
  autoMoveMode?: 'none' | 'walk' | 'run';
  onCancelAutoMove?: () => void;
  onPvpAttackDispatch?: (targetId: string, req: AttackRequest) => void;
  groundDrops?: GroundDropEntity[];
  onPickupDrop?: (drop: GroundDropEntity) => void;
  onProjectedDrops?: (drops: ProjectedDropTag[]) => void;
  playerName?: string;
  playerLevel?: number;
  playerHp?: number;
  playerMaxHp?: number;
  onCombatEvent: (ev: {
    type: 'hit' | 'kill' | 'miss' | 'no_target' | 'hurt';
    mobId?: number;
    mobName?: string;
    mobLevel?: number;
    modelName?: string;
    mobX?: number;
    mobZ?: number;
    isBoss?: boolean;
    isDungeon?: boolean;
    damage?: number;
    expGain?: number;
    goldGain?: number;
  }) => void;
  bridgeRef: React.MutableRefObject<WorldActionBridge | null>;
}

interface ActiveMob {
  id: number;
  name: string;
  level: number;
  modelKey: MobModelKey;
  modelName: string;
  passive: boolean;
  isBoss?: boolean;
  homeX: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  tx: number;
  tz: number;
  facing: number;
  hp: number;
  maxHp: number;
  deadUntil: number;
  deadStart: number;
  hitFlashUntil: number;
  atkUntil: number;
  atkStart: number;
  atkCount: number;
  aggro: boolean;
  wanderWait: number;
  nextMeleeAt: number;
  animTime: number;
  scale: number;
  tint: [number, number, number];
  groundOffset: number;
  entity: ChrEntityInstance;
}

interface ActiveNpc {
  def: NpcDef;
  entity: ChrEntityInstance;
  modelUrl: string;
}

interface SpellBolt {
  group: THREE.Group;
  startPos: THREE.Vector3;
  targetMobId?: number;
  targetRemoteId?: string;
  progress: number;
  duration: number;
  damage: number;
  style: 'arrow' | 'magic';
  impactEft: string;
  impactPair?: SkillEftPair;
  impactScale: number;
  color: THREE.Color;
  lastTrailAt: number;
  hitApplied: boolean;
}

interface FloatingNum {
  id: number;
  text: string;
  color: string;
  worldPos: THREE.Vector3;
  createdAt: number;
}

const SKY_COLOR = new THREE.Color(0.3, 0.46, 0.62);
const START_X = -205;
const START_Z = 510;
const START_YAW = 0.4;
const WALK_SPEED = 2.4;
const RUN_SPEED = 5.4;
const BACK_SPEED = 1.6;
const SWIM_SPEED = 2.6;
const WATER_LEVEL = 0.0;
const SWIM_ENTER = 1.0;
const SWIM_EXIT = 0.7;
const SWIM_DROP = 0.6;
const MOB_ACTIVE_RADIUS = 185;
const MOB_DESPAWN_RADIUS = 225;
const MAX_ACTIVE_MOBS = 24;

const _proj = new THREE.Vector3();
const _vfxCol = new THREE.Color();

export const ShaiyaWorldCanvas: React.FC<ShaiyaWorldCanvasProps> = ({
  started,
  dead = false,
  mapId = 1,
  arrivalTrigger = null,
  joystickRef,
  floatingJoystickEnabled = true,
  selectedMobId,
  remotePlayers = [],
  selectedRemotePlayerId = null,
  activeDuelOpponentId = null,
  partyMemberIds = [],
  localFaction = 'luz',
  cameraSensitivity,
  resolutionScale = 1,
  moveSpeedMult = 1,
  appearance,
  quests,
  onSelectMob,
  onSelectRemotePlayer,
  onSelectNpc,
  onOpenPortal,
  onRequestMapTravel,
  onPlayerLocationTick,
  onPlayerMove,
  onProjectedTags,
  onProjectedRemotePlayers,
  onProjectedWorldMarkers,
  onMinimapUpdate,
  onMinimapReady,
  onSwimStateChange,
  onAutoDismount,
  onEmoteFeedback,
  autoMoveMode = 'none',
  onCancelAutoMove,
  onPvpAttackDispatch,
  groundDrops = [],
  onPickupDrop,
  onProjectedDrops,
  onCombatEvent,
  bridgeRef,
  playerName,
  playerLevel = 1,
  playerHp = 100,
  playerMaxHp = 100,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const floatOverlayRef = useRef<HTMLDivElement | null>(null);
  const [loadProgress, setLoadProgress] = useState<string>(() => {
    const lang = getStoredLanguage();
    return formatUiText(lang, 'msg.loadingMap', {
      name: translateMapName('Erina (Bosque Ráfaga)', lang),
    });
  });
  const [floatingStick, setFloatingStick] = useState<FloatingJoystickState>({
    active: false,
    centerX: 0,
    centerY: 0,
    knobX: 0,
    knobY: 0,
  });

  const startedRef = useRef(started);
  startedRef.current = started;
  const deadRef = useRef(dead);
  deadRef.current = dead;
  const playerNameRef = useRef(playerName);
  playerNameRef.current = playerName;
  const playerLevelRef = useRef(playerLevel);
  playerLevelRef.current = playerLevel;
  const playerHpRef = useRef(playerHp);
  playerHpRef.current = playerHp;
  const playerMaxHpRef = useRef(playerMaxHp);
  playerMaxHpRef.current = playerMaxHp;
  const autoMoveRef = useRef<'none' | 'walk' | 'run'>(autoMoveMode);
  autoMoveRef.current = autoMoveMode;
  const mapIdRef = useRef(mapId);
  mapIdRef.current = mapId;
  const arrivalRef = useRef(arrivalTrigger);
  arrivalRef.current = arrivalTrigger;
  const floatingEnabledRef = useRef(floatingJoystickEnabled);
  floatingEnabledRef.current = floatingJoystickEnabled;
  const selectedMobIdRef = useRef(selectedMobId);
  selectedMobIdRef.current = selectedMobId;
  const selectedRemotePlayerIdRef = useRef(selectedRemotePlayerId);
  selectedRemotePlayerIdRef.current = selectedRemotePlayerId;
  const activeDuelOpponentIdRef = useRef(activeDuelOpponentId);
  activeDuelOpponentIdRef.current = activeDuelOpponentId;
  const partyIdsRef = useRef<Set<string>>(new Set(partyMemberIds));
  partyIdsRef.current = new Set(partyMemberIds);
  const localFactionRef = useRef(localFaction);
  localFactionRef.current = localFaction;
  const remotePlayersRef = useRef(remotePlayers);
  remotePlayersRef.current = remotePlayers;
  const groundDropsRef = useRef(groundDrops);
  groundDropsRef.current = groundDrops;
  const sensRef = useRef(cameraSensitivity);
  sensRef.current = cameraSensitivity;
  const resolutionScaleRef = useRef(resolutionScale);
  resolutionScaleRef.current = resolutionScale;
  const moveSpeedMultRef = useRef(moveSpeedMult);
  moveSpeedMultRef.current = Math.max(0.6, Math.min(2.0, moveSpeedMult));
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const isSoftwareGlRef = useRef(false);
  const resizeCanvasRef = useRef<(() => void) | null>(null);
  const appearanceRef = useRef(appearance);
  appearanceRef.current = appearance;
  const questsRef = useRef(quests);
  questsRef.current = quests;
  const reloadPlayerModelRef = useRef<((app: PlayerAppearance) => void) | null>(null);
  const syncCosmeticsRef = useRef<((app: PlayerAppearance) => void) | null>(null);
  const syncRemotePlayersRef = useRef<((players: PlayerNetState[]) => void) | null>(null);
  const syncGroundDropsRef = useRef<((drops: GroundDropEntity[]) => void) | null>(null);
  const loadWorldRef = useRef<((targetMapId: number, arrX?: number, arrZ?: number) => void) | null>(null);
  const emitStartedPosRef = useRef<(() => void) | null>(null);
  const mountedMapInitRef = useRef(false);
  const prevMapIdRef = useRef(mapId);

  const cbRef = useRef({
    onSelectMob,
    onSelectRemotePlayer,
    onSelectNpc,
    onOpenPortal,
    onRequestMapTravel,
    onPlayerLocationTick,
    onPlayerMove,
    onProjectedTags,
    onProjectedRemotePlayers,
    onProjectedWorldMarkers,
    onMinimapUpdate,
    onMinimapReady,
    onSwimStateChange,
    onAutoDismount,
    onEmoteFeedback,
    onCancelAutoMove,
    onPvpAttackDispatch,
    onPickupDrop,
    onProjectedDrops,
    onCombatEvent,
  });
  cbRef.current = {
    onSelectMob,
    onSelectRemotePlayer,
    onSelectNpc,
    onOpenPortal,
    onRequestMapTravel,
    onPlayerLocationTick,
    onPlayerMove,
    onProjectedTags,
    onProjectedRemotePlayers,
    onProjectedWorldMarkers,
    onMinimapUpdate,
    onMinimapReady,
    onSwimStateChange,
    onAutoDismount,
    onEmoteFeedback,
    onCancelAutoMove,
    onPvpAttackDispatch,
    onPickupDrop,
    onProjectedDrops,
    onCombatEvent,
  };

  useEffect(() => {
    if (!mountedMapInitRef.current) {
      mountedMapInitRef.current = true;
      prevMapIdRef.current = mapId;
      return;
    }
    if (prevMapIdRef.current !== mapId) {
      prevMapIdRef.current = mapId;
      loadWorldRef.current?.(mapId, arrivalTrigger?.x, arrivalTrigger?.z);
    } else if (arrivalTrigger && arrivalTrigger.x !== undefined && arrivalTrigger.z !== undefined) {
      bridgeRef.current?.teleportTo(arrivalTrigger.x, arrivalTrigger.z);
    }
  }, [mapId, arrivalTrigger?.seq, bridgeRef]);

  const syncCustomGlbRef = useRef<((app: PlayerAppearance) => void) | null>(null);
  const syncWeaponEnchantRef = useRef<((level: number) => void) | null>(null);

  useEffect(() => {
    reloadPlayerModelRef.current?.(appearance);
  }, [
    appearance.prefix,
    appearance.weaponUrl,
    appearance.weaponClass,
    appearance.shieldUrl,
    appearance.armorTier,
    appearance.helmetEnabled,
    appearance.costumeId,
  ]);

  useEffect(() => {
    syncCosmeticsRef.current?.(appearance);
  }, [
    appearance.petId,
    appearance.wingsId,
    appearance.mountId,
    appearance.mounted,
  ]);

  useEffect(() => {
    syncWeaponEnchantRef.current?.(appearance.weaponEnchantLevel ?? 0);
  }, [appearance.weaponEnchantLevel]);

  useEffect(() => {
    syncCustomGlbRef.current?.(appearance);
  }, [
    appearance.prefix,
    appearance.customGlbCostume,
  ]);

  useEffect(() => {
    syncRemotePlayersRef.current?.(remotePlayers);
  }, [remotePlayers]);

  useEffect(() => {
    syncGroundDropsRef.current?.(groundDrops);
  }, [groundDrops]);

  useEffect(() => {
    if (started) {
      emitStartedPosRef.current?.();
    }
  }, [started]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    const baseDpr = Math.min(window.devicePixelRatio || 1, isSoftwareGlRef.current ? 1.25 : 2);
    renderer.setPixelRatio(Math.max(0.5, baseDpr * resolutionScale));
    resizeCanvasRef.current?.();
  }, [resolutionScale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /swiftshader|llvmpipe|software/i.test(rendererStr);
    isSoftwareGlRef.current = isSoftwareGl;
    rendererRef.current = renderer;

    const baseDpr = Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1.25 : 2);
    renderer.setPixelRatio(Math.max(0.5, baseDpr * resolutionScaleRef.current));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(SKY_COLOR, 1);

    const scene = new THREE.Scene();
    scene.background = SKY_COLOR;
    scene.fog = new THREE.FogExp2(SKY_COLOR.getHex(), 0.0014);

    // Directional + hemisphere light rig matching Shaiya's baked shader sun vector (-0.45, 0.80, 0.35)
    const hemiLight = new THREE.HemisphereLight(0xdce8f8, 0x3b2e21, 1.05);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.55);
    keyLight.position.set(0.45, 0.8, 0.35);
    const rimLight = new THREE.DirectionalLight(0x88b8ff, 0.45);
    rimLight.position.set(-0.5, 0.35, -0.75);
    scene.add(hemiLight, keyLight, rimLight);

    // DirectX -> Three.js right-handed mirror across X so Map 1 & all .bin models keep exact PC layout
    const worldRoot = new THREE.Group();
    worldRoot.scale.set(-1, 1, 1);
    scene.add(worldRoot);

    const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.2, 2600);

    // Target selection ground ring
    const targetRingGeo = new THREE.RingGeometry(0.75, 0.98, 28);
    targetRingGeo.rotateX(-Math.PI / 2);
    const targetRingMat = new THREE.MeshBasicMaterial({
      color: 0xff453a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const targetRing = new THREE.Mesh(targetRingGeo, targetRingMat);
    targetRing.visible = false;
    worldRoot.add(targetRing);

    const bossHaloGeo = new THREE.RingGeometry(0.95, 1.32, 32);
    bossHaloGeo.rotateX(-Math.PI / 2);
    const bossHaloMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
    });

    const spellGroup = new THREE.Group();
    worldRoot.add(spellGroup);

    const mobGroup = new THREE.Group();
    worldRoot.add(mobGroup);

    const dropGroup = new THREE.Group();
    worldRoot.add(dropGroup);

    const dropLib = createDropModelLibrary(renderer.capabilities.getMaxAnisotropy());

    interface ActiveDropMesh {
      data: GroundDropEntity;
      visual: BuiltDropVisual;
      group: THREE.Group;
      baseY: number;
    }
    const activeDropMeshes = new Map<string, ActiveDropMesh>();

    const celebrationGroup = new THREE.Group();
    worldRoot.add(celebrationGroup);
    const celPillarGeo = new THREE.CylinderGeometry(0.42, 1.05, 8.5, 20, 1, true);
    celPillarGeo.translate(0, 4.25, 0);
    const celCoreGeo = new THREE.CylinderGeometry(0.18, 0.45, 9.2, 14, 1, true);
    celCoreGeo.translate(0, 4.6, 0);
    const celRingGeo = new THREE.RingGeometry(0.65, 1.08, 32);
    celRingGeo.rotateX(-Math.PI / 2);
    const celHaloGeo = new THREE.RingGeometry(0.95, 1.25, 32);
    celHaloGeo.rotateX(-Math.PI / 2);

    interface CelebrationPillarFx {
      group: THREE.Group;
      pillarMat: THREE.MeshBasicMaterial;
      coreMat: THREE.MeshBasicMaterial;
      ringMat: THREE.MeshBasicMaterial;
      haloMat: THREE.MeshBasicMaterial;
      ringMesh: THREE.Mesh;
      haloMesh: THREE.Mesh;
      pillarMesh: THREE.Mesh;
      age: number;
      duration: number;
      kind: 'level_up' | 'goddess_blessing';
    }
    const celebrationPillars: CelebrationPillarFx[] = [];

    const npcGroup = new THREE.Group();
    worldRoot.add(npcGroup);

    const remotePlayerGroup = new THREE.Group();
    worldRoot.add(remotePlayerGroup);

    interface ActiveRemotePlayer {
      data: PlayerNetState;
      appearKey: string;
      loading: boolean;
      entity: ChrEntityInstance | null;
      model: ChrModelData | null;
      weapon: WeaponModelData | null;
      shield: WeaponModelData | null;
      wings: ChrEntityInstance | null;
      wingsModel: ChrModelData | null;
      mount: ChrEntityInstance | null;
      mountId: MountId | null;
      baseArmorSlots: ArmorSlots;
      baseHiddenSlots: ArmorSlotId[];
      customGlb: GlbCostumeInstance | null;
      customGlbTargetModel: ChrModelData | null;
      customGlbSerial: number;
      customGlbKey: string;
      customGlbRetryAfter: number;
      armorDispose: {
        geometry: THREE.BufferGeometry;
        ownTexture?: { texture: THREE.DataTexture } | null;
      }[];
      dispX: number;
      dispY: number;
      dispZ: number;
      dispYaw: number;
      atkUntil: number;
      atkStartMs: number;
      lastNetAnim: PlayerNetState['anim'];
      hitFlashUntil: number;
      animTime: number;
    }
    const remoteEntities = new Map<string, ActiveRemotePlayer>();
    let lastRemoteTagsSnapshot: ProjectedRemotePlayerTag[] = [];

    const remoteGlbKeyOf = (rp: PlayerNetState): string => {
      const g = rp.costumeGlbMeta;
      return g
        ? [
            rp.prefix,
            g.id,
            g.shareKey ?? '',
            g.patchFileName ?? '',
            g.fileName ?? '',
            g.scale,
            g.offsetY,
            g.rotYDeg,
            g.rigMode,
            g.hideHead,
            g.hideBaseArmor,
            g.faceLightIntensity ?? '',
            g.glbBrightness ?? '',
            g.glbContrast ?? '',
            g.glbSaturation ?? '',
            g.glbColorHex ?? '',
            g.weaponScale ?? '',
            g.swapWeaponHand ?? '',
            g.shieldScale ?? '',
            g.swapShieldHand ?? '',
            g.wingsScale ?? '',
          ].join(':')
        : '';
    };

    const disposeRemoteEntry = (entry: ActiveRemotePlayer) => {
      entry.customGlbSerial++;
      entry.customGlbKey = '';
      entry.customGlbTargetModel = null;
      if (entry.customGlb) {
        entry.customGlb.dispose();
        entry.customGlb = null;
      }
      if (entry.wings) {
        entry.wings.group.parent?.remove(entry.wings.group);
        entry.wings.dispose();
        entry.wings = null;
      }
      entry.wingsModel?.dispose();
      entry.wingsModel = null;
      if (entry.mount) {
        remotePlayerGroup.remove(entry.mount.group);
        entry.mount.dispose();
        entry.mount = null;
      }
      entry.mountId = null;
      if (entry.entity) {
        remotePlayerGroup.remove(entry.entity.group);
        entry.entity.dispose();
        entry.entity = null;
      }
      entry.model?.dispose();
      entry.model = null;
      entry.weapon?.dispose();
      entry.weapon = null;
      entry.shield?.dispose();
      entry.shield = null;
      for (const ap of entry.armorDispose) {
        ap.geometry.dispose();
        ap.ownTexture?.texture.dispose();
      }
      entry.armorDispose = [];
      entry.baseArmorSlots = {};
      entry.baseHiddenSlots = [];
    };

    const syncRemoteCustomGlb = (entry: ActiveRemotePlayer) => {
      const rp = entry.data;
      const glb = rp.costumeGlbMeta ?? null;
      if (entry.entity) {
        entry.entity.setArmor(applyHiddenMask(entry.baseArmorSlots, entry.baseHiddenSlots, glb));
      }
      const nextKey = remoteGlbKeyOf(rp);
      if (!glb) {
        entry.customGlbSerial++;
        entry.customGlbKey = '';
        entry.customGlbTargetModel = null;
        if (entry.customGlb) {
          entry.customGlb.dispose();
          entry.customGlb = null;
        }
        return;
      }
      if (!entry.entity || !entry.model) return;
      if (
        entry.customGlbKey === nextKey &&
        entry.customGlb &&
        entry.customGlbTargetModel === entry.model
      ) {
        if (entry.customGlb.group.parent !== entry.entity.group) {
          entry.entity.group.add(entry.customGlb.group);
        }
        entry.customGlb.updateFromChr(entry.entity, glb);
        return;
      }
      const serial = ++entry.customGlbSerial;
      entry.customGlbKey = nextKey;
      entry.customGlbTargetModel = null;
      const targetEntity = entry.entity;
      const targetModel = entry.model;
      const hostHint = loadShaiyaEndpoint().host;
      entry.customGlbRetryAfter = 0;
      void ensureSharedGlbBuffer(glb, hostHint)
        .then((buf) => {
          if (
            disposed ||
            remoteEntities.get(rp.id) !== entry ||
            serial !== entry.customGlbSerial ||
            entry.entity !== targetEntity ||
            entry.model !== targetModel
          ) {
            return null;
          }
          if (!buf) {
            entry.customGlbKey = '';
            entry.customGlbTargetModel = null;
            entry.customGlbRetryAfter = performance.now() + 3000;
            return null;
          }
          return buildGlbCostumeInstance(buf, targetModel, targetEntity, glb);
        })
        .then((inst) => {
          if (!inst) return;
          if (
            disposed ||
            remoteEntities.get(rp.id) !== entry ||
            serial !== entry.customGlbSerial ||
            entry.entity !== targetEntity ||
            entry.model !== targetModel
          ) {
            inst.dispose();
            return;
          }
          if (entry.customGlb) {
            entry.customGlb.dispose();
          }
          entry.customGlb = inst;
          entry.customGlbTargetModel = targetModel;
          targetEntity.group.add(inst.group);
          inst.updateFromChr(targetEntity, entry.data.costumeGlbMeta);
        })
        .catch(() => {
          if (serial === entry.customGlbSerial) {
            entry.customGlbKey = '';
            entry.customGlbTargetModel = null;
            entry.customGlbRetryAfter = performance.now() + 3000;
          }
        });
    };

    const spawnRemoteAppearance = async (entry: ActiveRemotePlayer) => {
      const p = entry.data;
      const key = `${p.prefix}:${p.armorTier}:${p.weaponUrl}:${p.shieldUrl || ''}:${p.helmetEnabled}:${p.costumeId || ''}:${p.wingsId || ''}:${p.mountId || ''}`;
      if (entry.loading || entry.appearKey === key) return;
      entry.loading = true;
      try {
        const tier = p.armorTier || '1';
        const cSpec = p.costumeId ? getCostumeArmorSpec(p.costumeId, p.prefix) : null;
        const upperUrl = cSpec?.slots.upper ?? `/shaiya/armor_${p.prefix}_upper_${tier}.bin`;
        const lowerUrl = cSpec
          ? cSpec.slots.lower ?? (cSpec.hiddenSlots.includes(3) ? null : `/shaiya/armor_${p.prefix}_lower_${tier}.bin`)
          : `/shaiya/armor_${p.prefix}_lower_${tier}.bin`;
        const handUrl = cSpec
          ? cSpec.slots.hand ?? (cSpec.hiddenSlots.includes(4) ? null : `/shaiya/armor_${p.prefix}_hand_${tier}.bin`)
          : `/shaiya/armor_${p.prefix}_hand_${tier}.bin`;
        const footUrl = cSpec
          ? cSpec.slots.foot ?? (cSpec.hiddenSlots.includes(5) ? null : `/shaiya/armor_${p.prefix}_foot_${tier}.bin`)
          : `/shaiya/armor_${p.prefix}_foot_${tier}.bin`;
        const helmUrl = cSpec?.slots.helmet ?? (p.helmetEnabled ? `/shaiya/armor_${p.prefix}_helmet_20.bin` : null);
        const wingsSpec = p.wingsId && WINGS_SPECS[p.wingsId] ? WINGS_SPECS[p.wingsId] : null;
        const mountSpec = p.mountId && MOUNT_SPECS[p.mountId] ? MOUNT_SPECS[p.mountId] : null;
        const needCrossRemap = Boolean(cSpec && cSpec.sourcePrefix !== p.prefix);

        const [mdl, srcMdl, upperRaw, lowerRaw, handRaw, footRaw, helmetRaw, wpn, shd, wngMdl, mntMdl] = await Promise.all([
          loadChrModel(`/shaiya/character_${p.prefix}.bin`),
          needCrossRemap && cSpec
            ? loadCosmeticModelCached(`/shaiya/character_${cSpec.sourcePrefix}.bin`).catch(() => null)
            : Promise.resolve(null),
          loadArmorPiece(upperUrl).catch(() => null),
          lowerUrl ? loadArmorPiece(lowerUrl).catch(() => null) : Promise.resolve(null),
          handUrl ? loadArmorPiece(handUrl).catch(() => null) : Promise.resolve(null),
          footUrl ? loadArmorPiece(footUrl).catch(() => null) : Promise.resolve(null),
          helmUrl ? loadArmorPiece(helmUrl).catch(() => null) : Promise.resolve(null),
          loadWeaponModel(p.weaponUrl).catch(() => null),
          p.shieldUrl ? loadWeaponModel(p.shieldUrl).catch(() => null) : Promise.resolve(null),
          wingsSpec ? loadChrModel(wingsSpec.url).catch(() => null) : Promise.resolve(null),
          mountSpec ? loadCosmeticModelCached(mountSpec.url).catch(() => null) : Promise.resolve(null),
        ]);
        if (disposed || remoteEntities.get(p.id) !== entry) {
          mdl.dispose();
          wpn?.dispose();
          shd?.dispose();
          wngMdl?.dispose();
          return;
        }
        const remapSlot = (part: typeof upperRaw, isCostumeSlot: boolean) =>
          part && ((srcMdl && isCostumeSlot) || armorPartNeedsRemap(part, mdl))
            ? remapArmorPartToModel(part, isCostumeSlot ? srcMdl : null, mdl)
            : part;
        const upper = remapSlot(upperRaw, Boolean(cSpec?.slots.upper));
        const lower = remapSlot(lowerRaw, Boolean(cSpec?.slots.lower));
        const hand = remapSlot(handRaw, Boolean(cSpec?.slots.hand));
        const foot = remapSlot(footRaw, Boolean(cSpec?.slots.foot));
        const helmet = remapSlot(helmetRaw, Boolean(cSpec?.slots.helmet));

        disposeRemoteEntry(entry);
        const ent = new ChrEntityInstance(mdl, SKY_COLOR);
        const slots: ArmorSlots = { hidden: cSpec?.hiddenSlots };
        if (upper) { slots[2] = upper; entry.armorDispose.push(upper); }
        if (lower) { slots[3] = lower; entry.armorDispose.push(lower); }
        if (hand) { slots[4] = hand; entry.armorDispose.push(hand); }
        if (foot) { slots[5] = foot; entry.armorDispose.push(foot); }
        if (helmet) { slots[6] = helmet; entry.armorDispose.push(helmet); }
        entry.baseArmorSlots = slots;
        entry.baseHiddenSlots = cSpec?.hiddenSlots ?? [];
        ent.setArmor(applyHiddenMask(entry.baseArmorSlots, entry.baseHiddenSlots, p.costumeGlbMeta));
        if (wpn) {
          ent.attachWeapon(wpn, p.weaponClass, p.weaponClass === '13');
          ent.setWeaponEnchantLevel(p.weaponEnchantLevel ?? 0);
        }
        if (shd) ent.attachShield(shd, p.shieldUrl?.includes('item_19_') ? '19' : p.weaponClass, true);
        if (wngMdl && wingsSpec) {
          const wEnt = new ChrEntityInstance(wngMdl, SKY_COLOR);
          wEnt.group.scale.setScalar(wingsSpec.scale);
          applyWingsAttachmentTransform({
            characterEntity: ent,
            wingsEntity: wEnt,
            wingsSpec,
            customGlb: p.costumeGlbMeta,
          });
          ent.group.add(wEnt.group);
          entry.wings = wEnt;
          entry.wingsModel = wngMdl;
        }
        if (mntMdl && mountSpec && p.mountId) {
          const mEnt = new ChrEntityInstance(mntMdl, SKY_COLOR);
          mEnt.group.scale.setScalar(mountSpec.scale);
          mEnt.group.visible = Boolean(p.mounted && !p.dead);
          mEnt.group.position.set(entry.dispX, entry.dispY + mountSpec.groundY, entry.dispZ);
          mEnt.group.rotation.y = entry.dispYaw + Math.PI;
          mEnt.group.userData = { remotePlayerId: p.id };
          mEnt.group.traverse((ch: THREE.Object3D) => {
            ch.userData = { remotePlayerId: p.id };
          });
          remotePlayerGroup.add(mEnt.group);
          entry.mount = mEnt;
          entry.mountId = p.mountId;
        }
        ent.group.position.set(entry.dispX, entry.dispY, entry.dispZ);
        ent.group.rotation.y = entry.dispYaw + Math.PI;
        ent.group.userData = { remotePlayerId: p.id };
        ent.group.traverse((ch: THREE.Object3D) => {
          ch.userData = { remotePlayerId: p.id };
        });
        remotePlayerGroup.add(ent.group);
        entry.entity = ent;
        entry.model = mdl;
        entry.weapon = wpn;
        entry.shield = shd;
        entry.appearKey = key;
        syncRemoteCustomGlb(entry);
      } catch {
        entry.appearKey = '';
      } finally {
        entry.loading = false;
      }
    };

    const syncRemotePlayers = (list: PlayerNetState[]) => {
      const activeIds = new Set<string>();
      const worldReady = Boolean(terrain || dungeon);
      for (const rp of list) {
        if (rp.mapId !== currentMapId) continue;
        activeIds.add(rp.id);
        const existing = remoteEntities.get(rp.id);
        if (existing) {
          existing.data = rp;
          existing.entity?.setWeaponEnchantLevel(rp.weaponEnchantLevel ?? 0);
          const nextKey = `${rp.prefix}:${rp.armorTier}:${rp.weaponUrl}:${rp.shieldUrl || ''}:${rp.helmetEnabled}:${rp.costumeId || ''}:${rp.wingsId || ''}:${rp.mountId || ''}`;
          if (existing.appearKey !== nextKey && !existing.loading) {
            void spawnRemoteAppearance(existing);
          } else if (
            existing.customGlbKey !== remoteGlbKeyOf(rp) &&
            (!existing.customGlbRetryAfter || performance.now() >= existing.customGlbRetryAfter)
          ) {
            syncRemoteCustomGlb(existing);
          }
        } else {
          const gY = worldReady ? getGroundY(rp.x, rp.z, rp.y) : rp.y;
          const initY = worldReady && Math.abs(rp.y) < 0.05 ? gY : rp.y;
          const entry: ActiveRemotePlayer = {
            data: rp,
            appearKey: '',
            loading: false,
            entity: null,
            model: null,
            weapon: null,
            shield: null,
            wings: null,
            wingsModel: null,
            mount: null,
            mountId: null,
            baseArmorSlots: {},
            baseHiddenSlots: [],
            customGlb: null,
            customGlbTargetModel: null,
            customGlbSerial: 0,
            customGlbKey: '',
            customGlbRetryAfter: 0,
            armorDispose: [],
            dispX: rp.x,
            dispY: initY,
            dispZ: rp.z,
            dispYaw: rp.yaw,
            atkUntil: 0,
            atkStartMs: 0,
            lastNetAnim: rp.anim,
            hitFlashUntil: 0,
            animTime: Math.random() * 4,
          };
          remoteEntities.set(rp.id, entry);
          void spawnRemoteAppearance(entry);
        }
      }
      for (const [id, entry] of remoteEntities.entries()) {
        if (!activeIds.has(id)) {
          disposeRemoteEntry(entry);
          remoteEntities.delete(id);
        }
      }
    };
    syncRemotePlayersRef.current = syncRemotePlayers;

    // Runtime world handles
    let disposed = false;
    let isWorldLoading = false;
    let currentMapId = mapIdRef.current;
    let mapLoadSerial = 0;
    let activePortals: PortalDef[] = getPortalsForMap(currentMapId);
    let activeNpcsDefs: NpcDef[] = getNpcsForMap(currentMapId);
    let terrain: ShaiyaTerrainData | null = null;
    let dungeon: ShaiyaDungeonData | null = null;
    let worldObjects: ShaiyaObjectsWorld | null = null;
    let effectsWorld: ShaiyaEffectsWorld | null = null;
    let eftPlayer: EftRuntimePlayer | null = null;
    let skfxPlayer: SkfxRuntimePlayer | null = null;
    let lastPortalEftAt = -999;
    let spawnIndex: MapSpawnsIndex | null = null;
    let playerEntity: ChrEntityInstance | null = null;
    let playerModelData: ChrModelData | null = null;
    const mobModelCache = new Map<MobModelKey, ChrModelData>();
    const npcModelCache = new Map<string, Promise<ChrModelData>>();
    const npcModelsToDispose = new Set<ChrModelData>();
    const loadNpcModelCached = (url: string): Promise<ChrModelData> => {
      const hit = npcModelCache.get(url);
      if (hit) return hit;
      const p = loadChrModel(url)
        .then((mdl) => {
          if (disposed) {
            mdl.dispose();
          } else {
            npcModelsToDispose.add(mdl);
          }
          return mdl;
        })
        .catch((err) => {
          npcModelCache.delete(url);
          throw err;
        });
      npcModelCache.set(url, p);
      return p;
    };
    const activeNpcs: ActiveNpc[] = [];
    const activeNpcById = new Map<string, ActiveNpc>();
    const liveServerNpcs = new Map<number, ActiveNpc>();
    let pendingServerNpcLoad = new Set<number>();
    const armorPartsToDispose: {
      geometry: THREE.BufferGeometry;
      ownTexture?: { texture: THREE.DataTexture } | null;
    }[] = [];
    let primaryWeaponData: WeaponModelData | null = null;
    let shieldData: WeaponModelData | null = null;
    let baseArmorSlots: ArmorSlots = {};
    let baseHiddenSlots: ArmorSlotId[] = [];
    let appearanceSerial = 0;
    let customGlbInstance: GlbCostumeInstance | null = null;
    let customGlbTargetModel: ChrModelData | null = null;
    let customGlbSerial = 0;
    let activeCustomGlbKey = '';

    const cosmeticModelCache = new Map<string, Promise<ChrModelData>>();
    const cosmeticModelsToDispose = new Set<ChrModelData>();
    const loadCosmeticModelCached = (url: string): Promise<ChrModelData> => {
      const hit = cosmeticModelCache.get(url);
      if (hit) return hit;
      const p = loadChrModel(url)
        .then((mdl) => {
          if (disposed) {
            mdl.dispose();
          } else {
            cosmeticModelsToDispose.add(mdl);
          }
          return mdl;
        })
        .catch((err) => {
          cosmeticModelCache.delete(url);
          throw err;
        });
      cosmeticModelCache.set(url, p);
      return p;
    };

    let activeWingsId: WingsId | null = null;
    let wingsEntity: ChrEntityInstance | null = null;
    let wingsSerial = 0;
    let activePetId: PetId | null = null;
    let petEntity: ChrEntityInstance | null = null;
    let petSerial = 0;
    let activeMountId: MountId | null = null;
    let mountEntity: ChrEntityInstance | null = null;
    let mountSerial = 0;
    const petPos = new THREE.Vector3(START_X + 0.9, 8.95 + 1.2, START_Z - 0.5);
    let petYaw = START_YAW;

    // Player physics & animation state (in Shaiya world coords inside worldRoot)
    let playerX = START_X;
    let playerZ = START_Z;
    let playerY = 8.95;
    let playerVy = 0;
    let grounded = true;
    let swimming = false;
    let swimClock = 0;
    let lastSwimRippleAt = 0;
    let lastStepHalf = -999;
    let playerYaw = START_YAW;
    let camYaw = START_YAW;
    let camPitch = 0.27;
    let camDist = 6.2;

    // Shaiya exact action/sit/emote/combat clip state machine (matches ShaiyaRenderer.java)
    let actClip: string | null = null;
    let actTime = 0;
    let actDur = 0.5;
    let actHold = false;
    let actReverse = false;
    let actCancel = false;
    let actLocks = false;
    let actIsCombat = false;
    let comboIdx = 0;
    let comboWindow = 0;
    let readyTime = 0;
    let readyPlayT = 0;

    let walkTime = 0;
    let idleTime = 0;
    let deathElapsed = 0;
    let wasDeadFrame = false;
    let lastZoneCheck = 0;
    let lastLocationTick = 0;
    let portalPromptCooldownUntil = 0;
    const camRaycaster = new THREE.Raycaster();
    const camHeadWorld = new THREE.Vector3();
    const camDesiredWorld = new THREE.Vector3();
    const camRayDir = new THREE.Vector3();

    const startActClip = (
      clip: string,
      hold: boolean,
      locks: boolean,
      cancelOnMove: boolean,
      reverse = false,
      isCombat = false
    ) => {
      if (!playerEntity) return;
      actClip = clip;
      actTime = 0;
      actDur = Math.max(0.25, playerEntity.clipDuration(clip));
      actHold = hold;
      actLocks = locks;
      actCancel = cancelOnMove;
      actReverse = reverse;
      actIsCombat = isCombat;
    };

    // Mobs, auto-approach melee combat & authentic .EFT projectiles
    const activeMobs = new Map<number, ActiveMob>();
    const spellBolts: SpellBolt[] = [];
    const pendingMeleeHits: {
      targetMobId?: number;
      targetRemoteId?: string;
      damage: number;
      impactEft: string;
      impactPair?: SkillEftPair;
      impactScale: number;
      yaw: number;
      triggerAt: number;
      pvpReq?: AttackRequest;
    }[] = [];
    const floatingNums: FloatingNum[] = [];
    let pendingAttack:
      | (AttackRequest & {
          targetMobId?: number;
          targetRemoteId?: string;
          startedAt: number;
          lastProgressAt: number;
          bestDist: number;
        })
      | null = null;
    let nextFloatId = 1;
    let lastTagsSnapshot: ProjectedMobTag[] = [];
    let lastDropTagsSnapshot: ProjectedDropTag[] = [];
    let lastNpcTagsSnapshot: ProjectedNpcTag[] = [];
    let lastPortalTagsSnapshot: ProjectedPortalTag[] = [];
    let lastSpawnScanAt = -999;

    let mountSkillPulse = 0;
    let lastMountStepTick = -999;
    let autoWalkTarget: { x: number; z: number } | null = null;
    let lastWantManualMove = false;

    const applyDamageToMob = (
      tMob: ActiveMob,
      baseDamage: number,
      style: 'melee' | 'arrow' | 'magic',
      nowMs: number
    ) => {
      if (tMob.deadUntil > 0) return;
      const crit = Math.random() < (style === 'arrow' ? 0.22 : 0.16);
      const finalDmg = Math.round(baseDamage * (crit ? 1.55 : 0.9 + Math.random() * 0.25));
      tMob.hp = Math.max(0, tMob.hp - finalDmg);
      tMob.hitFlashUntil = nowMs + 260;
      if (!tMob.passive) tMob.aggro = true;
      sfx.playHitImpact(appearanceRef.current.weaponClass, style);
      if (tMob.hp > 0 && Math.random() < 0.65) {
        sfx.playMobHurt(tMob.modelName || tMob.modelKey);
      }
      addFloatingNum(
        crit ? `${finalDmg}!` : `${finalDmg}`,
        crit ? '#fde047' : '#ffffff',
        tMob.x,
        tMob.y + tMob.entity.model.height * tMob.scale + 0.35,
        tMob.z
      );

      if (tMob.hp <= 0) {
        tMob.deadStart = nowMs;
        tMob.deadUntil = nowMs + (tMob.isBoss ? 25000 : 11000);
        tMob.aggro = false;
        const isOnline = shaiyaClient.online;
        const baseExp = (95 + tMob.level * 48) * (tMob.isBoss ? 4.5 : 1);
        const expGain = Math.round(isOnline ? baseExp : Math.max(35000, tMob.level * 4500 * (tMob.isBoss ? 3.5 : 1)));
        const goldGain = Math.max(8, Math.round((tMob.level * 16 + Math.random() * 14) * (tMob.isBoss ? 5.5 : 1)));
        sfx.playMobDeath(tMob.modelName || tMob.modelKey);
        addFloatingNum(
          `+${expGain} EXP`,
          '#c084fc',
          tMob.x,
          tMob.y + tMob.entity.model.height * tMob.scale + 0.65,
          tMob.z
        );
        addFloatingNum(
          `+${goldGain} Oro`,
          '#facc15',
          tMob.x + 0.35,
          tMob.y + tMob.entity.model.height * tMob.scale + 0.95,
          tMob.z
        );
        cbRef.current.onCombatEvent({
          type: 'kill',
          mobId: tMob.id,
          mobName: tMob.name,
          mobLevel: tMob.level,
          modelName: tMob.modelName || tMob.modelKey,
          mobX: tMob.x,
          mobZ: tMob.z,
          isBoss: Boolean(tMob.isBoss),
          isDungeon: Boolean(dungeon),
          damage: finalDmg,
          expGain,
          goldGain,
        });
        if (selectedMobIdRef.current === tMob.id) {
          cbRef.current.onSelectMob(null);
        }
      } else {
        cbRef.current.onCombatEvent({
          type: 'hit',
          mobId: tMob.id,
          mobName: tMob.name,
          damage: finalDmg,
        });
      }
    };

    const loadPlayerAppearance = async (app: PlayerAppearance) => {
      const serial = ++appearanceSerial;
      const tier = app.armorTier ?? '20';
      const costumeSpec = app.costumeId ? getCostumeArmorSpec(app.costumeId, app.prefix) : null;
      const upperUrl = costumeSpec?.slots.upper ?? `/shaiya/armor_${app.prefix}_upper_${tier}.bin`;
      const lowerUrl = costumeSpec
        ? costumeSpec.slots.lower ??
          (costumeSpec.hiddenSlots.includes(3) ? null : `/shaiya/armor_${app.prefix}_lower_${tier}.bin`)
        : `/shaiya/armor_${app.prefix}_lower_${tier}.bin`;
      const handUrl = costumeSpec
        ? costumeSpec.slots.hand ??
          (costumeSpec.hiddenSlots.includes(4) ? null : `/shaiya/armor_${app.prefix}_hand_${tier}.bin`)
        : `/shaiya/armor_${app.prefix}_hand_${tier}.bin`;
      const footUrl = costumeSpec
        ? costumeSpec.slots.foot ??
          (costumeSpec.hiddenSlots.includes(5) ? null : `/shaiya/armor_${app.prefix}_foot_${tier}.bin`)
        : `/shaiya/armor_${app.prefix}_foot_${tier}.bin`;
      const helmetUrl =
        costumeSpec?.slots.helmet ??
        (app.helmetEnabled ? `/shaiya/armor_${app.prefix}_helmet_20.bin` : null);
      const needCrossRemap = Boolean(costumeSpec && costumeSpec.sourcePrefix !== app.prefix);
      try {
        const [chrMdl, srcMdl, upperRaw, lowerRaw, handRaw, footRaw, helmetRaw, wpn, shd] = await Promise.all([
          loadChrModel(`/shaiya/character_${app.prefix}.bin`),
          needCrossRemap && costumeSpec
            ? loadCosmeticModelCached(`/shaiya/character_${costumeSpec.sourcePrefix}.bin`).catch(() => null)
            : Promise.resolve(null),
          loadArmorPiece(upperUrl),
          lowerUrl ? loadArmorPiece(lowerUrl) : Promise.resolve(null),
          handUrl ? loadArmorPiece(handUrl) : Promise.resolve(null),
          footUrl ? loadArmorPiece(footUrl) : Promise.resolve(null),
          helmetUrl ? loadArmorPiece(helmetUrl) : Promise.resolve(null),
          loadWeaponModel(app.weaponUrl),
          app.shieldUrl ? loadWeaponModel(app.shieldUrl) : Promise.resolve(null),
        ]);
        if (disposed || serial !== appearanceSerial) {
          chrMdl.dispose();
          wpn?.dispose();
          shd?.dispose();
          return;
        }
        const remapSlot = (part: typeof upperRaw, isCostumeSlot: boolean) =>
          part && ((srcMdl && isCostumeSlot) || armorPartNeedsRemap(part, chrMdl))
            ? remapArmorPartToModel(part, isCostumeSlot ? srcMdl : null, chrMdl)
            : part;
        const upper = remapSlot(upperRaw, Boolean(costumeSpec?.slots.upper));
        const lower = remapSlot(lowerRaw, Boolean(costumeSpec?.slots.lower));
        const hand = remapSlot(handRaw, Boolean(costumeSpec?.slots.hand));
        const foot = remapSlot(footRaw, Boolean(costumeSpec?.slots.foot));
        const helmet = remapSlot(helmetRaw, Boolean(costumeSpec?.slots.helmet));

        if (playerEntity) {
          worldRoot.remove(playerEntity.group);
          playerEntity.dispose();
        }
        playerModelData?.dispose();
        for (const ap of armorPartsToDispose) {
          ap.geometry.dispose();
          ap.ownTexture?.texture.dispose();
        }
        armorPartsToDispose.length = 0;
        primaryWeaponData?.dispose();
        shieldData?.dispose();

        playerModelData = chrMdl;
        primaryWeaponData = wpn;
        shieldData = shd;

        const ent = new ChrEntityInstance(chrMdl, SKY_COLOR);
        const armorSlots: ArmorSlots = {
          hidden: costumeSpec?.hiddenSlots,
        };
        if (upper) { armorSlots[2] = upper; armorPartsToDispose.push(upper); }
        if (lower) { armorSlots[3] = lower; armorPartsToDispose.push(lower); }
        if (hand) { armorSlots[4] = hand; armorPartsToDispose.push(hand); }
        if (foot) { armorSlots[5] = foot; armorPartsToDispose.push(foot); }
        if (helmet) { armorSlots[6] = helmet; armorPartsToDispose.push(helmet); }
        baseArmorSlots = armorSlots;
        baseHiddenSlots = costumeSpec?.hiddenSlots ?? [];
        ent.setArmor(applyHiddenMask(baseArmorSlots, baseHiddenSlots, appearanceRef.current.customGlbCostume));

        if (wpn) {
          ent.attachWeapon(wpn, app.weaponClass, app.weaponClass === '13');
          ent.setWeaponEnchantLevel(app.weaponEnchantLevel ?? 0);
        }
        if (shd) {
          ent.attachShield(shd, app.shieldUrl?.includes('item_19_') ? '19' : app.weaponClass, true);
        }

        ent.group.position.set(playerX, playerY, playerZ);
        ent.group.rotation.y = playerYaw + Math.PI;
        ent.updateAnimation('IDLE', 0, true);
        worldRoot.add(ent.group);
        playerEntity = ent;
        if (actClip && (!ent.hasClip(actClip) || actIsCombat)) {
          actClip = null;
          actHold = false;
          actLocks = false;
          actIsCombat = false;
        }
        syncCosmeticMeshes(appearanceRef.current);
        syncCustomGlb(appearanceRef.current);
      } catch {
        // keep current entity on transient error
      }
    };

    const applyHiddenMask = (
      slots: ArmorSlots,
      costumeHidden: ArmorSlotId[],
      glb: CustomGlbCostumeMeta | null | undefined
    ): ArmorSlots => {
      if (!glb) {
        return { ...slots, hidden: costumeHidden };
      }
      const hidden = new Set<ArmorSlotId>(costumeHidden);
      if (glb.hideBaseArmor) {
        hidden.add(2);
        hidden.add(3);
        hidden.add(4);
        hidden.add(5);
      }
      if (glb.hideHead) {
        hidden.add(0);
        hidden.add(1);
        hidden.add(6);
      }
      const next: ArmorSlots = { ...slots, hidden: Array.from(hidden) };
      if (glb.hideBaseArmor) {
        delete next[2];
        delete next[3];
        delete next[4];
        delete next[5];
      }
      if (glb.hideHead) {
        delete next[0];
        delete next[1];
        delete next[6];
      }
      return next;
    };

    const syncCustomGlb = (app: PlayerAppearance) => {
      const glb = app.customGlbCostume ?? null;
      if (playerEntity) {
        playerEntity.setArmor(applyHiddenMask(baseArmorSlots, baseHiddenSlots, glb));
      }
      const nextKey = glb
        ? `${app.prefix}:${glb.id}:${glb.scale}:${glb.offsetY}:${glb.rotYDeg}:${glb.rigMode}:${glb.hideHead}`
        : '';
      if (!glb) {
        customGlbSerial++;
        activeCustomGlbKey = '';
        customGlbTargetModel = null;
        if (customGlbInstance) {
          customGlbInstance.dispose();
          customGlbInstance = null;
        }
        return;
      }
      if (!playerEntity || !playerModelData) return;
      if (
        activeCustomGlbKey === nextKey &&
        customGlbInstance &&
        customGlbTargetModel === playerModelData
      ) {
        if (customGlbInstance.group.parent !== playerEntity.group) {
          playerEntity.group.add(customGlbInstance.group);
        }
        customGlbInstance.updateFromChr(playerEntity, glb);
        return;
      }
      const serial = ++customGlbSerial;
      activeCustomGlbKey = nextKey;
      customGlbTargetModel = null;
      const targetEntity = playerEntity;
      const targetModel = playerModelData;
      void getCustomGlbBuffer(glb.id)
        .then((buf) => {
          if (
            !buf ||
            disposed ||
            serial !== customGlbSerial ||
            playerEntity !== targetEntity ||
            playerModelData !== targetModel
          ) {
            return null;
          }
          return buildGlbCostumeInstance(buf, targetModel, targetEntity, glb);
        })
        .then((inst) => {
          if (!inst) return;
          if (
            disposed ||
            serial !== customGlbSerial ||
            playerEntity !== targetEntity ||
            playerModelData !== targetModel
          ) {
            inst.dispose();
            return;
          }
          if (customGlbInstance) {
            customGlbInstance.dispose();
          }
          customGlbInstance = inst;
          customGlbTargetModel = targetModel;
          targetEntity.group.add(inst.group);
          inst.updateFromChr(targetEntity, appearanceRef.current.customGlbCostume);
        })
        .catch(() => {
          if (serial === customGlbSerial) {
            activeCustomGlbKey = '';
            customGlbTargetModel = null;
          }
        });
    };
    syncCustomGlbRef.current = syncCustomGlb;

    const syncCosmeticMeshes = (app: PlayerAppearance) => {
      const nextWings = app.wingsId ?? null;
      if (wingsEntity && (!playerEntity || activeWingsId !== nextWings)) {
        wingsEntity.group.parent?.remove(wingsEntity.group);
        wingsEntity.dispose();
        wingsEntity = null;
        activeWingsId = null;
      }
      if (!nextWings) {
        wingsSerial++;
        activeWingsId = null;
      } else if (playerEntity && activeWingsId !== nextWings) {
        const serial = ++wingsSerial;
        activeWingsId = nextWings;
        const spec = WINGS_SPECS[nextWings];
        void loadCosmeticModelCached(spec.url)
          .then((mdl) => {
            if (disposed || serial !== wingsSerial || !playerEntity) return;
            if (wingsEntity) {
              wingsEntity.group.parent?.remove(wingsEntity.group);
              wingsEntity.dispose();
            }
            const ent = new ChrEntityInstance(mdl, SKY_COLOR);
            ent.group.scale.setScalar(spec.scale);
            applyWingsAttachmentTransform({
              characterEntity: playerEntity,
              wingsEntity: ent,
              wingsSpec: spec,
              customGlb: appearanceRef.current.customGlbCostume,
            });
            playerEntity.group.add(ent.group);
            wingsEntity = ent;
          })
          .catch(() => {});
      } else if (wingsEntity && playerEntity && wingsEntity.group.parent !== playerEntity.group) {
        applyWingsAttachmentTransform({
          characterEntity: playerEntity,
          wingsEntity,
          wingsSpec: WINGS_SPECS[nextWings],
          customGlb: app.customGlbCostume,
        });
        playerEntity.group.add(wingsEntity.group);
      }

      const nextPet = app.petId ?? null;
      if (petEntity && activePetId !== nextPet) {
        worldRoot.remove(petEntity.group);
        petEntity.dispose();
        petEntity = null;
        activePetId = null;
      }
      if (!nextPet) {
        petSerial++;
        activePetId = null;
      } else if (activePetId !== nextPet) {
        const serial = ++petSerial;
        activePetId = nextPet;
        const spec = PET_SPECS[nextPet];
        void loadCosmeticModelCached(spec.url)
          .then((mdl) => {
            if (disposed || serial !== petSerial) return;
            if (petEntity) {
              worldRoot.remove(petEntity.group);
              petEntity.dispose();
            }
            const ent = new ChrEntityInstance(mdl, SKY_COLOR);
            ent.group.scale.setScalar(spec.scale);
            petPos.set(playerX + 0.95, playerY + spec.groundY, playerZ - 0.55);
            ent.group.position.copy(petPos);
            petYaw = playerYaw;
            ent.group.rotation.y = petYaw + Math.PI;
            worldRoot.add(ent.group);
            petEntity = ent;
          })
          .catch(() => {});
      }

      const nextMount = app.mounted && app.mountId ? app.mountId : null;
      if (activeMountId && activeMountId !== nextMount) {
        if (mountEntity) {
          worldRoot.remove(mountEntity.group);
          mountEntity.dispose();
          mountEntity = null;
        }
        activeMountId = null;
      }
      if (!nextMount) {
        mountSerial++;
        activeMountId = null;
      } else if (activeMountId !== nextMount) {
        const serial = ++mountSerial;
        activeMountId = nextMount;
        if (actClip && (actClip === 'DOWN' || actClip === 'SIT_' || actClip.startsWith('EM'))) {
          actClip = null;
          actHold = false;
        }
        const spec = MOUNT_SPECS[nextMount];
        void loadCosmeticModelCached(spec.url)
          .then((mdl) => {
            if (disposed || serial !== mountSerial) return;
            if (mountEntity) {
              worldRoot.remove(mountEntity.group);
              mountEntity.dispose();
            }
            const ent = new ChrEntityInstance(mdl, SKY_COLOR);
            ent.group.scale.setScalar(spec.scale);
            ent.group.position.set(playerX, playerY + spec.groundY, playerZ);
            ent.group.rotation.y = playerYaw + Math.PI;
            ent.updateAnimation('IDLE', 0, true);
            worldRoot.add(ent.group);
            mountEntity = ent;
          })
          .catch(() => {});
      }
    };

    reloadPlayerModelRef.current = (app) => {
      void loadPlayerAppearance(app);
    };
    syncCosmeticsRef.current = (app) => {
      syncCosmeticMeshes(app);
    };
    syncWeaponEnchantRef.current = (level) => {
      playerEntity?.setWeaponEnchantLevel(level);
    };

    const addFloatingNum = (text: string, color: string, x: number, y: number, z: number) => {
      floatingNums.push({
        id: nextFloatId++,
        text,
        color,
        worldPos: new THREE.Vector3(x, y, z),
        createdAt: performance.now(),
      });
    };

    const getGroundY = (x: number, z: number, refY?: number): number => {
      if (dungeon) return dungeon.getHeight(x, z, refY);
      const tY = terrain ? terrain.getHeight(x, z) : 8.95;
      if (worldObjects) return worldObjects.getSurfaceY(x, z, tY, refY);
      return tY;
    };

    const clampPlayerBounds = (
      nx: number,
      nz: number,
      ox = playerX,
      oz = playerZ
    ): { x: number; z: number } => {
      if (dungeon) return dungeon.resolveMove(ox, oz, nx, nz, playerY);
      const halfBound = terrain ? terrain.hHalf - 16 : 980;
      return {
        x: Math.max(-halfBound, Math.min(halfBound, nx)),
        z: Math.max(-halfBound, Math.min(halfBound, nz)),
      };
    };

    const syncActiveMobsAroundPlayer = (nowSec: number) => {
      if (!spawnIndex) return;
      if (nowSec - lastSpawnScanAt < 1.2) return;
      lastSpawnScanAt = nowSec;

      for (const [uid, mob] of activeMobs) {
        const d = Math.hypot(mob.x - playerX, mob.z - playerZ);
        if (d > MOB_DESPAWN_RADIUS) {
          mobGroup.remove(mob.entity.group);
          mob.entity.dispose();
          activeMobs.delete(uid);
          if (selectedMobIdRef.current === uid) {
            cbRef.current.onSelectMob(null);
          }
        }
      }

      const nearby = spawnIndex.queryNear(playerX, playerZ, MOB_ACTIVE_RADIUS, MAX_ACTIVE_MOBS);
      for (const sp of nearby) {
        if (activeMobs.has(sp.uid)) continue;
        const mdl = mobModelCache.get(sp.resolvedBinKey);
        if (!mdl) continue;

        const ent = new ChrEntityInstance(mdl, SKY_COLOR);
        const gy = getGroundY(sp.homeX, sp.homeZ);
        ent.group.position.set(sp.homeX, gy + sp.groundOffset, sp.homeZ);
        ent.group.rotation.y = sp.facing + Math.PI;
        ent.group.scale.setScalar(sp.scale);
        ent.setTint(sp.tint[0], sp.tint[1], sp.tint[2]);
        if (sp.isBoss) {
          const halo = new THREE.Mesh(bossHaloGeo, bossHaloMat);
          halo.position.y = 0.08;
          ent.group.add(halo);
        }
        ent.group.userData = { mobId: sp.uid };
        ent.group.traverse((child: THREE.Object3D) => {
          child.userData = { mobId: sp.uid };
        });
        mobGroup.add(ent.group);

        const maxHp = Math.round((95 + sp.level * 55) * (sp.isBoss ? 4.2 : 1));
        activeMobs.set(sp.uid, {
          id: sp.uid,
          name: sp.name,
          level: sp.level,
          modelKey: sp.resolvedBinKey,
          modelName: sp.modelName,
          passive: sp.resolvedBinKey === 'Ctl_Cow_01' || sp.resolvedBinKey === 'Ctl_Dog_01',
          isBoss: Boolean(sp.isBoss),
          homeX: sp.homeX,
          homeZ: sp.homeZ,
          x: sp.homeX,
          y: gy,
          z: sp.homeZ,
          tx: sp.homeX,
          tz: sp.homeZ,
          facing: sp.facing,
          hp: maxHp,
          maxHp,
          deadUntil: 0,
          deadStart: 0,
          hitFlashUntil: 0,
          atkUntil: 0,
          atkStart: 0,
          atkCount: 0,
          aggro: false,
          wanderWait: 1 + Math.random() * 3,
          nextMeleeAt: 0,
          animTime: Math.random() * 5,
          scale: sp.scale,
          tint: sp.tint,
          groundOffset: sp.groundOffset,
          entity: ent,
        });
      }

      // 2 ambient starter town animals near Apulune (Map 1 only)
      if (currentMapId === 1) {
        const cowId = 990001;
        const dogId = 990002;
        const cowMdl = mobModelCache.get('Ctl_Cow_01');
        if (cowMdl && !activeMobs.has(cowId) && Math.hypot(playerX + 195, playerZ - 522) < MOB_ACTIVE_RADIUS) {
          const ent = new ChrEntityInstance(cowMdl, SKY_COLOR);
          const cowY = getGroundY(-195, 522);
          ent.group.position.set(-195, cowY, 522);
          ent.group.scale.setScalar(0.41);
          ent.group.userData = { mobId: cowId };
          ent.group.traverse((c: THREE.Object3D) => { c.userData = { mobId: cowId }; });
          mobGroup.add(ent.group);
          activeMobs.set(cowId, {
            id: cowId, name: 'Vaca de Apulune', level: 1, modelKey: 'Ctl_Cow_01', modelName: 'Ctl_Cow_01', passive: true,
            homeX: -195, homeZ: 522, x: -195, y: cowY, z: 522, tx: -195, tz: 522, facing: 2.4,
            hp: 200, maxHp: 200, deadUntil: 0, deadStart: 0, hitFlashUntil: 0, atkUntil: 0,
            atkStart: 0, atkCount: 0, aggro: false, wanderWait: 2, nextMeleeAt: 0, animTime: 0, scale: 0.41,
            tint: [1, 1, 1], groundOffset: 0, entity: ent,
          });
        }
        const dogMdl = mobModelCache.get('Ctl_Dog_01');
        if (dogMdl && !activeMobs.has(dogId) && Math.hypot(playerX + 212, playerZ - 516) < MOB_ACTIVE_RADIUS) {
          const ent = new ChrEntityInstance(dogMdl, SKY_COLOR);
          const dogY = getGroundY(-212, 516);
          ent.group.position.set(-212, dogY, 516);
          ent.group.scale.setScalar(1.75);
          ent.group.userData = { mobId: dogId };
          ent.group.traverse((c: THREE.Object3D) => { c.userData = { mobId: dogId }; });
          mobGroup.add(ent.group);
          activeMobs.set(dogId, {
            id: dogId, name: 'Perro Guardián', level: 1, modelKey: 'Ctl_Dog_01', modelName: 'Ctl_Dog_01', passive: true,
            homeX: -212, homeZ: 516, x: -212, y: dogY, z: 516, tx: -212, tz: 516, facing: 1.2,
            hp: 150, maxHp: 150, deadUntil: 0, deadStart: 0, hitFlashUntil: 0, atkUntil: 0,
            atkStart: 0, atkCount: 0, aggro: false, wanderWait: 2, nextMeleeAt: 0, animTime: 0, scale: 1.75,
            tint: [1, 1, 1], groundOffset: 0, entity: ent,
          });
        }
      }
    };

    const disposeCurrentWorld = () => {
      for (const mob of activeMobs.values()) {
        mobGroup.remove(mob.entity.group);
        mob.entity.dispose();
      }
      activeMobs.clear();
      cbRef.current.onSelectMob(null);

      for (const npc of activeNpcs) {
        npcGroup.remove(npc.entity.group);
        npc.entity.dispose();
      }
      activeNpcs.length = 0;
      activeNpcById.clear();
      liveServerNpcs.clear();
      pendingServerNpcLoad.clear();

      for (const b of spellBolts) disposeThreeGroup(b.group);
      spellBolts.length = 0;
      for (const dm of activeDropMeshes.values()) {
        dropGroup.remove(dm.group);
      }
      activeDropMeshes.clear();
      pendingMeleeHits.length = 0;
      targetRing.visible = false;
      pendingAttack = null;
      actClip = null;
      actHold = false;
      actLocks = false;
      actIsCombat = false;

      if (terrain) {
        worldRoot.remove(terrain.mesh);
        terrain.dispose();
        terrain = null;
      }
      if (dungeon) {
        worldRoot.remove(dungeon.group);
        dungeon.dispose();
        dungeon = null;
      }
      if (worldObjects) {
        worldRoot.remove(worldObjects.group);
        worldObjects.dispose();
        worldObjects = null;
      }
      if (effectsWorld) {
        worldRoot.remove(effectsWorld.group);
        effectsWorld.dispose();
        effectsWorld = null;
      }
      spawnIndex = null;
    };

    // Async real Shaiya world loading for any Field or Dungeon map
    const loadMapWorld = async (targetMapId: number, arrX?: number, arrZ?: number) => {
      const serial = ++mapLoadSerial;
      const cfg = getMapConfig(targetMapId);
      isWorldLoading = true;
      currentMapId = cfg.id;
      sfx.setEnvironmentKind(cfg.kind);
      lastZoneCheck = -999;
      activePortals = getPortalsForMap(cfg.id);
      activeNpcsDefs = getNpcsForMap(cfg.id);
      portalPromptCooldownUntil = performance.now() + 4500;

      playerX = arrX ?? cfg.spawnX;
      playerZ = arrZ ?? cfg.spawnZ;
      playerY = cfg.kind === 'dungeon' ? 0 : 8.5;
      playerVy = 0;
      grounded = true;
      swimming = false;

      disposeCurrentWorld();

      SKY_COLOR.setRGB(cfg.fogColor[0], cfg.fogColor[1], cfg.fogColor[2]);
      scene.background = SKY_COLOR;
      renderer.setClearColor(SKY_COLOR, 1);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(SKY_COLOR);
        scene.fog.density = cfg.kind === 'dungeon' ? 0.0042 : 0.0014;
      }

      try {
        const activeLang = getStoredLanguage();
        const localizedMapName = translateMapName(cfg.name, activeLang);
        setLoadProgress(formatUiText(activeLang, 'msg.loadingMap', { name: localizedMapName }));
        let loadedHalf = cfg.hHalf;

        if (cfg.kind === 'dungeon') {
          const loadedDun = await loadShaiyaDungeon(
            `/shaiya/dungeon_${cfg.id}.bin`,
            cfg.id,
            cfg.hHalf,
            SKY_COLOR,
            cfg.hasMinimapPng
          );
          if (disposed || serial !== mapLoadSerial) {
            loadedDun.dispose();
            return;
          }
          dungeon = loadedDun;
          worldRoot.add(dungeon.group);
          dungeon.group.updateMatrixWorld(true);
          camDist = Math.min(camDist, 35.0);
          loadedHalf = dungeon.hHalf;
          const clamped = dungeon.clampPos(arrX ?? cfg.spawnX, arrZ ?? cfg.spawnZ);
          playerX = clamped.x;
          playerZ = clamped.z;
          playerY = dungeon.getHeight(playerX, playerZ);
          swimming = false;
          grounded = true;
          cbRef.current.onSwimStateChange?.(false);
          cbRef.current.onMinimapReady?.(dungeon.minimapUrl, dungeon.hHalf);
        } else {
          const loadedTerrain = await loadShaiyaTerrain(
            `/shaiya/terrain_${cfg.id}.bin`,
            `/shaiya/terrain_tex_${cfg.id}.bin`,
            SKY_COLOR,
            cfg.hHalf
          );
          if (disposed || serial !== mapLoadSerial) {
            loadedTerrain.dispose();
            return;
          }
          terrain = loadedTerrain;
          worldRoot.add(terrain.mesh);
          loadedHalf = terrain.hHalf;
          const clamped = clampPlayerBounds(arrX ?? cfg.spawnX, arrZ ?? cfg.spawnZ);
          playerX = clamped.x;
          playerZ = clamped.z;
          const gY = terrain.getHeight(playerX, playerZ);
          const depth = WATER_LEVEL - gY;
          if (depth > SWIM_ENTER) {
            swimming = true;
            grounded = false;
            playerY = WATER_LEVEL - SWIM_DROP;
            cbRef.current.onSwimStateChange?.(true);
          } else {
            swimming = false;
            grounded = true;
            playerY = gY;
            cbRef.current.onSwimStateChange?.(false);
          }
          cbRef.current.onMinimapReady?.(terrain.minimapUrl, terrain.hHalf);
        }

        playerVy = 0;
        petPos.set(playerX + 0.95, playerY + 1.2, playerZ - 0.55);
        petEntity?.group.position.copy(petPos);
        mountEntity?.group.position.set(playerX, playerY, playerZ);

        setLoadProgress(
          formatUiText(getStoredLanguage(), 'msg.loadingEntities', {
            name: translateMapName(cfg.name, getStoredLanguage()),
          })
        );
        const avoidPoints = [
          { x: cfg.spawnX, z: cfg.spawnZ },
          ...activePortals.map((p) => ({ x: p.x, z: p.z })),
          ...activeNpcsDefs.map((n) => ({ x: n.x, z: n.z })),
        ];
        const [objs, fxWorld, loadedEft, loadedSkfx, spawns] = await Promise.all([
          loadShaiyaObjects(`/shaiya/objects2_${cfg.id}.bin`, SKY_COLOR, 540, {
            mapId: cfg.id,
            isField: cfg.kind === 'field',
            hHalf: loadedHalf,
            sampleGroundY: (x, z) => getGroundY(x, z),
            minGroundY: WATER_LEVEL + 0.35,
            avoidPoints,
          }),
          loadShaiyaEffects('/shaiya/fx_1.bin', loadedHalf, SKY_COLOR, {
            showWater: cfg.kind === 'field',
            loadMapFx: true,
            mapId: cfg.id,
          }).catch((err) => {
            console.warn('Error cargando efectos del mapa:', err);
            return null;
          }),
          eftPlayer
            ? Promise.resolve(eftPlayer)
            : loadEftPack('/shaiya/eft_fx.bin').catch((err) => {
                console.warn('Error cargando EFT pack:', err);
                return null;
              }),
          skfxPlayer
            ? Promise.resolve(skfxPlayer)
            : loadSkfxPack('/shaiya/skfx.bin', '/shaiya/skill_fx.txt').catch(() => null),
          loadMapSpawns(loadedHalf, cfg.id),
        ]);

        if (disposed || serial !== mapLoadSerial) {
          objs.dispose();
          fxWorld?.dispose();
          if (!eftPlayer && loadedEft) loadedEft.dispose();
          if (!skfxPlayer && loadedSkfx) loadedSkfx.dispose();
          return;
        }

        // Inject swirling K_PORTAL VFX at all map portals
        if (fxWorld) {
          for (const pDef of activePortals) {
            const alreadyHas = fxWorld.instances.some(
              (inst) => inst.kind === FX_KIND.PORTAL && Math.hypot(inst.x - pDef.x, inst.z - pDef.z) < 18
            );
            if (!alreadyHas) {
              fxWorld.instances.push({
                kind: FX_KIND.PORTAL,
                x: pDef.x,
                y: getGroundY(pDef.x, pDef.z) + 1.35,
                z: pDef.z,
                scale: 1.25,
                phase: Math.abs(pDef.x * 0.13 + pDef.z * 0.07) % (Math.PI * 2),
              });
            }
          }
        }

        worldObjects = objs;
        worldRoot.add(worldObjects.group);
        worldObjects.updateVisibility(playerX, playerZ, true);

        if (fxWorld) {
          effectsWorld = fxWorld;
          worldRoot.add(effectsWorld.group);
        }

        if (!eftPlayer && loadedEft) {
          eftPlayer = loadedEft;
          worldRoot.add(eftPlayer.group);
        }
        if (!skfxPlayer && loadedSkfx) {
          skfxPlayer = loadedSkfx;
          worldRoot.add(skfxPlayer.group);
        }

        spawnIndex = spawns;

        if (!playerEntity) {
          await loadPlayerAppearance(appearanceRef.current);
          if (disposed || serial !== mapLoadSerial) return;
        }

        const uniqueNpcUrls = Array.from(new Set(activeNpcsDefs.map((n) => n.modelUrl)));
        await Promise.all(
          uniqueNpcUrls.map(async (url) => {
            try {
              await loadNpcModelCached(url);
            } catch {
              // ignore single NPC model load failure
            }
          })
        );
        if (disposed || serial !== mapLoadSerial) return;
        for (const npcDef of activeNpcsDefs) {
          try {
            const mdl = await loadNpcModelCached(npcDef.modelUrl);
            if (disposed || serial !== mapLoadSerial) return;
            const ent = new ChrEntityInstance(mdl, SKY_COLOR);
            const ny = getGroundY(npcDef.x, npcDef.z);
            ent.group.position.set(npcDef.x, ny, npcDef.z);
            ent.group.rotation.y = npcDef.facing + Math.PI;
            ent.group.scale.setScalar(npcDef.scale);
            ent.group.visible = Math.hypot(npcDef.x - playerX, npcDef.z - playerZ) < 130;
            ent.group.userData = { npcId: npcDef.id };
            ent.group.traverse((child: THREE.Object3D) => {
              child.userData = { npcId: npcDef.id };
            });
            npcGroup.add(ent.group);
            const entry: ActiveNpc = { def: npcDef, entity: ent, modelUrl: npcDef.modelUrl };
            activeNpcs.push(entry);
            activeNpcById.set(npcDef.id, entry);
          } catch {
            // ignore single NPC spawn failure
          }
        }
        const alreadyKnownServerNpcs = shaiyaClient.getServerNpcs();
        if (alreadyKnownServerNpcs.length > 0) {
          bridgeRef.current?.setServerNpcs?.(alreadyKnownServerNpcs);
        }

        const neededMobKeys = new Set<MobModelKey>();
        for (const sp of spawns.spawns) {
          if (!mobModelCache.has(sp.resolvedBinKey)) {
            neededMobKeys.add(sp.resolvedBinKey);
          }
        }
        if (cfg.id === 1) {
          if (!mobModelCache.has('Ctl_Cow_01')) neededMobKeys.add('Ctl_Cow_01');
          if (!mobModelCache.has('Ctl_Dog_01')) neededMobKeys.add('Ctl_Dog_01');
        }
        if (neededMobKeys.size > 0) {
          const curLang = getStoredLanguage();
          setLoadProgress(
            formatUiText(curLang, 'msg.loadingMobs', {
              name: translateMapName(cfg.name, curLang),
            })
          );
          await Promise.all(
            Array.from(neededMobKeys).map(async (key) => {
              const url = MOB_MODEL_URLS[key];
              if (!url) return;
              try {
                const mdl = await loadChrModel(url);
                if (disposed) {
                  mdl.dispose();
                  return;
                }
                const prev = mobModelCache.get(key);
                if (prev) {
                  mdl.dispose();
                } else {
                  mobModelCache.set(key, mdl);
                }
              } catch {
                // ignore single failure
              }
            })
          );
        }

        if (!disposed && serial === mapLoadSerial) {
          isWorldLoading = false;
          lastSpawnScanAt = -999;
          syncActiveMobsAroundPlayer(performance.now() / 1000);
          eftPlayer?.spawn('portal', playerX, playerY, playerZ, playerYaw, 0.48);
          lastSentX = playerX;
          lastSentZ = playerZ;
          for (const rp of remoteEntities.values()) {
            const snapped = Math.abs(rp.data.y) < 0.05 ? getGroundY(rp.dispX, rp.dispZ, rp.dispY) : rp.data.y;
            rp.dispY = snapped;
          }
          syncRemotePlayers(remotePlayersRef.current);
          cbRef.current.onPlayerMove?.(playerX, playerY, playerZ, playerYaw, 'IDLE', true);
          setLoadProgress('');
        }
      } catch (err) {
        if (!disposed && serial === mapLoadSerial) {
          isWorldLoading = false;
          setLoadProgress(err instanceof Error ? err.message : 'Error cargando mapa');
        }
      }
    };

    loadWorldRef.current = (targetMapId, arrX, arrZ) => {
      void loadMapWorld(targetMapId, arrX, arrZ);
    };

    emitStartedPosRef.current = () => {
      if (!isWorldLoading && (terrain || dungeon)) {
        cbRef.current.onPlayerMove?.(playerX, playerY, playerZ, playerYaw, 'IDLE', true);
      }
    };

    syncRemotePlayers(remotePlayersRef.current);
    void loadMapWorld(mapIdRef.current, arrivalRef.current?.x, arrivalRef.current?.z);

    const toggleSitAction = () => {
      if (!playerEntity || swimming || deadRef.current) return;
      const curLang = getStoredLanguage();
      if (actClip === 'DOWN' || actClip === 'SIT_') {
        if (actHold) {
          actTime = 0;
          actHold = false;
          actCancel = true;
          actReverse = actClip === 'DOWN';
          actDur = Math.max(0.2, playerEntity.clipDuration(actClip));
          cbRef.current.onEmoteFeedback?.(formatUiText(curLang, 'msg.emoteStand'));
        }
        return;
      }
      const clip = playerEntity.hasClip('DOWN') ? 'DOWN' : 'SIT_';
      if (!playerEntity.hasClip(clip)) return;
      cbRef.current.onCancelAutoMove?.();
      startActClip(clip, true, false, true, false);
      cbRef.current.onEmoteFeedback?.(formatUiText(curLang, 'msg.emoteSit'));
    };

    const triggerEmoteAction = (emote: EmoteId) => {
      if (!playerEntity || swimming || deadRef.current) return;
      if (emote === 'sentar') {
        toggleSitAction();
        return;
      }
      if (actClip && (actLocks || actIsCombat)) return;
      const curLang = getStoredLanguage();
      const clipMap: Record<
        Exclude<EmoteId, 'sentar'>,
        {
          clip: string;
          fallbackClip?: string;
          msgKey:
            | 'msg.emoteSalute'
            | 'msg.emoteBow'
            | 'msg.emoteTriumph'
            | 'msg.emoteTaunt'
            | 'msg.emoteLove'
            | 'msg.emoteLaugh'
            | 'msg.emoteClap'
            | 'msg.emoteStart'
            | 'msg.emoteDefeat'
            | 'msg.emoteInsult';
        }
      > = {
        saludo: { clip: 'EM02', msgKey: 'msg.emoteSalute' },
        suplicar: { clip: 'EM01', msgKey: 'msg.emoteBow' },
        triunfo: { clip: 'EM09', msgKey: 'msg.emoteTriumph' },
        provocar: { clip: 'EM08', msgKey: 'msg.emoteTaunt' },
        amor: { clip: 'EM02', fallbackClip: 'EM01', msgKey: 'msg.emoteLove' },
        reir: { clip: 'EM09', fallbackClip: 'EM02', msgKey: 'msg.emoteLaugh' },
        aplaudir: { clip: 'EM02', fallbackClip: 'EM09', msgKey: 'msg.emoteClap' },
        vamos: { clip: 'EM09', fallbackClip: 'EM02', msgKey: 'msg.emoteStart' },
        derrota: { clip: 'EM01', fallbackClip: 'DOWN', msgKey: 'msg.emoteDefeat' },
        insultar: { clip: 'EM08', fallbackClip: 'ATK1', msgKey: 'msg.emoteInsult' },
      };
      const entry = clipMap[emote];
      const chosenClip = entry
        ? playerEntity.hasClip(entry.clip)
          ? entry.clip
          : entry.fallbackClip && playerEntity.hasClip(entry.fallbackClip)
            ? entry.fallbackClip
            : null
        : null;
      if (!entry || !chosenClip) {
        cbRef.current.onEmoteFeedback?.(formatUiText(curLang, 'msg.emoteMissing'));
        return;
      }
      cbRef.current.onCancelAutoMove?.();
      startActClip(chosenClip, false, false, true, false);
      cbRef.current.onEmoteFeedback?.(formatUiText(curLang, entry.msgKey));
    };

    const spawnCelebrationPillar = (
      kind: 'level_up' | 'goddess_blessing',
      x: number,
      y: number,
      z: number
    ) => {
      const isBlessing = kind === 'goddess_blessing';
      const primaryColor = isBlessing ? 0xfef08a : 0xfacc15;
      const coreColor = isBlessing ? 0xe0f2fe : 0xfffbeb;
      const ringColor = isBlessing ? 0x93c5fd : 0xfde047;
      const pillarMat = new THREE.MeshBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const coreMat = new THREE.MeshBasicMaterial({
        color: coreColor,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColor,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const haloMat = new THREE.MeshBasicMaterial({
        color: primaryColor,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const group = new THREE.Group();
      group.position.set(x, y + 0.06, z);
      const pillarMesh = new THREE.Mesh(celPillarGeo, pillarMat);
      const coreMesh = new THREE.Mesh(celCoreGeo, coreMat);
      const ringMesh = new THREE.Mesh(celRingGeo, ringMat);
      const haloMesh = new THREE.Mesh(celHaloGeo, haloMat);
      haloMesh.position.y = 0.45;
      group.add(pillarMesh, coreMesh, ringMesh, haloMesh);
      celebrationGroup.add(group);
      celebrationPillars.push({
        group,
        pillarMat,
        coreMat,
        ringMat,
        haloMat,
        ringMesh,
        haloMesh,
        pillarMesh,
        age: 0,
        duration: isBlessing ? 2.6 : 2.15,
        kind,
      });
    };

    const spawnSkillVfx = (
      pair: SkillEftPair,
      x: number,
      y: number,
      z: number,
      yaw: number,
      phase: 'cast' | 'impact' | 'buff',
      scaleOverride?: number
    ) => {
      if (phase === 'cast') {
        const sc = scaleOverride ?? pair.castScale ?? 0.9;
        if (pair.cast) {
          eftPlayer?.spawn(pair.cast, x, y, z, yaw, sc);
        }
        if (
          pair.skfxCast &&
          (!pair.cast || pair.skfxCast.toLowerCase() !== pair.cast.toLowerCase())
        ) {
          skfxPlayer?.playEffectByName(pair.skfxCast, { x, y, z }, yaw, -1, 0, sc * 1.05);
        }
        return;
      }

      const sc = scaleOverride ?? pair.impactScale ?? 1.0;
      let skfxDrewImpact = false;
      if (pair.skfxImpact && skfxPlayer?.hasEffectName(pair.skfxImpact)) {
        skfxDrewImpact = skfxPlayer.playEffectByName(pair.skfxImpact, { x, y, z }, yaw, -1, 0, sc);
      }
      if (pair.skfxExtra && skfxPlayer?.hasEffectName(pair.skfxExtra)) {
        skfxPlayer.playEffectByName(pair.skfxExtra, { x, y, z }, yaw, -1, 0.08, sc * 1.05);
      }
      const sameName =
        pair.impact.toLowerCase() === (pair.skfxImpact ?? '').toLowerCase();
      if (pair.isCelebration || !skfxDrewImpact || !sameName) {
        eftPlayer?.spawn(pair.impact, x, y, z, yaw, sc);
      }
      if (pair.isCelebration) {
        spawnCelebrationPillar(pair.isCelebration, x, y, z);
      }
    };

    const executeStrike = (target: ActiveMob, req: AttackRequest) => {
      if (!playerEntity) return;
      playerYaw = Math.atan2(target.x - playerX, target.z - playerZ);

      comboIdx = comboWindow > 0 ? (comboIdx % 3) + 1 : 1;
      const wClass = appearanceRef.current.weaponClass;
      const ap =
        req.attackStyle === 'magic'
          ? (playerEntity.hasClip('MAT1') ? 'MAT' : attackPrefixFor(wClass))
          : req.attackStyle === 'arrow'
            ? (playerEntity.hasClip('BAT1') ? 'BAT' : attackPrefixFor(wClass))
            : attackPrefixFor(wClass);

      let atkClip = `${ap}${comboIdx}`;
      if (!playerEntity.hasClip(atkClip)) {
        comboIdx = 1;
        atkClip = `${ap}1`;
      }
      if (!playerEntity.hasClip(atkClip)) {
        atkClip = 'ATK1';
      }
      comboWindow = 1.45;
      startActClip(atkClip, false, false, true, false, true);
      readyTime = 3.5;
      sfx.playWeaponAttack(wClass, req.attackStyle);

      const isMountedStrike = Boolean(
        !swimming && appearanceRef.current.mounted && appearanceRef.current.mountId && mountEntity
      );
      const eftPair = resolveSkillEftPair(req.skillId, req.attackStyle, req.accent);
      const hitColorHex = req.accent || (req.attackStyle === 'arrow' ? '#86efac' : req.attackStyle === 'magic' ? '#ff7b3b' : '#f59e0b');
      _vfxCol.set(hitColorHex);

      if (isMountedStrike) {
        mountSkillPulse = 0.55;
      }

      if (req.attackStyle === 'melee') {
        const impactEft = eftPair.impact || 'IN_sa_slasher';
        pendingMeleeHits.push({
          targetMobId: target.id,
          damage: req.damage,
          impactEft,
          impactPair: eftPair,
          impactScale: eftPair.impactScale ?? 1.0,
          yaw: playerYaw,
          triggerAt: performance.now() + 140,
        });
        return;
      }

      // Authentic .EFT + skfx.bin caster aura at launch
      spawnSkillVfx(
        eftPair,
        playerX,
        playerY + (isMountedStrike ? 1.85 : 1.25),
        playerZ,
        playerYaw,
        'cast',
        eftPair.castScale ?? 0.9
      );

      // Projectile carrier (arrow bolt mesh or pure .EFT particle stream)
      const boltGroup = new THREE.Group();
      if (req.attackStyle === 'arrow') {
        const shaftMat = new THREE.MeshBasicMaterial({ color: _vfxCol.clone() });
        const tipMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.92, 6), shaftMat);
        shaft.rotation.x = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 5), tipMat);
        tip.rotation.x = Math.PI / 2;
        tip.position.z = 0.52;
        const fletch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.22), tipMat);
        fletch.position.z = -0.38;
        boltGroup.add(shaft, tip, fletch);
      }

      const startPos = new THREE.Vector3(playerX, playerY + (isMountedStrike ? 1.95 : 1.38), playerZ);
      boltGroup.position.copy(startPos);
      spellGroup.add(boltGroup);

      const dist = Math.hypot(target.x - playerX, target.z - playerZ);
      const dur =
        req.attackStyle === 'arrow'
          ? Math.max(0.14, Math.min(0.28, dist / 65))
          : Math.max(0.2, Math.min(0.36, dist / 52));

      spellBolts.push({
        group: boltGroup,
        startPos,
        targetMobId: target.id,
        progress: 0,
        duration: dur,
        damage: req.damage,
        style: req.attackStyle,
        impactEft: eftPair.impact,
        impactPair: eftPair,
        impactScale: eftPair.impactScale ?? 1.0,
        color: _vfxCol.clone(),
        lastTrailAt: 0,
        hitApplied: false,
      });
    };

    const executePvpStrike = (target: ActiveRemotePlayer, req: AttackRequest) => {
      if (!playerEntity) return;
      playerYaw = Math.atan2(target.dispX - playerX, target.dispZ - playerZ);
      comboIdx = comboWindow > 0 ? (comboIdx % 3) + 1 : 1;
      const wClass = appearanceRef.current.weaponClass;
      const ap =
        req.attackStyle === 'magic'
          ? (playerEntity.hasClip('MAT1') ? 'MAT' : attackPrefixFor(wClass))
          : req.attackStyle === 'arrow'
            ? (playerEntity.hasClip('BAT1') ? 'BAT' : attackPrefixFor(wClass))
            : attackPrefixFor(wClass);
      let atkClip = `${ap}${comboIdx}`;
      if (!playerEntity.hasClip(atkClip)) {
        comboIdx = 1;
        atkClip = `${ap}1`;
      }
      if (!playerEntity.hasClip(atkClip)) atkClip = 'ATK1';
      comboWindow = 1.45;
      startActClip(atkClip, false, false, true, false, true);
      readyTime = 3.5;
      sfx.playWeaponAttack(wClass, req.attackStyle);
      const eftPair = resolveSkillEftPair(req.skillId, req.attackStyle, req.accent);
      if (req.attackStyle === 'melee') {
        pendingMeleeHits.push({
          targetRemoteId: target.data.id,
          damage: req.damage,
          impactEft: eftPair.impact || 'IN_sa_slasher',
          impactPair: eftPair,
          impactScale: eftPair.impactScale ?? 1.0,
          yaw: playerYaw,
          triggerAt: performance.now() + 140,
          pvpReq: req,
        });
        return;
      }
      spawnSkillVfx(eftPair, playerX, playerY + 1.25, playerZ, playerYaw, 'cast', eftPair.castScale ?? 0.9);
      const hitColorHex = req.accent || (req.attackStyle === 'arrow' ? '#86efac' : '#ff7b3b');
      _vfxCol.set(hitColorHex);
      const boltGroup = new THREE.Group();
      if (req.attackStyle === 'arrow') {
        const shaftMat = new THREE.MeshBasicMaterial({ color: _vfxCol.clone() });
        const tipMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.92, 6), shaftMat);
        shaft.rotation.x = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 5), tipMat);
        tip.rotation.x = Math.PI / 2;
        tip.position.z = 0.52;
        boltGroup.add(shaft, tip);
      } else {
        const orbMat = new THREE.MeshBasicMaterial({
          color: _vfxCol.clone(),
          transparent: true,
          opacity: 0.9,
        });
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), orbMat);
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), coreMat);
        boltGroup.add(orb, core);
      }
      const startPos = new THREE.Vector3(playerX, playerY + 1.38, playerZ);
      boltGroup.position.copy(startPos);
      spellGroup.add(boltGroup);
      const dist = Math.hypot(target.dispX - playerX, target.dispZ - playerZ);
      spellBolts.push({
        group: boltGroup,
        startPos,
        targetRemoteId: target.data.id,
        progress: 0,
        duration: Math.max(0.14, Math.min(0.32, dist / 58)),
        damage: req.damage,
        style: req.attackStyle,
        impactEft: eftPair.impact,
        impactPair: eftPair,
        impactScale: eftPair.impactScale ?? 1.0,
        color: _vfxCol.clone(),
        lastTrailAt: 0,
        hitApplied: true,
      });
      cbRef.current.onPvpAttackDispatch?.(target.data.id, req);
    };

    // Action bridge exposed to UI & combat HUD
    bridgeRef.current = {
      triggerAttack: (req) => {
        if (!playerEntity || deadRef.current) return;
        if (actClip && (actLocks || (actIsCombat && actTime < Math.min(actDur * 0.78, 0.72)))) return;

        // If targeting another player in PvP / Duel, route strike to PvP
        if (selectedRemotePlayerIdRef.current) {
          const rTarget = remoteEntities.get(selectedRemotePlayerIdRef.current);
          if (!rTarget || rTarget.data.dead) {
            cbRef.current.onCombatEvent({ type: 'no_target' });
            return;
          }
          const isDuelist = activeDuelOpponentIdRef.current === rTarget.data.id;
          const isPartyMate = partyIdsRef.current.has(rTarget.data.id);
          const isEnemyFaction = rTarget.data.faction !== localFactionRef.current;
          const inArena = isFreePvpArenaMap(currentMapId);
          if (!isDuelist && (isPartyMate || (!isEnemyFaction && !inArena))) {
            cbRef.current.onPvpAttackDispatch?.(rTarget.data.id, req);
            return;
          }
          cbRef.current.onCancelAutoMove?.();
          const maxRange =
            req.attackStyle === 'melee'
              ? Math.min(2.05, Math.max(1.35, req.rangeMeters * 0.55))
              : req.rangeMeters;
          const dist = Math.hypot(rTarget.dispX - playerX, rTarget.dispZ - playerZ);
          if (dist > maxRange) {
            if (actClip && actCancel) {
              actClip = null;
              actHold = false;
              actIsCombat = false;
            }
            const nowP = performance.now();
            pendingAttack = {
              ...req,
              rangeMeters: maxRange,
              targetRemoteId: rTarget.data.id,
              startedAt: nowP,
              lastProgressAt: nowP,
              bestDist: dist,
            };
            playerYaw = Math.atan2(rTarget.dispX - playerX, rTarget.dispZ - playerZ);
            return;
          }
          pendingAttack = null;
          executePvpStrike(rTarget, req);
          return;
        }

        let target: ActiveMob | undefined;
        if (selectedMobIdRef.current != null) {
          const cand = activeMobs.get(selectedMobIdRef.current);
          if (cand && cand.deadUntil === 0) target = cand;
        }
        if (!target) {
          let bestDist = 34;
          for (const m of activeMobs.values()) {
            if (m.deadUntil > 0 || m.passive) continue;
            const d = Math.hypot(m.x - playerX, m.z - playerZ);
            if (d < bestDist) {
              bestDist = d;
              target = m;
            }
          }
          if (target) {
            cbRef.current.onSelectMob(target.id);
          }
        }

        if (!target) {
          pendingAttack = null;
          cbRef.current.onCombatEvent({ type: 'no_target' });
          return;
        }

        cbRef.current.onCancelAutoMove?.();
        const effectiveRange =
          req.attackStyle === 'melee'
            ? Math.min(2.1, Math.max(1.25, Math.min(req.rangeMeters, 2.6) * 0.45 + target.scale * 0.30))
            : req.rangeMeters;
        const dist = Math.hypot(target.x - playerX, target.z - playerZ);

        if (dist > effectiveRange) {
          if (actClip && actCancel) {
            actClip = null;
            actHold = false;
            actIsCombat = false;
          }
          const nowP = performance.now();
          pendingAttack = {
            ...req,
            rangeMeters: effectiveRange,
            targetMobId: target.id,
            startedAt: nowP,
            lastProgressAt: nowP,
            bestDist: dist,
          };
          playerYaw = Math.atan2(target.x - playerX, target.z - playerZ);
          return;
        }

        pendingAttack = null;
        executeStrike(target, req);
      },
      playPvpHitFx: ({ attackerId, targetId, damage, style, skillId, accent, isLocalTarget }) => {
        const nowMs = performance.now();
        const attRemote = remoteEntities.get(attackerId);
        if (attRemote) {
          const atkDurMs = Math.round((attRemote.entity?.clipDuration('ATK1') ?? 0.85) * 1000);
          attRemote.atkStartMs = nowMs;
          attRemote.atkUntil = nowMs + Math.max(450, Math.min(1100, atkDurMs));
        }
        const pair = resolveSkillEftPair(skillId, style, accent);
        if (isLocalTarget) {
          sfx.playHitImpact(appearanceRef.current.weaponClass, style);
          addFloatingNum(`-${damage}`, '#f87171', playerX, playerY + 2.05, playerZ);
          spawnSkillVfx(pair, playerX, playerY, playerZ, playerYaw, 'impact', pair.impactScale ?? 1.0);
        } else {
          const tgt = remoteEntities.get(targetId);
          if (tgt) {
            tgt.hitFlashUntil = nowMs + 300;
            sfx.playHitImpact(appearanceRef.current.weaponClass, style);
            addFloatingNum(`-${damage}`, '#fde047', tgt.dispX, tgt.dispY + 2.1, tgt.dispZ);
            spawnSkillVfx(pair, tgt.dispX, tgt.dispY, tgt.dispZ, tgt.dispYaw, 'impact', pair.impactScale ?? 1.0);
          }
        }
      },
      spawnHealEffect: (amount, skillId) => {
        addFloatingNum(`+${amount} HP`, '#4ade80', playerX, playerY + 2.0, playerZ);
        const pair = resolveSkillEftPair(skillId ?? 'curacion', 'heal');
        spawnSkillVfx(pair, playerX, playerY, playerZ, playerYaw, 'buff', pair.impactScale ?? 1.0);
      },
      playAllyHealFx: ({ targetId, amount, isLocalTarget }) => {
        const pair = resolveSkillEftPair('curacion', 'heal');
        if (isLocalTarget) {
          sfx.playHeal();
          addFloatingNum(`+${amount} HP`, '#4ade80', playerX, playerY + 2.05, playerZ);
          spawnSkillVfx(pair, playerX, playerY, playerZ, playerYaw, 'buff', pair.impactScale ?? 1.0);
        } else {
          const tgt = remoteEntities.get(targetId);
          if (tgt) {
            sfx.playHeal();
            addFloatingNum(`+${amount} HP`, '#4ade80', tgt.dispX, tgt.dispY + 2.1, tgt.dispZ);
            spawnSkillVfx(pair, tgt.dispX, tgt.dispY, tgt.dispZ, tgt.dispYaw, 'buff', pair.impactScale ?? 1.0);
          }
        }
      },
      spawnBuffEffect: (skillName, accent, skillId) => {
        const hex = accent || '#60a5fa';
        addFloatingNum(skillName, hex, playerX, playerY + 2.1, playerZ);
        const pair = resolveSkillEftPair(skillId ?? 'concentracion', 'buff', hex);
        spawnSkillVfx(pair, playerX, playerY, playerZ, playerYaw, 'buff', pair.impactScale ?? 1.0);
      },
      toggleSit: toggleSitAction,
      triggerEmote: triggerEmoteAction,
      jump: () => {
        if (deadRef.current) return;
        if (grounded || swimming) {
          if (actClip && actCancel) actClip = null;
          if (playerEntity?.hasClip('JUMP') && !swimming) {
            startActClip('JUMP', false, false, false, false);
          }
          const wasSwimming = swimming;
          const isMountedJump = Boolean(
            !wasSwimming && appearanceRef.current.mounted && appearanceRef.current.mountId && mountEntity
          );
          playerVy = wasSwimming ? 6.8 : isMountedJump ? 6.9 : 6.0;
          grounded = false;
          if (isMountedJump) {
            mountSkillPulse = 0.42;
          }
          if (wasSwimming) {
            swimming = false;
            cbRef.current.onSwimStateChange?.(false);
            effectsWorld?.spawnSwimBurst(playerX, playerZ, true);
          }
          sfx.playJump();
        }
      },
      selectNearestMob: () => {
        let best: ActiveMob | null = null;
        let bestDist = 42;
        for (const m of activeMobs.values()) {
          if (m.deadUntil > 0) continue;
          const d = Math.hypot(m.x - playerX, m.z - playerZ);
          if (d < bestDist) {
            bestDist = d;
            best = m;
          }
        }
        cbRef.current.onSelectMob(best ? best.id : null);
        if (best) sfx.playUiClick();
      },
      selectNearestMobWithin: (radiusMeters, anchor) => {
        let best: ActiveMob | null = null;
        let bestDist = Math.max(8, radiusMeters);
        const maxAnchorDist = anchor ? Math.max(12, radiusMeters * 1.15) : Infinity;
        for (const m of activeMobs.values()) {
          if (m.deadUntil > 0 || m.passive) continue;
          if (anchor && Math.hypot(m.x - anchor.x, m.z - anchor.z) > maxAnchorDist) continue;
          const d = Math.hypot(m.x - playerX, m.z - playerZ);
          if (d <= bestDist) {
            bestDist = d;
            best = m;
          }
        }
        cbRef.current.onSelectMob(best ? best.id : null);
        if (best) autoWalkTarget = null;
        return Boolean(best);
      },
      walkTowardPoint: (tx, tz) => {
        const clamped = dungeon ? dungeon.clampPos(tx, tz) : clampPlayerBounds(tx, tz);
        autoWalkTarget = { x: clamped.x, z: clamped.z };
      },
      getAutoCombatSnapshot: () => {
        const sel = selectedMobIdRef.current != null ? activeMobs.get(selectedMobIdRef.current) : undefined;
        const selAlive = Boolean(sel && sel.deadUntil === 0);
        return {
          busy: Boolean((actClip && (actLocks || actIsCombat)) || pendingAttack),
          manualMoving: lastWantManualMove,
          sitting: actClip === 'DOWN' || actClip === 'SIT_',
          swimming,
          playerX,
          playerZ,
          selectedMobAlive: selAlive,
          selectedMobDist: sel && selAlive ? Math.hypot(sel.x - playerX, sel.z - playerZ) : null,
        };
      },
      teleportTo: (tx: number, tz: number, destMapId?: number) => {
        if (destMapId != null && destMapId !== currentMapId) {
          cbRef.current.onRequestMapTravel?.(destMapId, tx, tz);
          return;
        }
        actClip = null;
        actHold = false;
        actLocks = false;
        actIsCombat = false;
        pendingAttack = null;
        autoWalkTarget = null;
        portalPromptCooldownUntil = performance.now() + 4500;
        const clamped = dungeon ? dungeon.clampPos(tx, tz) : clampPlayerBounds(tx, tz);
        playerX = clamped.x;
        playerZ = clamped.z;
        const gY = getGroundY(playerX, playerZ);
        const depth = dungeon ? -999 : WATER_LEVEL - gY;
        if (depth > SWIM_ENTER) {
          swimming = true;
          grounded = false;
          playerY = WATER_LEVEL - SWIM_DROP;
          effectsWorld?.spawnSwimBurst(playerX, playerZ, true);
          sfx.playWaterEnter();
          cbRef.current.onSwimStateChange?.(true);
        } else {
          swimming = false;
          grounded = true;
          playerY = gY;
          cbRef.current.onSwimStateChange?.(false);
        }
        playerVy = 0;
        if (!swimming) {
          eftPlayer?.spawn('portal', playerX, playerY, playerZ, playerYaw, 0.44);
        }
        worldObjects?.updateVisibility(playerX, playerZ, true);
        lastSpawnScanAt = -999;
        syncActiveMobsAroundPlayer(performance.now() / 1000);
        lastSentX = playerX;
        lastSentZ = playerZ;
        cbRef.current.onPlayerMove?.(playerX, playerY, playerZ, playerYaw, 'IDLE', true);
      },
      pickupNearestDrop: () => {
        let bestDrop: GroundDropEntity | null = null;
        let bestDist = 7.5;
        for (const dm of activeDropMeshes.values()) {
          const d = Math.hypot(dm.data.x - playerX, dm.data.z - playerZ);
          if (d < bestDist) {
            bestDist = d;
            bestDrop = dm.data;
          }
        }
        if (bestDrop) {
          cbRef.current.onPickupDrop?.(bestDrop);
        }
      },
      setServerNpcs: (serverList: ServerNpcState[]) => {
        if (disposed) return;
        const aliveObjIds = new Set<number>();
        const serialAtSync = mapLoadSerial;

        for (const sn of serverList) {
          if (!sn.npcType || !sn.npcTypeId) continue;
          aliveObjIds.add(sn.objectId);

          // 1. Update already-spawned live NPC
          const existingLive = liveServerNpcs.get(sn.objectId);
          if (existingLive) {
            existingLive.def.x = sn.x;
            existingLive.def.z = sn.z;
            existingLive.def.facing = sn.direction;
            const gy = getGroundY(sn.x, sn.z);
            existingLive.entity.group.position.set(sn.x, gy, sn.z);
            existingLive.entity.group.rotation.y = sn.direction + Math.PI;
            continue;
          }

          // 2. Bind to matching static/svmap NPC within 18m (avoids double rendering)
          const matchedStatic = activeNpcs.find(
            (n) =>
              !n.def.isServerLive &&
              n.def.npcType === sn.npcType &&
              n.def.npcTypeId === sn.npcTypeId &&
              Math.hypot(n.def.x - sn.x, n.def.z - sn.z) < 18
          );
          if (matchedStatic) {
            matchedStatic.def.serverObjectId = sn.objectId;
            matchedStatic.def.x = sn.x;
            matchedStatic.def.z = sn.z;
            matchedStatic.def.facing = sn.direction;
            const gy = getGroundY(sn.x, sn.z);
            matchedStatic.entity.group.position.set(sn.x, gy, sn.z);
            matchedStatic.entity.group.rotation.y = sn.direction + Math.PI;
            continue;
          }

          // 3. Dynamically spawn any missing live server NPC (e.g. maps without local .svmap)
          if (pendingServerNpcLoad.has(sn.objectId)) continue;
          const cat = lookupNpcByType(sn.npcType, sn.npcTypeId);
          if (!cat) continue;
          const npcId = `srv_npc_${sn.objectId}`;
          const npcDef: NpcDef = {
            id: npcId,
            name: cat.name,
            title: cat.title,
            modelUrl: cat.modelUrl,
            x: sn.x,
            y: sn.y,
            z: sn.z,
            facing: sn.direction,
            scale: 1.0,
            role: cat.role,
            npcType: sn.npcType,
            npcTypeId: sn.npcTypeId,
            merchantType: cat.merchantType,
            faction: cat.faction,
            serverObjectId: sn.objectId,
            isServerLive: true,
            greeting: cat.greeting || `${cat.name} te saluda.`,
          };
          pendingServerNpcLoad.add(sn.objectId);
          void loadNpcModelCached(npcDef.modelUrl)
            .then((mdl) => {
              pendingServerNpcLoad.delete(sn.objectId);
              if (disposed || serialAtSync !== mapLoadSerial) return;
              if (liveServerNpcs.has(sn.objectId)) return;
              const ent = new ChrEntityInstance(mdl, SKY_COLOR);
              const ny = getGroundY(npcDef.x, npcDef.z);
              ent.group.position.set(npcDef.x, ny, npcDef.z);
              ent.group.rotation.y = npcDef.facing + Math.PI;
              ent.group.scale.setScalar(npcDef.scale);
              ent.group.userData = { npcId: npcDef.id };
              ent.group.traverse((child: THREE.Object3D) => {
                child.userData = { npcId: npcDef.id };
              });
              npcGroup.add(ent.group);
              const entry: ActiveNpc = { def: npcDef, entity: ent, modelUrl: npcDef.modelUrl };
              activeNpcs.push(entry);
              activeNpcsDefs.push(npcDef);
              activeNpcById.set(npcDef.id, entry);
              liveServerNpcs.set(sn.objectId, entry);
            })
            .catch(() => {
              pendingServerNpcLoad.delete(sn.objectId);
            });
        }

        // Remove despawned live-only NPCs (0x0E02)
        for (const [objId, entry] of liveServerNpcs.entries()) {
          if (!aliveObjIds.has(objId)) {
            npcGroup.remove(entry.entity.group);
            entry.entity.dispose();
            liveServerNpcs.delete(objId);
            activeNpcById.delete(entry.def.id);
            const idx = activeNpcs.indexOf(entry);
            if (idx >= 0) activeNpcs.splice(idx, 1);
            const defIdx = activeNpcsDefs.findIndex((d) => d.id === entry.def.id);
            if (defIdx >= 0) activeNpcsDefs.splice(defIdx, 1);
          }
        }
      },
    };

    const syncGroundDrops = (drops: GroundDropEntity[]) => {
      const wantIds = new Set<string>();
      for (const dr of drops) {
        if (dr.mapId !== currentMapId) continue;
        wantIds.add(dr.id);
        if (!activeDropMeshes.has(dr.id)) {
          const visual = dropLib.buildDropGroup(dr);
          const g = visual.group;
          const gy = getGroundY(dr.x, dr.z, playerY);
          g.position.set(dr.x, gy, dr.z);
          g.userData = { dropId: dr.id };
          g.traverse((obj) => {
            obj.userData = { ...(obj.userData || {}), dropId: dr.id };
          });
          dropGroup.add(g);
          activeDropMeshes.set(dr.id, { data: dr, visual, group: g, baseY: gy });
        }
      }
      for (const [id, entry] of activeDropMeshes.entries()) {
        if (!wantIds.has(id)) {
          dropGroup.remove(entry.group);
          activeDropMeshes.delete(id);
        }
      }
    };
    syncGroundDropsRef.current = syncGroundDrops;
    syncGroundDrops(groundDropsRef.current);

    // Keyboard input
    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      keys.add(e.code);
      if (e.code === 'Space' && startedRef.current) {
        bridgeRef.current?.jump();
      }
      if (e.code === 'KeyE' && startedRef.current) {
        bridgeRef.current?.pickupNearestDrop?.();
      }
      if (e.code === 'Tab' && startedRef.current) {
        e.preventDefault();
        bridgeRef.current?.selectNearestMob();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Pointer / Touch camera drag, tap-to-target & long-press floating joystick anywhere on screen
    const raycaster = new THREE.Raycaster();
    const pointerDownPos = new Map<number, { x: number; y: number; time: number }>();
    const activePointers = new Map<number, { x: number; y: number }>();
    let lastPinchDist: number | null = null;
    let longPressTimer: number | null = null;
    let longPressCandidateId: number | null = null;
    let floatingPointerId: number | null = null;
    let floatingOrigin = { x: 0, y: 0 };

    const clearLongPressTimer = () => {
      if (longPressTimer !== null) {
        window.clearTimeout(longPressTimer);
        longPressTimer = null;
      }
      longPressCandidateId = null;
    };

    const deactivateFloatingStick = () => {
      if (floatingPointerId !== null) {
        floatingPointerId = null;
        joystickRef.current.x = 0;
        joystickRef.current.y = 0;
        setFloatingStick({ active: false, centerX: 0, centerY: 0, knobX: 0, knobY: 0 });
      }
    };

    const pickWorldEntityAtClientPos = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      // 1) Try Three.js mesh raycast against NPCs first
      const ndc = new THREE.Vector2(
        (localX / rect.width) * 2 - 1,
        -(localY / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);

      // 0) Try clicking 3D ground drops or projected drop tags first
      const dropHits = raycaster.intersectObjects(dropGroup.children, true);
      for (const hit of dropHits) {
        const dropId = hit.object.userData?.dropId as string | undefined;
        if (dropId && activeDropMeshes.has(dropId)) {
          cbRef.current.onPickupDrop?.(activeDropMeshes.get(dropId)!.data);
          return;
        }
      }
      let bestDropId: string | null = null;
      let bestDropDist = 42;
      for (const dtTag of lastDropTagsSnapshot) {
        if (!dtTag.visible) continue;
        const d = Math.hypot(localX - dtTag.screenX, localY - (dtTag.screenY + 14));
        if (d < bestDropDist) {
          bestDropDist = d;
          bestDropId = dtTag.id;
        }
      }
      if (bestDropId && activeDropMeshes.has(bestDropId)) {
        cbRef.current.onPickupDrop?.(activeDropMeshes.get(bestDropId)!.data);
        return;
      }

      const npcHits = raycaster.intersectObjects(npcGroup.children, true);
      for (const hit of npcHits) {
        const npcId = hit.object.userData?.npcId as string | undefined;
        if (npcId) {
          const npc = activeNpcsDefs.find((n) => n.id === npcId);
          if (npc) {
            sfx.playUiClick();
            cbRef.current.onSelectNpc(npc);
            return;
          }
        }
      }

      // 2) Try screen-space projected NPC tags
      let bestNpc: NpcDef | null = null;
      let bestNpcDist = 52;
      for (const nt of lastNpcTagsSnapshot) {
        if (!nt.visible) continue;
        const d = Math.hypot(localX - nt.screenX, localY - (nt.screenY + 34));
        if (d < bestNpcDist) {
          bestNpcDist = d;
          bestNpc = activeNpcsDefs.find((n) => n.id === nt.id) ?? null;
        }
      }
      if (bestNpc) {
        sfx.playUiClick();
        cbRef.current.onSelectNpc(bestNpc);
        return;
      }

      // 3) Try screen-space projected Portal tags
      let bestPortal: PortalDef | null = null;
      let bestPortalDist = 54;
      for (const pt of lastPortalTagsSnapshot) {
        if (!pt.visible) continue;
        const d = Math.hypot(localX - pt.screenX, localY - (pt.screenY + 26));
        if (d < bestPortalDist) {
          bestPortalDist = d;
          bestPortal = activePortals.find((p) => p.id === pt.id) ?? null;
        }
      }
      if (bestPortal) {
        sfx.playUiClick();
        cbRef.current.onOpenPortal(bestPortal);
        return;
      }

      // 4) Try Three.js mesh raycast against Remote Players
      const rpHits = raycaster.intersectObjects(remotePlayerGroup.children, true);
      for (const hit of rpHits) {
        const rpId = hit.object.userData?.remotePlayerId as string | undefined;
        if (rpId && remoteEntities.has(rpId)) {
          cbRef.current.onSelectMob(null);
          cbRef.current.onSelectRemotePlayer?.(rpId);
          sfx.playUiClick();
          return;
        }
      }

      // 4b) Fallback: screen-space projected remote player hitbox
      let bestRpId: string | null = null;
      let bestRpDist = 52;
      for (const rt of lastRemoteTagsSnapshot) {
        if (!rt.visible) continue;
        const d = Math.hypot(localX - rt.screenX, localY - (rt.screenY + 26));
        if (d < bestRpDist) {
          bestRpDist = d;
          bestRpId = rt.id;
        }
      }
      if (bestRpId) {
        cbRef.current.onSelectMob(null);
        cbRef.current.onSelectRemotePlayer?.(bestRpId);
        sfx.playUiClick();
        return;
      }

      // 5) Try Three.js mesh raycast against Mobs
      const hits = raycaster.intersectObjects(mobGroup.children, true);
      for (const hit of hits) {
        const mobId = hit.object.userData?.mobId as number | undefined;
        if (mobId != null) {
          const mob = activeMobs.get(mobId);
          if (mob && mob.deadUntil === 0) {
            cbRef.current.onSelectRemotePlayer?.(null);
            cbRef.current.onSelectMob(mobId);
            sfx.playUiClick();
            return;
          }
        }
      }

      // 6) Fallback: screen-space projected mob hitbox
      let closestId: number | null = null;
      let closestDist = 52;
      for (const tag of lastTagsSnapshot) {
        if (!tag.visible) continue;
        const d = Math.hypot(localX - tag.screenX, localY - (tag.screenY + 26));
        if (d < closestDist) {
          closestDist = d;
          closestId = tag.id;
        }
      }
      if (closestId != null) {
        cbRef.current.onSelectRemotePlayer?.(null);
        cbRef.current.onSelectMob(closestId);
        sfx.playUiClick();
      } else {
        cbRef.current.onSelectMob(null);
        cbRef.current.onSelectRemotePlayer?.(null);
      }
    };

    const getCameraPointerEntries = () =>
      Array.from(activePointers.entries()).filter(([pid]) => pid !== floatingPointerId);

    const onPointerDown = (e: PointerEvent) => {
      if (!startedRef.current) return;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture errors on synthetic pointers
      }
      const now = performance.now();
      pointerDownPos.set(e.pointerId, { x: e.clientX, y: e.clientY, time: now });
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      const camPtrs = getCameraPointerEntries();

      // Multitouch camera/zoom: never cancel an already-active floating joystick!
      if (camPtrs.length >= 2) {
        clearLongPressTimer();
        lastPinchDist = Math.hypot(
          camPtrs[0][1].x - camPtrs[1][1].x,
          camPtrs[0][1].y - camPtrs[1][1].y
        );
        return;
      }

      if (floatingEnabledRef.current && floatingPointerId === null && camPtrs.length === 1) {
        clearLongPressTimer();
        longPressCandidateId = e.pointerId;
        const originX = e.clientX;
        const originY = e.clientY;
        longPressTimer = window.setTimeout(() => {
          longPressTimer = null;
          if (
            longPressCandidateId !== e.pointerId ||
            floatingPointerId !== null ||
            getCameraPointerEntries().length !== 1
          ) {
            return;
          }
          const cur = activePointers.get(e.pointerId);
          if (!cur || Math.hypot(cur.x - originX, cur.y - originY) >= 10) return;

          longPressCandidateId = null;
          floatingPointerId = e.pointerId;
          floatingOrigin = { x: originX, y: originY };
          joystickRef.current.x = 0;
          joystickRef.current.y = 0;
          setFloatingStick({
            active: true,
            centerX: originX,
            centerY: originY,
            knobX: 0,
            knobY: 0,
          });
          sfx.playUiClick();
        }, 280);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activePointers.has(e.pointerId)) return;
      const prev = activePointers.get(e.pointerId)!;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (floatingPointerId === e.pointerId) {
        const radius = 44;
        let sx = (e.clientX - floatingOrigin.x) / radius;
        let sy = (e.clientY - floatingOrigin.y) / radius;
        const len = Math.hypot(sx, sy);
        if (len > 1) {
          sx /= len;
          sy /= len;
        }
        joystickRef.current.x = sx;
        joystickRef.current.y = -sy;
        setFloatingStick({
          active: true,
          centerX: floatingOrigin.x,
          centerY: floatingOrigin.y,
          knobX: sx,
          knobY: sy,
        });
        return;
      }

      if (longPressCandidateId === e.pointerId) {
        const down = pointerDownPos.get(e.pointerId);
        if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) >= 10) {
          clearLongPressTimer();
        }
      }

      const camPtrs = getCameraPointerEntries();
      if (camPtrs.length === 1) {
        const sens = 0.0045 * sensRef.current;
        camYaw += dx * sens;
        camPitch = Math.max(0.04, Math.min(1.18, camPitch + dy * sens));
      } else if (camPtrs.length === 2) {
        const dist = Math.hypot(
          camPtrs[0][1].x - camPtrs[1][1].x,
          camPtrs[0][1].y - camPtrs[1][1].y
        );
        if (lastPinchDist != null) {
          const maxCam = dungeon ? 35.0 : 55.0;
          const pinchSens = 0.014 + camDist * 0.0022;
          camDist = Math.max(0.3, Math.min(maxCam, camDist - (dist - lastPinchDist) * pinchSens));
        }
        lastPinchDist = dist;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (longPressCandidateId === e.pointerId) {
        clearLongPressTimer();
      }
      const wasFloating = floatingPointerId === e.pointerId;
      if (wasFloating) {
        deactivateFloatingStick();
      }
      const down = pointerDownPos.get(e.pointerId);
      pointerDownPos.delete(e.pointerId);
      activePointers.delete(e.pointerId);
      if (getCameraPointerEntries().length < 2) {
        lastPinchDist = null;
      }
      if (!wasFloating && down && performance.now() - down.time < 260) {
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        if (moved < 10) {
          pickWorldEntityAtClientPos(e.clientX, e.clientY);
        }
      }
    };

    const onWindowBlur = () => {
      clearLongPressTimer();
      deactivateFloatingStick();
      activePointers.clear();
      pointerDownPos.clear();
      lastPinchDist = null;
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onWheel = (e: WheelEvent) => {
      if (!startedRef.current) return;
      const maxCam = dungeon ? 35.0 : 55.0;
      const wheelSens = 0.0028 + camDist * 0.00055;
      camDist = Math.max(0.3, Math.min(maxCam, camDist + e.deltaY * wheelSens));
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('contextmenu', onContextMenu);
    canvas.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('blur', onWindowBlur);

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resizeCanvasRef.current = resize;
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    let lastTime = performance.now();
    let lastHudSync = 0;
    let lastMoveSyncAt = 0;
    let lastSentX = START_X;
    let lastSentZ = START_Z;
    let lastSentAnim: PlayerNetState['anim'] = 'IDLE';

    const animate = (nowMs: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.05, (nowMs - lastTime) / 1000));
      lastTime = nowMs;
      const nowSec = nowMs / 1000;

      if (comboWindow > 0) comboWindow = Math.max(0, comboWindow - dt);
      if (readyTime > 0) readyTime = Math.max(0, readyTime - dt);

      // Read combined movement (WASD + TouchJoystick)
      let moveX = joystickRef.current.x;
      let moveY = joystickRef.current.y;
      if (keys.has('KeyW') || keys.has('ArrowUp')) moveY += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) moveY -= 1;
      if (keys.has('KeyA')) moveX -= 1;
      if (keys.has('KeyD')) moveX += 1;
      if (keys.has('ArrowLeft')) camYaw -= 2.1 * dt;
      if (keys.has('ArrowRight')) camYaw += 2.1 * dt;
      if (startedRef.current) {
        const maxCamKey = dungeon ? 35.0 : 55.0;
        const zoomSpeed = (6.0 + camDist * 0.9) * dt;
        if (keys.has('NumpadAdd') || keys.has('Equal') || keys.has('PageUp')) {
          camDist = Math.max(0.3, camDist - zoomSpeed);
        }
        if (keys.has('NumpadSubtract') || keys.has('Minus') || keys.has('PageDown')) {
          camDist = Math.min(maxCamKey, camDist + zoomSpeed);
        }
      }

      const isDeadNow = Boolean(deadRef.current);
      if (isDeadNow && !wasDeadFrame) {
        deathElapsed = 0;
        pendingAttack = null;
        actClip = null;
        actHold = false;
        actLocks = false;
        actIsCombat = false;
      } else if (!isDeadNow && wasDeadFrame) {
        deathElapsed = 0;
      }
      wasDeadFrame = isDeadNow;
      if (isDeadNow) {
        deathElapsed += dt;
      }

      const wantManualMove = startedRef.current && !isDeadNow && Math.hypot(moveX, moveY) > 0.14;
      lastWantManualMove = wantManualMove;
      const activeAutoMove = startedRef.current && !isDeadNow ? autoMoveRef.current : 'none';
      const wantAutoMove = activeAutoMove !== 'none';
      const wantMove = wantManualMove || wantAutoMove;
      const isWalkingPace = !wantManualMove && activeAutoMove === 'walk';
      const canMove = !isDeadNow && (!actClip || !actLocks);

      if (wantMove) {
        pendingAttack = null;
        autoWalkTarget = null;
      } else if (pendingAttack) {
        autoWalkTarget = null;
      }

      if (actClip) {
        actTime += dt;
        if (!playerEntity || !playerEntity.hasClip(actClip)) {
          actClip = null;
          actHold = false;
          actLocks = false;
          actIsCombat = false;
        } else if (actCancel && (wantMove || pendingAttack)) {
          actClip = null;
          actHold = false;
          actIsCombat = false;
        } else if ((!actHold && actTime >= actDur) || !Number.isFinite(actTime) || (!actHold && actTime > 12)) {
          if (actLocks || actIsCombat) comboWindow = 1.4;
          actClip = null;
          actIsCombat = false;
        }
      }

      let isMoving = false;
      let moveBackwards = false;

      if (startedRef.current && !isWorldLoading) {
        if (wantManualMove && canMove) {
          const mag = Math.hypot(moveX, moveY);
          const clamped = Math.min(1, mag);
          const nx = moveX / mag;
          const ny = moveY / mag;
          isMoving = true;

          const fwdX = Math.sin(camYaw);
          const fwdZ = Math.cos(camYaw);
          const rightX = Math.cos(camYaw);
          const rightZ = -Math.sin(camYaw);

          const dirX = fwdX * ny + rightX * nx;
          const dirZ = fwdZ * ny + rightZ * nx;
          moveBackwards = ny < -0.5 && Math.abs(nx) < 0.4;
          const mId = appearanceRef.current.mountId;
          const mountMult =
            !swimming && appearanceRef.current.mounted && mId
              ? (MOUNT_SPECS[mId]?.speedMult ?? 1.68)
              : 1.0;
          const buffSpd = moveSpeedMultRef.current;
          const baseSpeed = swimming
            ? (moveBackwards ? SWIM_SPEED * 0.7 : SWIM_SPEED * clamped) * buffSpd
            : (moveBackwards ? BACK_SPEED * Math.min(1.45, mountMult) : RUN_SPEED * mountMult * clamped) * buffSpd;

          const nextBounds = clampPlayerBounds(
            playerX + dirX * baseSpeed * dt,
            playerZ + dirZ * baseSpeed * dt
          );
          playerX = nextBounds.x;
          playerZ = nextBounds.z;

          if (!moveBackwards) {
            const tgtYaw = Math.atan2(dirX, dirZ);
            let diff = tgtYaw - playerYaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            playerYaw += diff * Math.min(1, 12 * dt);
          }

          walkTime += dt * (swimming ? 1.0 : moveBackwards ? 1.0 : 1.15);
        } else if (wantAutoMove && canMove) {
          isMoving = true;
          const dirX = Math.sin(playerYaw);
          const dirZ = Math.cos(playerYaw);
          const mId = appearanceRef.current.mountId;
          const mountMult =
            !swimming && appearanceRef.current.mounted && mId
              ? (MOUNT_SPECS[mId]?.speedMult ?? 1.68)
              : 1.0;
          const isWalk = activeAutoMove === 'walk';
          const buffSpd = moveSpeedMultRef.current;
          const baseSpeed = swimming
            ? (isWalk ? SWIM_SPEED * 0.58 : SWIM_SPEED) * buffSpd
            : (isWalk
              ? WALK_SPEED * (mountMult > 1 ? Math.min(1.25, mountMult) : 1.0)
              : RUN_SPEED * mountMult) * buffSpd;

          const nextBounds = clampPlayerBounds(
            playerX + dirX * baseSpeed * dt,
            playerZ + dirZ * baseSpeed * dt
          );
          playerX = nextBounds.x;
          playerZ = nextBounds.z;

          walkTime += dt * (swimming ? (isWalk ? 0.72 : 1.0) : isWalk ? 0.95 : 1.15);
        } else if (pendingAttack && canMove) {
          if (pendingAttack.targetRemoteId) {
            const tRp = remoteEntities.get(pendingAttack.targetRemoteId);
            if (!tRp || tRp.data.dead) {
              pendingAttack = null;
              idleTime += dt;
            } else {
              const dx = tRp.dispX - playerX;
              const dz = tRp.dispZ - playerZ;
              const dist = Math.hypot(dx, dz);
              if (dist < pendingAttack.bestDist - 0.12) {
                pendingAttack.bestDist = dist;
                pendingAttack.lastProgressAt = nowMs;
              }
              if (dist <= pendingAttack.rangeMeters) {
                const req = pendingAttack;
                pendingAttack = null;
                executePvpStrike(tRp, req);
              } else if (
                nowMs - pendingAttack.startedAt > 4500 ||
                nowMs - pendingAttack.lastProgressAt > 950
              ) {
                pendingAttack = null;
                idleTime += dt;
              } else {
                isMoving = true;
                const mountMult =
                  !swimming && appearanceRef.current.mounted && appearanceRef.current.mountId
                    ? (MOUNT_SPECS[appearanceRef.current.mountId]?.speedMult ?? 1.68)
                    : 1.0;
                const speed = (swimming ? SWIM_SPEED : RUN_SPEED * mountMult) * moveSpeedMultRef.current;
                const step = Math.min(dist - pendingAttack.rangeMeters * 0.68, speed * dt);
                const dirX = dx / Math.max(0.0001, dist);
                const dirZ = dz / Math.max(0.0001, dist);
                const nextBounds = clampPlayerBounds(
                  playerX + dirX * step,
                  playerZ + dirZ * step
                );
                playerX = nextBounds.x;
                playerZ = nextBounds.z;
                const tgtYaw = Math.atan2(dirX, dirZ);
                let diff = tgtYaw - playerYaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                playerYaw += diff * Math.min(1, 14 * dt);
                walkTime += dt * (swimming ? 1.0 : 1.15);
              }
            }
          } else {
            const tMob = pendingAttack.targetMobId != null ? activeMobs.get(pendingAttack.targetMobId) : undefined;
            if (!tMob || tMob.deadUntil > 0) {
              pendingAttack = null;
              idleTime += dt;
            } else {
              const dx = tMob.x - playerX;
              const dz = tMob.z - playerZ;
              const dist = Math.hypot(dx, dz);
              if (dist < pendingAttack.bestDist - 0.12) {
                pendingAttack.bestDist = dist;
                pendingAttack.lastProgressAt = nowMs;
              }
              if (dist <= pendingAttack.rangeMeters) {
                const req = pendingAttack;
                pendingAttack = null;
                executeStrike(tMob, req);
              } else if (
                nowMs - pendingAttack.startedAt > 4500 ||
                nowMs - pendingAttack.lastProgressAt > 950
              ) {
                pendingAttack = null;
                idleTime += dt;
              } else {
                isMoving = true;
                const mountMult =
                  !swimming && appearanceRef.current.mounted && appearanceRef.current.mountId
                    ? (MOUNT_SPECS[appearanceRef.current.mountId]?.speedMult ?? 1.68)
                    : 1.0;
                const speed = (swimming ? SWIM_SPEED : RUN_SPEED * mountMult) * moveSpeedMultRef.current;
                const step = Math.min(dist - pendingAttack.rangeMeters * 0.68, speed * dt);
                const dirX = dx / Math.max(0.0001, dist);
                const dirZ = dz / Math.max(0.0001, dist);
                const nextBounds = clampPlayerBounds(
                  playerX + dirX * step,
                  playerZ + dirZ * step
                );
                playerX = nextBounds.x;
                playerZ = nextBounds.z;
                const tgtYaw = Math.atan2(dirX, dirZ);
                let diff = tgtYaw - playerYaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                playerYaw += diff * Math.min(1, 14 * dt);
                walkTime += dt * (swimming ? 1.0 : 1.15);
              }
            }
          }
        } else if (autoWalkTarget && canMove) {
          const dx = autoWalkTarget.x - playerX;
          const dz = autoWalkTarget.z - playerZ;
          const dist = Math.hypot(dx, dz);
          if (dist <= 1.25) {
            autoWalkTarget = null;
            idleTime += dt;
          } else {
            isMoving = true;
            const mountMult =
              !swimming && appearanceRef.current.mounted && appearanceRef.current.mountId
                ? (MOUNT_SPECS[appearanceRef.current.mountId]?.speedMult ?? 1.68)
                : 1.0;
            const speed = (swimming ? SWIM_SPEED : RUN_SPEED * mountMult) * moveSpeedMultRef.current;
            const step = Math.min(dist, speed * dt);
            const dirX = dx / Math.max(0.0001, dist);
            const dirZ = dz / Math.max(0.0001, dist);
            const nextBounds = clampPlayerBounds(
              playerX + dirX * step,
              playerZ + dirZ * step
            );
            playerX = nextBounds.x;
            playerZ = nextBounds.z;
            const tgtYaw = Math.atan2(dirX, dirZ);
            let diff = tgtYaw - playerYaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            playerYaw += diff * Math.min(1, 14 * dt);
            walkTime += dt * (swimming ? 1.0 : 1.15);
          }
        } else {
          idleTime += dt;
        }

        if (readyTime > 0 && !isMoving && !actClip) {
          readyPlayT += dt;
        } else {
          readyPlayT = 0;
        }

        // Gravity, terrain ground height & Shaiya water swimming physics
        const gY = getGroundY(playerX, playerZ, playerY);
        const waterDepth = dungeon ? -999 : WATER_LEVEL - gY;

        if (!grounded && !swimming) {
          playerVy -= 15.5 * dt;
          playerY += playerVy * dt;
          if (playerVy <= 0 && waterDepth > SWIM_ENTER && playerY <= WATER_LEVEL - SWIM_DROP) {
            playerY = WATER_LEVEL - SWIM_DROP;
            playerVy = 0;
            swimming = true;
            cbRef.current.onSwimStateChange?.(true);
            if (appearanceRef.current.mounted) cbRef.current.onAutoDismount?.();
            effectsWorld?.spawnSwimBurst(playerX, playerZ, true);
            sfx.playWaterEnter();
          } else if (playerY <= gY) {
            playerY = gY;
            playerVy = 0;
            grounded = true;
            sfx.playLand();
            if (appearanceRef.current.mounted && appearanceRef.current.mountId && mountEntity) {
              const mc = getMountElementColor(appearanceRef.current.mountId);
              effectsWorld?.spawnSkillBurst('mount_step', playerX, playerY, playerZ, mc.r, mc.g, mc.b, 1.5);
            }
          }
        } else {
          const prevSwim = swimming;
          if (!swimming && waterDepth > SWIM_ENTER) {
            swimming = true;
            grounded = false;
            actClip = null;
            actHold = false;
            actIsCombat = false;
            if (appearanceRef.current.mounted) cbRef.current.onAutoDismount?.();
            effectsWorld?.spawnSwimBurst(playerX, playerZ, true);
            sfx.playWaterEnter();
          } else if (swimming && waterDepth < SWIM_EXIT) {
            swimming = false;
            grounded = true;
          }
          if (swimming !== prevSwim) {
            cbRef.current.onSwimStateChange?.(swimming);
          }

          if (swimming) {
            swimClock += dt;
            const targetSwimY = WATER_LEVEL - SWIM_DROP + 0.05 * Math.sin(swimClock * 2.2);
            playerY += (targetSwimY - playerY) * Math.min(1, 8 * dt);

            const rippleInterval = isMoving ? 0.42 : 1.15;
            if (nowSec - lastSwimRippleAt > rippleInterval) {
              lastSwimRippleAt = nowSec;
              effectsWorld?.spawnSwimBurst(playerX, playerZ, false);
              if (isMoving) sfx.playSwimStroke();
            }
          } else {
            grounded = true;
            playerY = gY;

            if (isMoving && !actClip) {
              const stepHalf = Math.floor(walkTime * 2.4);
              if (stepHalf !== lastStepHalf) {
                lastStepHalf = stepHalf;
                const inShallow = !dungeon && gY < WATER_LEVEL - 0.05;
                sfx.playFootstep(inShallow, sfx.getSurfaceForMap(currentMapId));
                if (inShallow) {
                  effectsWorld?.spawnSwimBurst(playerX, playerZ, false);
                }
              }
            }
          }
        }

        // Update instanced world objects visibility + music zones + ambient audio
        worldObjects?.updateVisibility(playerX, playerZ);
        if (nowSec - lastZoneCheck > 1.5) {
          lastZoneCheck = nowSec;
          const activeCfg = getMapConfig(currentMapId);
          sfx.updateMusicZone(currentMapId, playerX, playerZ, activeCfg.bgm, activeCfg.faction);
        }
        if (nowSec - lastLocationTick > 0.75) {
          lastLocationTick = nowSec;
          cbRef.current.onPlayerLocationTick?.(playerX, playerZ);
          if (nowMs > portalPromptCooldownUntil) {
            for (const p of activePortals) {
              if (Math.hypot(playerX - p.x, playerZ - p.z) < 2.2) {
                portalPromptCooldownUntil = nowMs + 8000;
                sfx.playUiClick();
                cbRef.current.onOpenPortal(p);
                break;
              }
            }
          }
        }
        const netAnim: PlayerNetState['anim'] = isDeadNow
          ? 'DIE_'
          : actClip && (actLocks || actIsCombat)
            ? 'ATK1'
            : isMoving
              ? 'RUN_'
              : 'IDLE';
        const animChanged = netAnim !== lastSentAnim;
        const shouldSendMoved =
          animChanged ||
          (nowMs - lastMoveSyncAt > 110 &&
            (isMoving || Boolean(actClip) || Math.hypot(playerX - lastSentX, playerZ - lastSentZ) > 0.08));
        const shouldSendIdleKeepalive = nowMs - lastMoveSyncAt >= 4000;
        if (shouldSendMoved || shouldSendIdleKeepalive) {
          lastMoveSyncAt = nowMs;
          lastSentX = playerX;
          lastSentZ = playerZ;
          lastSentAnim = netAnim;
          cbRef.current.onPlayerMove?.(playerX, playerY, playerZ, playerYaw, netAnim);
        }
        if (effectsWorld) {
          sfx.updateEnvironmentAudio(dt, {
            waterfallDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.FALL]),
            streamDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.RIPPLE, FX_KIND.SPLASH]),
            fireDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.FIRE, FX_KIND.TORCH, FX_KIND.FORGE]),
            watermillDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.WATERMILL]),
            dripDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.DRIP]),
            lavaDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.LAVA, FX_KIND.FORGE]),
            fountainDist: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.FOUNTAIN, FX_KIND.FOUNTAIN_ENTRY]),
            hasLeaves: effectsWorld.nearestEmitterDist(playerX, playerZ, [FX_KIND.LEAF]) < 95,
            swimming,
          });
        }
        syncActiveMobsAroundPlayer(nowSec);
      } else {
        camYaw = START_YAW + Math.sin(nowSec * 0.14) * 0.35;
        idleTime += dt;
      }

      // Update player character animation (action clip -> mount -> swim -> move -> combat ready -> idle)
      if (mountSkillPulse > 0) {
        mountSkillPulse = Math.max(0, mountSkillPulse - dt * 1.8);
      }
      const activeMountSpec =
        !swimming && appearanceRef.current.mounted && appearanceRef.current.mountId
          ? MOUNT_SPECS[appearanceRef.current.mountId]
          : null;
      const isMountedActive = Boolean(activeMountSpec && mountEntity);
      if (mountEntity) {
        mountEntity.group.visible = isMountedActive;
        if (isMountedActive && activeMountSpec) {
          mountEntity.group.position.set(playerX, playerY + activeMountSpec.groundY, playerZ);
          mountEntity.group.rotation.y = playerYaw + Math.PI;
          if (mountSkillPulse > 0.16 && mountEntity.hasClip('BR__')) {
            mountEntity.updateAnimation('BR__', (0.55 - mountSkillPulse) * 1.4, false);
          } else if (!grounded && mountEntity.hasClip('JUMP')) {
            mountEntity.updateAnimation('JUMP', 0.25, false);
          } else if (isMoving) {
            const mClip = mountEntity.hasClip('RUN_')
              ? 'RUN_'
              : mountEntity.hasClip('WALK')
                ? 'WALK'
                : 'IDLE';
            const mountAnimTime = isWalkingPace ? walkTime * 0.56 : walkTime;
            mountEntity.updateAnimation(mClip, mountAnimTime, true, moveBackwards);
          } else {
            mountEntity.updateAnimation('IDLE', idleTime, true);
          }
          if (isMoving && grounded) {
            const paceTime = isWalkingPace ? walkTime * 0.56 : walkTime;
            const mountStepTick = Math.floor(paceTime * 3.1);
            if (mountStepTick !== lastMountStepTick) {
              lastMountStepTick = mountStepTick;
              const mc = getMountElementColor(appearanceRef.current.mountId);
              effectsWorld?.spawnSkillBurst('mount_step', playerX, playerY, playerZ, mc.r, mc.g, mc.b, 1.0);
            }
          }
        }
      }

      if (playerEntity) {
        if (
          isMountedActive &&
          actClip &&
          (actClip === 'DOWN' || actClip === 'SIT_' || actClip.startsWith('EM'))
        ) {
          actClip = null;
          actHold = false;
          actIsCombat = false;
        }
        if (isDeadNow && playerEntity.hasClip('DIE_')) {
          const dieDur = Math.max(0.4, playerEntity.clipDuration('DIE_'));
          playerEntity.updateAnimation('DIE_', Math.min(deathElapsed, Math.max(0.05, dieDur - 0.02)), false);
        } else if (actClip && playerEntity.hasClip(actClip)) {
          const clipTime = actHold ? Math.min(actTime, actDur) : actTime;
          playerEntity.updateAnimation(actClip, clipTime, false, actReverse);
        } else if (isMountedActive) {
          if (activeMountSpec?.standingRider) {
            const standClip = isMoving
              ? isWalkingPace
                ? (playerEntity.hasClip('WALK') ? 'WALK' : 'RUN_')
                : (playerEntity.hasClip('RUN_') ? 'RUN_' : 'WALK')
              : 'IDLE';
            playerEntity.updateAnimation(standClip, isMoving ? walkTime : idleTime, true);
          } else {
            const rideClip = isMoving
              ? (playerEntity.hasClip('VRUN')
                  ? 'VRUN'
                  : playerEntity.hasClip('VIDL')
                    ? 'VIDL'
                    : 'SIT_')
              : (playerEntity.hasClip('VIDL')
                  ? 'VIDL'
                  : playerEntity.hasClip('SIT_')
                    ? 'SIT_'
                    : 'IDLE');
            const rideAnimTime = isMoving
              ? (isWalkingPace ? walkTime * 0.56 : walkTime)
              : idleTime;
            playerEntity.updateAnimation(
              rideClip,
              rideClip === 'SIT_' ? 0.4 : rideAnimTime,
              rideClip !== 'SIT_'
            );
          }
        } else if (!grounded && !swimming && playerEntity.hasClip('JUMP')) {
          playerEntity.updateAnimation('JUMP', 0.25, false);
        } else if (swimming) {
          if (isMoving) {
            const swimClip = playerEntity.hasClip('SWIM') ? 'SWIM' : 'WALK';
            playerEntity.updateAnimation(swimClip, walkTime, true, moveBackwards && swimClip === 'WALK');
          } else {
            const floatClip = playerEntity.hasClip('SWNM') ? 'SWNM' : 'IDLE';
            playerEntity.updateAnimation(floatClip, idleTime, true);
          }
        } else if (isMoving) {
          const clip = moveBackwards
            ? (playerEntity.hasClip('BSTP') ? 'BSTP' : 'WALK')
            : isWalkingPace
              ? (playerEntity.hasClip('WALK') ? 'WALK' : 'RUN_')
              : (playerEntity.hasClip('RUN_') ? 'RUN_' : 'WALK');
          playerEntity.updateAnimation(clip, walkTime, true);
        } else if (readyTime > 0) {
          const rc = readyClipFor(appearanceRef.current.weaponClass);
          const readyClip = playerEntity.hasClip(rc) ? rc : (playerEntity.hasClip('RDY_') ? 'RDY_' : 'IDLE');
          playerEntity.updateAnimation(readyClip, readyPlayT, true);
        } else {
          const useAltIdle =
            playerEntity.hasClip('IDL1') && (idleTime % 10.5) > 8.2;
          playerEntity.updateAnimation(
            useAltIdle ? 'IDL1' : 'IDLE',
            useAltIdle ? (idleTime % 10.5) - 8.2 : idleTime,
            true
          );
        }

        let riderYawFix = 0;
        if (isMountedActive && activeMountSpec && mountEntity) {
          const mountRear = mountSkillPulse > 0 ? Math.sin(mountSkillPulse * Math.PI) * 0.14 : 0;
          const riderPos = computeMountRiderPlacement({
            mountEntity,
            mountSpec: activeMountSpec,
            riderEntity: playerEntity,
            mountWorldX: playerX,
            mountWorldY: playerY + activeMountSpec.groundY,
            mountWorldZ: playerZ,
            mountYaw: playerYaw,
            extraLift: mountRear,
          });
          playerEntity.group.position.set(riderPos.x, riderPos.y, riderPos.z);
          riderYawFix = riderPos.yawOffset;
        } else {
          playerEntity.group.position.set(playerX, playerY, playerZ);
        }
        playerEntity.group.rotation.y = playerYaw + Math.PI + riderYawFix;

        if (customGlbInstance) {
          customGlbInstance.updateFromChr(playerEntity, appearanceRef.current.customGlbCostume);
        }

        if (wingsEntity && activeWingsId) {
          const wSpec = WINGS_SPECS[activeWingsId];
          applyWingsAttachmentTransform({
            characterEntity: playerEntity,
            wingsEntity,
            wingsSpec: wSpec,
            customGlb: appearanceRef.current.customGlbCostume,
          });
          const wClip = (isMoving || !grounded) && wingsEntity.hasClip('RUN_') ? 'RUN_' : 'IDLE';
          const wRate = !grounded ? 1.45 : isMoving ? (isWalkingPace ? 0.72 : 1.2) : 0.9;
          wingsEntity.updateAnimation(wClip, nowSec * wRate, true);
        }
      }

      if (petEntity && activePetId) {
        const pSpec = PET_SPECS[activePetId];
        const tgtX = playerX + Math.cos(playerYaw) * 0.98 - Math.sin(playerYaw) * 0.48;
        const tgtZ = playerZ - Math.sin(playerYaw) * 0.98 - Math.cos(playerYaw) * 0.48;
        const tgtY = pSpec.flying
          ? playerY +
            pSpec.groundY +
            (isMountedActive ? 0.55 : 0) +
            Math.sin(nowSec * pSpec.hoverFreq) * pSpec.hoverAmp
          : getGroundY(tgtX, tgtZ, playerY) + pSpec.groundY;
        const dx = tgtX - petPos.x;
        const dz = tgtZ - petPos.z;
        const petDist = Math.hypot(dx, dz);
        const lerpF = Math.min(1, (petDist > 2.5 ? 9.5 : 6.2) * dt);
        petPos.x += dx * lerpF;
        petPos.y += (tgtY - petPos.y) * Math.min(1, 7.0 * dt);
        petPos.z += dz * lerpF;
        petEntity.group.position.copy(petPos);

        const targetPetYaw = petDist > 0.35 ? Math.atan2(dx, dz) : playerYaw;
        let yDiff = targetPetYaw - petYaw;
        while (yDiff > Math.PI) yDiff -= Math.PI * 2;
        while (yDiff < -Math.PI) yDiff += Math.PI * 2;
        petYaw += yDiff * Math.min(1, 9.5 * dt);
        petEntity.group.rotation.y = petYaw + Math.PI;

        const petRunning = petDist > 0.45 || isMoving;
        if (petRunning) {
          const pClip = petEntity.hasClip('RUN_') ? 'RUN_' : 'WALK';
          petEntity.updateAnimation(pClip, nowSec * 1.15, true);
        } else if (petEntity.hasClip('BR__') && nowSec % 11 > 8.6) {
          petEntity.updateAnimation('BR__', (nowSec % 11) - 8.6, false);
        } else {
          petEntity.updateAnimation('IDLE', nowSec, true);
        }
      }

      // Update NPC visibility & idle animations (distance-culled for 300+ NPCs/map)
      for (const npc of activeNpcs) {
        const d = Math.hypot(npc.def.x - playerX, npc.def.z - playerZ);
        const vis = d < 130;
        if (npc.entity.group.visible !== vis) {
          npc.entity.group.visible = vis;
        }
        if (d < 80) {
          npc.entity.updateAnimation('IDLE', nowSec + npc.def.x * 0.1, true);
        }
      }

      // Update active Shaiya mobs AI + skeletal animation
      let selectedTargetMob: ActiveMob | null = null;
      for (const mob of activeMobs.values()) {
        if (mob.deadUntil > 0) {
          if (nowMs >= mob.deadUntil) {
            mob.deadUntil = 0;
            mob.hp = mob.maxHp;
            mob.aggro = false;
            mob.x = mob.homeX;
            mob.z = mob.homeZ;
            mob.y = getGroundY(mob.homeX, mob.homeZ);
            mob.tx = mob.homeX;
            mob.tz = mob.homeZ;
            mob.entity.group.visible = true;
          } else {
            const elapsedDeath = (nowMs - mob.deadStart) / 1000;
            if (mob.entity.hasClip('DIE_')) {
              mob.entity.updateAnimation('DIE_', elapsedDeath, false);
            }
            mob.entity.group.visible = nowMs - mob.deadStart < 4800;
            continue;
          }
        }

        const distToPlayer = Math.hypot(playerX - mob.x, playerZ - mob.z);
        let mobMoving = false;
        let mobRunning = false;

        const prevMx = mob.x;
        const prevMz = mob.z;
        if (mob.aggro && !mob.passive && startedRef.current) {
          if (distToPlayer > 28) {
            mob.aggro = false;
            mob.tx = mob.homeX;
            mob.tz = mob.homeZ;
          } else if (distToPlayer > 2.2) {
            mob.tx = playerX;
            mob.tz = playerZ;
            const step = Math.min(distToPlayer - 1.9, 3.3 * dt);
            const dx = (playerX - mob.x) / distToPlayer;
            const dz = (playerZ - mob.z) / distToPlayer;
            mob.x += dx * step;
            mob.z += dz * step;
            mob.facing = Math.atan2(dx, dz);
            mobMoving = true;
            mobRunning = true;
          } else {
            mob.facing = Math.atan2(playerX - mob.x, playerZ - mob.z);
            if (nowMs > mob.nextMeleeAt) {
              mob.nextMeleeAt = nowMs + 1900;
              mob.atkStart = nowMs;
              mob.atkUntil = nowMs + 650;
              mob.atkCount++;
              const baseDmg = Math.max(4, Math.round(6 + mob.level * 2.2 + Math.random() * 5));
              const dmg = mob.isBoss ? Math.round(baseDmg * 1.9) : baseDmg;
              sfx.playMobAttack(mob.modelName || mob.modelKey);
              addFloatingNum(`-${dmg}`, '#f87171', playerX, playerY + 1.9, playerZ);
              cbRef.current.onCombatEvent({ type: 'hurt', mobName: mob.name, isBoss: Boolean(mob.isBoss), damage: dmg });
            }
          }
        } else {
          const mdx = mob.tx - mob.x;
          const mdz = mob.tz - mob.z;
          const md = Math.hypot(mdx, mdz);
          if (md > 0.25) {
            const step = Math.min(md, 1.35 * dt);
            mob.x += (mdx / md) * step;
            mob.z += (mdz / md) * step;
            mob.facing = Math.atan2(mdx, mdz);
            mobMoving = true;
          } else {
            mob.wanderWait -= dt;
            if (mob.wanderWait <= 0) {
              mob.wanderWait = 2.5 + Math.random() * 4.5;
              const ang = Math.random() * Math.PI * 2;
              const rad = 2.5 + Math.random() * 5.5;
              mob.tx = mob.homeX + Math.cos(ang) * rad;
              mob.tz = mob.homeZ + Math.sin(ang) * rad;
            }
          }
        }

        if (dungeon && (mob.x !== prevMx || mob.z !== prevMz)) {
          const mPos = dungeon.resolveMove(prevMx, prevMz, mob.x, mob.z, mob.y);
          mob.x = mPos.x;
          mob.z = mPos.z;
        }
        const mGy = getGroundY(mob.x, mob.z, mob.y);
        mob.y = mGy;
        mob.entity.group.position.set(mob.x, mGy + mob.groundOffset, mob.z);
        mob.entity.group.rotation.y = mob.facing + Math.PI;
        mob.animTime += dt * (mobRunning ? 1.25 : 1.0);

        if (nowMs < mob.hitFlashUntil) {
          mob.entity.setTint(1.45, 0.72, 0.72);
        } else {
          mob.entity.setTint(mob.tint[0], mob.tint[1], mob.tint[2]);
        }

        if (distToPlayer < 75) {
          if (nowMs < mob.atkUntil && mob.entity.hasClip('ATK1')) {
            const atkClip = mob.atkCount % 2 === 0 && mob.entity.hasClip('ATK2') ? 'ATK2' : 'ATK1';
            mob.entity.updateAnimation(atkClip, (nowMs - mob.atkStart) / 1000, false);
          } else if (nowMs < mob.hitFlashUntil && mob.entity.hasClip('DMGE')) {
            mob.entity.updateAnimation('DMGE', 0.12, false);
          } else if (mobMoving) {
            const c = mobRunning && mob.entity.hasClip('RUN_') ? 'RUN_' : 'WALK';
            mob.entity.updateAnimation(c, mob.animTime, true);
          } else {
            mob.entity.updateAnimation('IDLE', mob.animTime, true);
          }
        }

        if (mob.id === selectedMobIdRef.current) {
          selectedTargetMob = mob;
        }
      }

      // Update interpolated Remote Players in 3D (including mounts)
      let selectedRemoteTarget: ActiveRemotePlayer | null = null;
      const worldReadyForRemote = Boolean(terrain || dungeon);
      for (const rp of remoteEntities.values()) {
        const lerpF = Math.min(1, 11 * dt);
        const targetDist = Math.hypot(rp.data.x - rp.dispX, rp.data.z - rp.dispZ);
        if (targetDist > 28) {
          rp.dispX = rp.data.x;
          rp.dispZ = rp.data.z;
        } else {
          rp.dispX += (rp.data.x - rp.dispX) * lerpF;
          rp.dispZ += (rp.data.z - rp.dispZ) * lerpF;
        }
        const rpGroundY = worldReadyForRemote ? getGroundY(rp.dispX, rp.dispZ, rp.dispY) : rp.dispY;
        const safeTargetY =
          worldReadyForRemote && Math.abs(rp.data.y) < 0.05 ? rpGroundY : rp.data.y;
        rp.dispY += (safeTargetY - rp.dispY) * lerpF;
        let yDiff = rp.data.yaw - rp.dispYaw;
        while (yDiff > Math.PI) yDiff -= Math.PI * 2;
        while (yDiff < -Math.PI) yDiff += Math.PI * 2;
        rp.dispYaw += yDiff * Math.min(1, 12 * dt);
        rp.animTime += dt;

        const rpMoving = rp.data.anim === 'RUN_' || targetDist > 0.08;
        const rpMountSpec =
          rp.data.mounted && !rp.data.dead && rp.data.mountId && rp.mount && MOUNT_SPECS[rp.data.mountId]
            ? MOUNT_SPECS[rp.data.mountId]
            : null;
        const rpMountedActive = Boolean(rpMountSpec && rp.mount && rp.entity);

        if (rp.mount) {
          rp.mount.group.visible = rpMountedActive;
          if (rpMountedActive && rpMountSpec) {
            rp.mount.group.position.set(rp.dispX, rp.dispY + rpMountSpec.groundY, rp.dispZ);
            rp.mount.group.rotation.y = rp.dispYaw + Math.PI;
            if (rpMoving) {
              const mClip = rp.mount.hasClip('RUN_')
                ? 'RUN_'
                : rp.mount.hasClip('WALK')
                  ? 'WALK'
                  : 'IDLE';
              rp.mount.updateAnimation(mClip, rp.animTime * 1.15, true);
            } else {
              rp.mount.updateAnimation('IDLE', rp.animTime, true);
            }
          }
        }

        if (rp.entity) {
          if (nowMs < rp.hitFlashUntil) {
            rp.entity.setTint(1.45, 0.7, 0.7);
          } else {
            rp.entity.setTint(1, 1, 1);
          }

          if (rp.data.anim !== rp.lastNetAnim) {
            rp.lastNetAnim = rp.data.anim;
            if (rp.data.anim === 'ATK1' && rp.entity.hasClip('ATK1')) {
              const atkDurMs = Math.round(rp.entity.clipDuration('ATK1') * 1000);
              rp.atkStartMs = nowMs;
              rp.atkUntil = nowMs + Math.max(450, Math.min(1100, atkDurMs));
            }
          }

          if (rp.data.dead && rp.entity.hasClip('DIE_')) {
            rp.entity.updateAnimation('DIE_', 0.85, false);
          } else if (nowMs < rp.atkUntil && rp.entity.hasClip('ATK1')) {
            rp.entity.updateAnimation('ATK1', Math.max(0, (nowMs - rp.atkStartMs) / 1000), false);
          } else if (rp.data.anim === 'ATK1' && rp.entity.hasClip('ATK1')) {
            rp.entity.updateAnimation('ATK1', rp.animTime % 0.65, false);
          } else if (rpMountedActive && rpMountSpec) {
            if (rpMountSpec.standingRider) {
              const standClip = rpMoving ? (rp.entity.hasClip('RUN_') ? 'RUN_' : 'WALK') : 'IDLE';
              rp.entity.updateAnimation(standClip, rp.animTime, true);
            } else {
              const rideClip = rpMoving
                ? (rp.entity.hasClip('VRUN') ? 'VRUN' : rp.entity.hasClip('VIDL') ? 'VIDL' : 'SIT_')
                : (rp.entity.hasClip('VIDL') ? 'VIDL' : rp.entity.hasClip('SIT_') ? 'SIT_' : 'IDLE');
              rp.entity.updateAnimation(rideClip, rideClip === 'SIT_' ? 0.4 : rp.animTime, rideClip !== 'SIT_');
            }
          } else if (rpMoving) {
            const c = rp.entity.hasClip('RUN_') ? 'RUN_' : 'WALK';
            rp.entity.updateAnimation(c, rp.animTime * 1.15, true);
          } else {
            rp.entity.updateAnimation('IDLE', rp.animTime, true);
          }

          let rpYawFix = 0;
          if (rpMountedActive && rpMountSpec && rp.mount) {
            const riderPos = computeMountRiderPlacement({
              mountEntity: rp.mount,
              mountSpec: rpMountSpec,
              riderEntity: rp.entity,
              mountWorldX: rp.dispX,
              mountWorldY: rp.dispY + rpMountSpec.groundY,
              mountWorldZ: rp.dispZ,
              mountYaw: rp.dispYaw,
              extraLift: 0,
            });
            rp.entity.group.position.set(riderPos.x, riderPos.y, riderPos.z);
            rpYawFix = riderPos.yawOffset;
          } else {
            rp.entity.group.position.set(rp.dispX, rp.dispY, rp.dispZ);
          }
          rp.entity.group.rotation.y = rp.dispYaw + Math.PI + rpYawFix;

          if (rp.wings) {
            const wingAnim = rpMoving ? 'RUN_' : 'IDLE';
            rp.wings.updateAnimation(wingAnim, rp.animTime, true);
          }
          if (rp.customGlb) {
            rp.customGlb.updateFromChr(rp.entity, rp.data.costumeGlbMeta);
          }
        }
        if (rp.data.id === selectedRemotePlayerIdRef.current) {
          selectedRemoteTarget = rp;
        }
      }

      if (selectedRemoteTarget) {
        targetRing.visible = true;
        targetRing.position.set(
          selectedRemoteTarget.dispX,
          selectedRemoteTarget.dispY + 0.08,
          selectedRemoteTarget.dispZ
        );
        targetRing.scale.set(1.05, 1.05, 1);
        targetRing.rotation.z = nowSec * 1.6;
      } else if (selectedTargetMob && selectedTargetMob.deadUntil === 0) {
        targetRing.visible = true;
        targetRing.position.set(
          selectedTargetMob.x,
          selectedTargetMob.y + 0.08,
          selectedTargetMob.z
        );
        const ringScale = Math.max(0.7, Math.min(1.6, selectedTargetMob.scale));
        targetRing.scale.set(ringScale, ringScale, 1);
        targetRing.rotation.z = nowSec * 1.4;
      } else {
        targetRing.visible = false;
      }

      // Apply delayed melee hit impacts cleanly at weapon swing peak
      for (let i = pendingMeleeHits.length - 1; i >= 0; i--) {
        const mh = pendingMeleeHits[i];
        if (nowMs < mh.triggerAt) continue;
        pendingMeleeHits.splice(i, 1);
        if (mh.targetRemoteId && mh.pvpReq) {
          const rTarget = remoteEntities.get(mh.targetRemoteId);
          if (rTarget && !rTarget.data.dead) {
            if (mh.impactPair) {
              spawnSkillVfx(
                mh.impactPair,
                rTarget.dispX,
                rTarget.dispY + 0.65,
                rTarget.dispZ,
                mh.yaw,
                'impact',
                mh.impactScale
              );
            } else {
              eftPlayer?.spawn(
                mh.impactEft,
                rTarget.dispX,
                rTarget.dispY + 0.65,
                rTarget.dispZ,
                mh.yaw,
                mh.impactScale
              );
            }
            cbRef.current.onPvpAttackDispatch?.(rTarget.data.id, mh.pvpReq);
          }
        } else if (mh.targetMobId != null) {
          const target = activeMobs.get(mh.targetMobId);
          if (target && target.deadUntil === 0) {
            const ty = getGroundY(target.x, target.z);
            const centeredOnCaster =
              mh.impactEft === 'IN_sa_round' || mh.impactEft === 'DA_area_earthquake';
            const ix = centeredOnCaster ? playerX : target.x;
            const iy = centeredOnCaster ? playerY : ty + 0.65;
            const iz = centeredOnCaster ? playerZ : target.z;
            if (mh.impactPair) {
              spawnSkillVfx(mh.impactPair, ix, iy, iz, mh.yaw, 'impact', mh.impactScale);
            } else {
              eftPlayer?.spawn(mh.impactEft, ix, iy, iz, mh.yaw, mh.impactScale);
            }
            applyDamageToMob(target, mh.damage, 'melee', nowMs);
          }
        }
      }

      // Update spell bolts / arrows with authentic .EFT particle trails & impact bursts
      for (let i = spellBolts.length - 1; i >= 0; i--) {
        const b = spellBolts[i];
        b.progress += dt / b.duration;
        const tMob = b.targetMobId != null ? activeMobs.get(b.targetMobId) : undefined;
        const tRp = b.targetRemoteId != null ? remoteEntities.get(b.targetRemoteId) : undefined;
        const tx = tMob ? tMob.x : tRp ? tRp.dispX : null;
        const ty = tMob ? tMob.y : tRp ? tRp.dispY : null;
        const tz = tMob ? tMob.z : tRp ? tRp.dispZ : null;
        const tHeight = tMob ? tMob.entity.model.height * tMob.scale : (tRp?.entity?.model.height ?? 1.75);

        if (tx === null || ty === null || tz === null || b.progress >= 1) {
          if (tMob && tMob.deadUntil === 0 && !b.hitApplied) {
            b.hitApplied = true;
            if (b.impactPair) {
              spawnSkillVfx(b.impactPair, tMob.x, tMob.y, tMob.z, playerYaw, 'impact', b.impactScale);
            } else {
              eftPlayer?.spawn(b.impactEft, tMob.x, tMob.y, tMob.z, playerYaw, b.impactScale);
            }
            applyDamageToMob(tMob, b.damage, b.style, nowMs);
          }
          spellGroup.remove(b.group);
          disposeThreeGroup(b.group);
          spellBolts.splice(i, 1);
        } else {
          const endY = ty + tHeight * 0.6;
          const arcLift = b.style === 'arrow' ? 0.16 : 0.35;
          const nx = b.startPos.x + (tx - b.startPos.x) * b.progress;
          const ny = b.startPos.y + (endY - b.startPos.y) * b.progress + Math.sin(b.progress * Math.PI) * arcLift;
          const nz = b.startPos.z + (tz - b.startPos.z) * b.progress;
          b.group.position.set(nx, ny, nz);
          if (b.style === 'arrow') {
            b.group.lookAt(tx, endY, tz);
          }
          if (nowSec - b.lastTrailAt > 0.025) {
            b.lastTrailAt = nowSec;
            eftPlayer?.spawnTrailBurst(b.impactEft, nx, ny, nz, b.style === 'arrow' ? 0.32 : 0.55);
          }
        }
      }

      // World portals render their full fiery red vortex directly in ShaiyaEffectsWorld
      // (blue eftPlayer 'portal' burst is reserved for actual teleport casting).
      void lastPortalEftAt;

      // Position camera in Three.js world space (mirrored X relative to Shaiya coords)
      const effectiveCamDist = dungeon ? Math.min(camDist, 35.0) : camDist;
      const closeRatio = Math.max(0, Math.min(1, (3.2 - effectiveCamDist) / 1.95));
      const baseLookOffset = 1.55 - closeRatio * 0.2;
      const targetY = playerY + (isDeadNow ? 0.65 : baseLookOffset);
      let ex = playerX - Math.sin(camYaw) * effectiveCamDist * Math.cos(camPitch);
      let ez = playerZ - Math.cos(camYaw) * effectiveCamDist * Math.cos(camPitch);
      let ey = targetY + Math.sin(camPitch) * effectiveCamDist;
      const camGround = getGroundY(ex, ez, playerY) + 0.42;
      if (ey < camGround) ey = camGround;

      if (dungeon && dungeon.group.children.length > 0) {
        camHeadWorld.set(-playerX, playerY + 1.15, playerZ);
        camDesiredWorld.set(-ex, ey, ez);
        camRayDir.subVectors(camDesiredWorld, camHeadWorld);
        const rayLen = camRayDir.length();
        if (rayLen > 0.4) {
          camRayDir.divideScalar(rayLen);
          camRaycaster.set(camHeadWorld, camRayDir);
          camRaycaster.near = 0.25;
          camRaycaster.far = rayLen;
          const hits = camRaycaster.intersectObjects(dungeon.group.children, true);
          if (hits.length > 0 && hits[0].distance < rayLen) {
            const safeDist = Math.max(1.0, hits[0].distance - 0.35);
            camDesiredWorld.copy(camHeadWorld).addScaledVector(camRayDir, safeDist);
            ex = -camDesiredWorld.x;
            ey = camDesiredWorld.y;
            ez = camDesiredWorld.z;
          }
        }
      }

      camera.position.set(-ex, ey, ez);
      camera.lookAt(-playerX, targetY, playerZ);
      camera.updateMatrixWorld();

      // Update golden light pillars & expanding rune rings (level_up / goddess_blessing)
      for (let i = celebrationPillars.length - 1; i >= 0; i--) {
        const cp = celebrationPillars[i];
        cp.age += dt;
        const t = cp.age / cp.duration;
        if (t >= 1) {
          celebrationGroup.remove(cp.group);
          cp.pillarMat.dispose();
          cp.coreMat.dispose();
          cp.ringMat.dispose();
          cp.haloMat.dispose();
          celebrationPillars.splice(i, 1);
          continue;
        }
        // Keep centered on the player as they celebrate
        cp.group.position.set(playerX, playerY + 0.06, playerZ);
        const fade = t < 0.16 ? t / 0.16 : Math.pow(1 - (t - 0.16) / 0.84, 1.35);
        const isBless = cp.kind === 'goddess_blessing';
        cp.pillarMat.opacity = (isBless ? 0.38 : 0.34) * fade;
        cp.coreMat.opacity = (isBless ? 0.45 : 0.4) * fade;
        cp.ringMat.opacity = 0.82 * fade;
        cp.haloMat.opacity = 0.68 * fade;
        const pillarScaleXZ = 0.72 + Math.sin(Math.min(1, t * 2.2) * Math.PI * 0.5) * (isBless ? 0.85 : 0.58);
        cp.pillarMesh.scale.set(pillarScaleXZ, 0.7 + Math.min(1, t * 3.5) * 0.55, pillarScaleXZ);
        const ringScale = 0.55 + t * (isBless ? 3.2 : 2.3);
        cp.ringMesh.scale.setScalar(ringScale);
        cp.haloMesh.position.y = 0.25 + t * (isBless ? 4.4 : 3.2);
        const haloScale = 0.8 + Math.sin(t * Math.PI) * (isBless ? 1.1 : 0.75);
        cp.haloMesh.scale.setScalar(haloScale);
      }

      effectsWorld?.update(dt, ex, ez, camera);
      eftPlayer?.update(dt, camera);
      skfxPlayer?.update(dt, camera);
      renderer.render(scene, camera);

      // Animate ground loot: grounded coin piles stay flush; chests/sacks/vials/pouches bob & spin gently
      for (const dm of activeDropMeshes.values()) {
        if (dm.visual.groundedCoins) {
          dm.group.position.y = dm.baseY;
          const pulse = 1 + Math.sin(nowSec * 3.2 + dm.data.x) * 0.08;
          dm.visual.ringMesh.scale.setScalar(0.9 * pulse);
        } else {
          dm.group.position.y = dm.baseY + Math.sin(nowSec * 2.8 + dm.data.x) * dm.visual.floatAmp;
          if (dm.visual.spinTarget) {
            dm.visual.spinTarget.rotation.y = nowSec * 1.15;
          }
        }
      }

      // Update projected mob/NPC/portal/drop tags & minimap (~24Hz)
      if (startedRef.current && nowMs - lastHudSync > 42) {
        lastHudSync = nowMs;
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        const tags: ProjectedMobTag[] = [];
        const dropTags: ProjectedDropTag[] = [];
        const npcTags: ProjectedNpcTag[] = [];
        const portalTags: ProjectedPortalTag[] = [];
        const markers: MinimapMarker[] = [];

        for (const m of activeMobs.values()) {
          if (m.deadUntil > 0) continue;
          const dist = Math.hypot(m.x - playerX, m.z - playerZ);
          if (dist < 115) {
            markers.push({ id: m.id, x: m.x, z: m.z, kind: m.passive ? 'npc' : 'mob', name: m.name });
          }
          const isSel = m.id === selectedMobIdRef.current;
          if (!isSel && dist > (m.isBoss ? 44 : 28)) continue;

          const mobHeight = m.entity.model.height * m.scale;
          _proj.set(-m.x, m.y + mobHeight + 0.22, m.z);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.15 && Math.abs(_proj.y) < 1.15;
          tags.push({
            id: m.id,
            name: m.name,
            level: m.level,
            hp: m.hp,
            maxHp: m.maxHp,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist,
            visible,
            selected: isSel,
            hitRecently: nowMs < m.hitFlashUntil,
            passive: m.passive,
            isBoss: m.isBoss,
          });
        }

        for (const dm of activeDropMeshes.values()) {
          const dist = Math.hypot(dm.data.x - playerX, dm.data.z - playerZ);
          if (dist > 34) continue;
          _proj.set(-dm.data.x, dm.baseY + 0.55, dm.data.z);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.12 && Math.abs(_proj.y) < 1.12;
          dropTags.push({
            id: dm.data.id,
            name: dm.data.name,
            rarity: dm.data.rarity,
            isGold: dm.data.isGold,
            goldAmount: dm.data.goldAmount,
            qty: dm.data.qty,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist,
            visible,
          });
        }

        // NPCs projection + quest indicator (! / ?)
        const currentQuests = questsRef.current;
        for (const nDef of activeNpcsDefs) {
          const dist = Math.hypot(nDef.x - playerX, nDef.z - playerZ);
          if (dist < 85) {
            markers.push({ id: nDef.id, x: nDef.x, z: nDef.z, kind: 'npc', name: nDef.name });
          }
          if (dist > 38) continue;

          const relQuests = currentQuests.filter((q) => q.npcId === nDef.id && q.status !== 'turned_in');
          const hasReady = relQuests.some((q) => q.status === 'ready' || (q.status === 'active' && q.progress >= q.goal));
          const hasAvail = relQuests.some((q) => q.status === 'available');
          const questBadge = hasReady ? '?' : hasAvail ? '!' : null;

          _proj.set(-nDef.x, getGroundY(nDef.x, nDef.z) + 2.25, nDef.z);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.15 && Math.abs(_proj.y) < 1.15;
          npcTags.push({
            id: nDef.id,
            name: nDef.name,
            title: nDef.title,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist,
            visible,
            questBadge,
          });
        }

        // Portals projection + minimap pins
        for (const pDef of activePortals) {
          const matchedFx = effectsWorld?.instances.find(
            (inst) => inst.kind === FX_KIND.PORTAL && Math.hypot(inst.x - pDef.x, inst.z - pDef.z) < 18
          );
          const tagX = matchedFx ? matchedFx.x : pDef.x;
          const tagZ = matchedFx ? matchedFx.z : pDef.z;
          const dist = Math.hypot(pDef.x - playerX, pDef.z - playerZ);
          if (dist < 140) {
            markers.push({ id: pDef.id, x: tagX, z: tagZ, kind: 'portal', name: pDef.name });
          }
          if (dist > 45) continue;
          _proj.set(-tagX, getGroundY(tagX, tagZ) + 2.9, tagZ);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.15 && Math.abs(_proj.y) < 1.15;
          portalTags.push({
            id: pDef.id,
            name: pDef.name,
            destination: pDef.region,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist,
            visible,
          });
        }

        // Remote players projection + minimap pins
        const remoteTags: ProjectedRemotePlayerTag[] = [];
        const livePlayerName = playerNameRef.current;
        if (livePlayerName) {
          const pH = playerEntity?.model.height ?? 1.75;
          _proj.set(-playerX, playerY + pH + 0.05, playerZ);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.15 && Math.abs(_proj.y) < 1.15;
          remoteTags.push({
            id: 'local-player',
            name: livePlayerName,
            faction: localFactionRef.current,
            className: '',
            level: playerLevelRef.current,
            hp: playerHpRef.current,
            maxHp: playerMaxHpRef.current,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist: 0,
            visible,
            selected: false,
            inDuelWithMe: false,
            inMyParty: false,
            isEnemyFaction: false,
            dead: Boolean(deadRef.current),
            isMe: true,
          } as any);
        }
        for (const rp of remoteEntities.values()) {
          const dist = Math.hypot(rp.dispX - playerX, rp.dispZ - playerZ);
          const inParty = partyIdsRef.current.has(rp.data.id);
          const isSel = rp.data.id === selectedRemotePlayerIdRef.current;
          const inDuel = activeDuelOpponentIdRef.current === rp.data.id;
          const isEnemyFaction = rp.data.faction !== localFactionRef.current;
          if (dist < 260 || inParty || inDuel) {
            markers.push({
              id: rp.data.id,
              x: rp.dispX,
              z: rp.dispZ,
              kind: inParty ? 'party' : isEnemyFaction ? 'enemy' : 'ally',
              name: rp.data.name,
            });
          }
          if (!isSel && !inDuel && !inParty && dist > 220) continue;

          const rpH = rp.entity?.model.height ?? 1.75;
          _proj.set(-rp.dispX, rp.dispY + rpH + 0.05, rp.dispZ);
          _proj.project(camera);
          const visible = _proj.z < 1 && _proj.z > -1 && Math.abs(_proj.x) < 1.15 && Math.abs(_proj.y) < 1.15;
          remoteTags.push({
            id: rp.data.id,
            name: rp.data.name,
            faction: rp.data.faction,
            className: rp.data.className,
            level: rp.data.level,
            hp: rp.data.hp,
            maxHp: rp.data.maxHp,
            screenX: (_proj.x * 0.5 + 0.5) * w,
            screenY: (-_proj.y * 0.5 + 0.5) * h,
            dist,
            visible,
            selected: isSel,
            inDuelWithMe: inDuel,
            inMyParty: inParty,
            isEnemyFaction,
            dead: rp.data.dead,
            kill: rp.data.kill ?? 0,
            death: rp.data.death ?? 0,
          });
        }

        lastTagsSnapshot = tags;
        lastDropTagsSnapshot = dropTags;
        lastRemoteTagsSnapshot = remoteTags;
        lastNpcTagsSnapshot = npcTags;
        lastPortalTagsSnapshot = portalTags;
        cbRef.current.onProjectedTags(tags);
        cbRef.current.onProjectedDrops?.(dropTags);
        cbRef.current.onProjectedRemotePlayers?.(remoteTags);
        cbRef.current.onProjectedWorldMarkers?.(npcTags, portalTags);
        cbRef.current.onMinimapUpdate({ x: playerX, z: playerZ, yaw: playerYaw }, markers);
      }

      // Floating damage/EXP numbers DOM update
      if (floatOverlayRef.current) {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        const container = floatOverlayRef.current;
        for (let i = floatingNums.length - 1; i >= 0; i--) {
          if (nowMs - floatingNums[i].createdAt > 1100) {
            floatingNums.splice(i, 1);
          }
        }
        container.innerHTML = '';
        for (const fn of floatingNums) {
          const age = (nowMs - fn.createdAt) / 1100;
          _proj.set(-fn.worldPos.x, fn.worldPos.y + age * 1.15, fn.worldPos.z).project(camera);
          if (_proj.z > 1) continue;
          const sx = (_proj.x * 0.5 + 0.5) * w;
          const sy = (-_proj.y * 0.5 + 0.5) * h;
          const el = document.createElement('div');
          el.textContent = fn.text;
          el.style.position = 'absolute';
          el.style.left = `${sx}px`;
          el.style.top = `${sy}px`;
          el.style.transform = 'translate(-50%, -50%)';
          el.style.color = fn.color;
          el.style.opacity = `${Math.max(0, 1 - age * 0.9)}`;
          el.style.fontWeight = '700';
          el.style.fontSize = '14px';
          el.style.textShadow = '0 1px 3px #000, 0 0 6px #000';
          el.style.pointerEvents = 'none';
          container.appendChild(el);
        }
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      clearLongPressTimer();
      deactivateFloatingStick();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('contextmenu', onContextMenu);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('blur', onWindowBlur);

      for (const mob of activeMobs.values()) mob.entity.dispose();
      activeMobs.clear();
      for (const rp of remoteEntities.values()) disposeRemoteEntry(rp);
      remoteEntities.clear();
      for (const npc of activeNpcs) {
        npc.entity.dispose();
      }
      activeNpcs.length = 0;
      activeNpcById.clear();
      liveServerNpcs.clear();
      for (const nmdl of npcModelsToDispose) nmdl.dispose();
      npcModelsToDispose.clear();
      npcModelCache.clear();
      for (const mdl of mobModelCache.values()) mdl.dispose();
      mobModelCache.clear();
      for (const b of spellBolts) disposeThreeGroup(b.group);
      spellBolts.length = 0;
      pendingMeleeHits.length = 0;
      customGlbInstance?.dispose();
      wingsEntity?.dispose();
      petEntity?.dispose();
      mountEntity?.dispose();
      for (const cmdl of cosmeticModelsToDispose) cmdl.dispose();
      cosmeticModelsToDispose.clear();
      cosmeticModelCache.clear();
      playerEntity?.dispose();
      playerModelData?.dispose();
      for (const ap of armorPartsToDispose) {
        ap.geometry.dispose();
        ap.ownTexture?.texture.dispose();
      }
      primaryWeaponData?.dispose();
      shieldData?.dispose();
      eftPlayer?.dispose();
      skfxPlayer?.dispose();
      effectsWorld?.dispose();
      worldObjects?.dispose();
      dungeon?.dispose();
      terrain?.dispose();
      targetRingGeo.dispose();
      targetRingMat.dispose();
      bossHaloGeo.dispose();
      bossHaloMat.dispose();
      for (const cp of celebrationPillars) {
        celebrationGroup.remove(cp.group);
        cp.pillarMat.dispose();
        cp.coreMat.dispose();
        cp.ringMat.dispose();
        cp.haloMat.dispose();
      }
      celebrationPillars.length = 0;
      celPillarGeo.dispose();
      celCoreGeo.dispose();
      celRingGeo.dispose();
      celHaloGeo.dispose();
      dropLib.dispose();
      activeDropMeshes.clear();
      rendererRef.current = null;
      resizeCanvasRef.current = null;
      renderer.dispose();
    };
  }, [bridgeRef, joystickRef]);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="block w-full h-full touch-none select-none" />
      <FloatingJoystickWheel state={floatingStick} />
      <div ref={floatOverlayRef} className="pointer-events-none fixed inset-0 z-10 overflow-hidden" />
      {loadProgress && (
        <div className="pointer-events-none fixed top-16 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded bg-black/75 border border-[#8e6f38] text-xs text-[#f6d57a] font-medium shadow">
          {loadProgress}
        </div>
      )}
    </div>
  );
};
