const AUDIO_SETTINGS_KEY = 'shaiya_audio_settings_v1';

interface StoredAudioSettings {
  musicVolume: number;
  ambientVolume: number;
  sfxVolume: number;
}

function loadAudioSettings(): StoredAudioSettings {
  if (typeof window === 'undefined') {
    return { musicVolume: 0.8, ambientVolume: 0.75, sfxVolume: 0.85 };
  }
  try {
    const raw = window.localStorage.getItem(AUDIO_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredAudioSettings>;
      return {
        musicVolume: typeof parsed.musicVolume === 'number' ? Math.max(0, Math.min(1, parsed.musicVolume)) : 0.8,
        ambientVolume: typeof parsed.ambientVolume === 'number' ? Math.max(0, Math.min(1, parsed.ambientVolume)) : 0.75,
        sfxVolume: typeof parsed.sfxVolume === 'number' ? Math.max(0, Math.min(1, parsed.sfxVolume)) : 0.85,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { musicVolume: 0.8, ambientVolume: 0.75, sfxVolume: 0.85 };
}

export type TerrainSurfaceKind = 'grass' | 'earth' | 'sand' | 'snow' | 'stone';

interface MobStemManifestEntry {
  a: number; // max _att0X index (0..3)
  d: boolean; // has _die.ogg
}

// Verified stems present in /public/shaiya/sound/fx/mob_* so playback never triggers missing-file 404s.
const MOB_AUDIO_MANIFEST: Record<string, MobStemManifestEntry> = {
  ape: { a: 2, d: true }, apis_archer: { a: 3, d: true }, apis_knight: { a: 3, d: true }, apis_pawn: { a: 3, d: true },
  apis_queen: { a: 3, d: true }, arac: { a: 3, d: true }, arashilon: { a: 3, d: true }, arcane: { a: 3, d: true },
  armsm: { a: 2, d: true }, asmo: { a: 3, d: true }, astaroth: { a: 3, d: true }, baslk: { a: 2, d: true },
  bawii: { a: 3, d: true }, bear2: { a: 2, d: true }, bear: { a: 2, d: true }, beholder: { a: 2, d: true },
  boar: { a: 2, d: true }, bull: { a: 2, d: true }, chick: { a: 2, d: true }, cnmon: { a: 3, d: true },
  croc1: { a: 3, d: true }, croc2: { a: 3, d: true }, daksha: { a: 3, d: true }, deathknight: { a: 3, d: true },
  demf1: { a: 3, d: false }, demonic: { a: 3, d: true }, demr1: { a: 3, d: false }, destroyer: { a: 3, d: true },
  dewf1: { a: 3, d: false }, dewr1: { a: 3, d: false }, dike: { a: 2, d: false }, dragon01: { a: 3, d: true },
  dragon04: { a: 3, d: true }, dragon05: { a: 3, d: true }, dragon06: { a: 3, d: true }, dragoner03: { a: 3, d: true },
  dragoner: { a: 3, d: true }, dwarf: { a: 3, d: true }, elk: { a: 2, d: true }, elmm1: { a: 3, d: true },
  elmr1: { a: 2, d: true }, elwm1: { a: 2, d: false }, elwr1: { a: 3, d: false }, eral: { a: 3, d: true },
  ev11_02: { a: 3, d: false }, firedragon: { a: 3, d: true }, forima1: { a: 3, d: true }, forima2: { a: 3, d: true },
  forima3: { a: 3, d: true }, forima4: { a: 3, d: true }, fox: { a: 2, d: true }, gargyle2: { a: 3, d: true },
  gargyle: { a: 3, d: true }, gbln1: { a: 2, d: true }, gbln2: { a: 2, d: true }, gbln3: { a: 2, d: true },
  gbln4: { a: 2, d: true }, gbln5: { a: 2, d: true }, general: { a: 3, d: true }, ghost: { a: 3, d: true },
  gnome1: { a: 3, d: true }, golem1: { a: 3, d: true }, grudge: { a: 3, d: true }, gstone_new: { a: 0, d: true },
  guard01: { a: 2, d: true }, guard02: { a: 2, d: false }, guard03: { a: 1, d: true }, guard04: { a: 1, d: true },
  guardstone: { a: 1, d: true }, harpy: { a: 2, d: true }, hatch: { a: 3, d: true }, helltooth2: { a: 3, d: false },
  helltooth3: { a: 3, d: false }, helltooth: { a: 2, d: true }, homun1: { a: 2, d: true }, humf1: { a: 3, d: true },
  humm1: { a: 3, d: true }, huwf1: { a: 3, d: true }, huwm1: { a: 2, d: true }, hydra: { a: 3, d: true },
  ifrit: { a: 3, d: true }, imp: { a: 3, d: true }, inst: { a: 2, d: true }, irongolem1: { a: 2, d: true },
  jagu: { a: 2, d: true }, kobolt3: { a: 0, d: true }, kobolt: { a: 2, d: true }, leak: { a: 2, d: true },
  leop05: { a: 2, d: false }, leop: { a: 3, d: true }, loka1: { a: 3, d: true }, lord01: { a: 3, d: true },
  mago01: { a: 3, d: true }, mare: { a: 3, d: true }, matem: { a: 3, d: true }, matew: { a: 3, d: true },
  monkey_a01: { a: 2, d: true }, monkeyboss: { a: 3, d: true }, mouse: { a: 0, d: true }, naiad: { a: 3, d: true },
  nepen: { a: 3, d: true }, newyearcow: { a: 3, d: true }, nig: { a: 2, d: true }, orc1: { a: 0, d: true },
  orc2: { a: 2, d: true }, orc3: { a: 2, d: true }, orc4: { a: 3, d: true }, orc: { a: 2, d: false },
  pexie: { a: 3, d: true }, phoenx: { a: 3, d: true }, pig: { a: 1, d: true }, pilate3: { a: 3, d: true },
  pilate4: { a: 3, d: true }, pilate5: { a: 3, d: true }, pilate6: { a: 3, d: true }, pirate01: { a: 3, d: true },
  pirate02: { a: 3, d: true }, potal_guard: { a: 0, d: true }, pret01: { a: 3, d: true }, rend: { a: 2, d: true },
  salamd: { a: 3, d: true }, scor01: { a: 3, d: true }, scorp: { a: 3, d: true }, sdragon: { a: 3, d: true },
  sepulcher_new: { a: 0, d: true }, shai: { a: 3, d: true }, sheepboss: { a: 3, d: true }, sheepsmall: { a: 2, d: true },
  spdr: { a: 3, d: true }, sphinx: { a: 3, d: true }, succ: { a: 3, d: true }, sylph: { a: 3, d: true },
  tatoram: { a: 2, d: true }, thief01: { a: 3, d: true }, thief_hf01: { a: 3, d: true }, thief_hm01: { a: 3, d: true },
  thiefeg: { a: 3, d: true }, thiefem: { a: 3, d: true }, thiefhg: { a: 3, d: true }, toad: { a: 2, d: true },
  trol1: { a: 2, d: true }, trol2: { a: 3, d: true }, trol3: { a: 3, d: true }, undead1: { a: 2, d: true },
  undead2: { a: 2, d: true }, undead3: { a: 3, d: true }, undead5: { a: 3, d: true }, undead7: { a: 2, d: true },
  undine: { a: 2, d: true }, veloc: { a: 3, d: true }, vimm1: { a: 3, d: false }, vimr1: { a: 2, d: false },
  viper: { a: 3, d: true }, viwm1: { a: 3, d: false }, viwr1: { a: 2, d: false }, watm2: { a: 2, d: false },
  watm3: { a: 3, d: false }, watm: { a: 2, d: true }, werebear01: { a: 3, d: true }, weretiger: { a: 3, d: true },
  werewolf01: { a: 3, d: true }, winterer: { a: 3, d: true }, witch: { a: 3, d: true }, wolf: { a: 2, d: true },
  wyvern: { a: 3, d: true }, zomb06: { a: 2, d: true }, zomb10: { a: 2, d: true },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private bufferCache = new Map<string, Promise<AudioBuffer | null>>();
  private mobSoundMap = new Map<string, string>();
  private mobMapLoadStarted = false;
  private bgmAudio: HTMLAudioElement | null = null;
  private ambLayerAudio: HTMLAudioElement | null = null;
  private currentAmbTrack = '';
  private ambWind: HTMLAudioElement | null = null;
  private ambBird: HTMLAudioElement | null = null;
  private ambWaterfall: HTMLAudioElement | null = null;
  private ambStream: HTMLAudioElement | null = null;
  private ambFire: HTMLAudioElement | null = null;
  private ambWatermill: HTMLAudioElement | null = null;
  private ambDrip: HTMLAudioElement | null = null;
  private ambLava: HTMLAudioElement | null = null;
  private ambLeaves: HTMLAudioElement | null = null;
  private ambDungeonBed: HTMLAudioElement | null = null;
  private currentDungeonBedTrack = '';
  private currentBgm = '';
  private _muted = false;
  private _musicVolume = 0.8;
  private _ambientVolume = 0.75;
  private _sfxVolume = 0.85;
  private worldStarted = false;
  private menuStarted = false;
  private worldKind: 'field' | 'dungeon' = 'field';
  private activeMapId = 1;

  private waterfallVol = 0;
  private streamVol = 0;
  private fireVol = 0;
  private watermillVol = 0;
  private dripVol = 0;
  private lavaVol = 0;
  private leavesVol = 0;
  private dungeonBedVol = 0;
  private birdTimer = 4;
  private frogTimer = 6;
  private dripOneShotTimer = 5;
  private lastSwimStrokeAt = 0;
  private lastMobHurtAt = 0;
  private lastPlayerHurtAt = 0;

  constructor() {
    const saved = loadAudioSettings();
    this._musicVolume = saved.musicVolume;
    this._ambientVolume = saved.ambientVolume;
    this._sfxVolume = saved.sfxVolume;
  }

  private ensureMobSoundMapLoaded() {
    if (this.mobMapLoadStarted || typeof fetch === 'undefined') return;
    this.mobMapLoadStarted = true;
    fetch('/shaiya/mob_sound_map.txt')
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (!text) return;
        for (const rawLine of text.split(/\r?\n/)) {
          const line = rawLine.trim();
          if (!line) continue;
          const sep = line.indexOf('|');
          if (sep <= 0) continue;
          const model = line.slice(0, sep).trim().toLowerCase();
          const stem = line.slice(sep + 1).trim().toLowerCase().replace(/^mob_/, '');
          if (model && stem) {
            this.mobSoundMap.set(model, stem);
          }
        }
      })
      .catch(() => {
        // fallback pattern matcher handles misses safely
      });
  }

  private persistAudioSettings() {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        AUDIO_SETTINGS_KEY,
        JSON.stringify({
          musicVolume: this._musicVolume,
          ambientVolume: this._ambientVolume,
          sfxVolume: this._sfxVolume,
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  get muted(): boolean {
    return this._muted;
  }

  set muted(val: boolean) {
    this._muted = val;
    if (val) {
      this.bgmAudio?.pause();
      this.ambLayerAudio?.pause();
      this.ambWind?.pause();
      this.ambBird?.pause();
      this.ambWaterfall?.pause();
      this.ambStream?.pause();
      this.ambFire?.pause();
      this.ambWatermill?.pause();
      this.ambDrip?.pause();
      this.ambLava?.pause();
      this.ambLeaves?.pause();
      this.ambDungeonBed?.pause();
    } else {
      this.applyMusicVolume();
      this.applyAmbientBaseVolumes();
      if (this.bgmAudio && (this.worldStarted || this.menuStarted) && this._musicVolume > 0.01) {
        this.bgmAudio.play().catch(() => {});
      }
      if (this.worldStarted && this._ambientVolume > 0.01) {
        this.ambLayerAudio?.play().catch(() => {});
        if (this.worldKind === 'field') {
          this.ambWind?.play().catch(() => {});
          this.ambBird?.play().catch(() => {});
        }
      }
    }
  }

  get musicVolume(): number {
    return this._musicVolume;
  }

  set musicVolume(val: number) {
    this._musicVolume = Math.max(0, Math.min(1, val));
    this.applyMusicVolume();
    if (!this._muted && this.bgmAudio && (this.worldStarted || this.menuStarted)) {
      if (this._musicVolume <= 0.01) {
        this.bgmAudio.pause();
      } else if (this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
    }
    this.persistAudioSettings();
  }

  get ambientVolume(): number {
    return this._ambientVolume;
  }

  set ambientVolume(val: number) {
    this._ambientVolume = Math.max(0, Math.min(1, val));
    this.applyAmbientBaseVolumes();
    if (!this._muted && this.worldStarted) {
      if (this._ambientVolume <= 0.01) {
        this.ambLayerAudio?.pause();
        this.ambWind?.pause();
        this.ambBird?.pause();
        this.ambWaterfall?.pause();
        this.ambStream?.pause();
        this.ambFire?.pause();
        this.ambWatermill?.pause();
        this.ambDrip?.pause();
        this.ambLava?.pause();
        this.ambLeaves?.pause();
        this.ambDungeonBed?.pause();
      } else {
        this.ambLayerAudio?.play().catch(() => {});
        if (this.worldKind === 'dungeon') {
          this.ambWind?.pause();
          this.ambBird?.pause();
        } else {
          this.ambWind?.play().catch(() => {});
          this.ambBird?.play().catch(() => {});
        }
      }
    }
    this.persistAudioSettings();
  }

  get sfxVolume(): number {
    return this._sfxVolume;
  }

  set sfxVolume(val: number) {
    this._sfxVolume = Math.max(0, Math.min(1, val));
    this.persistAudioSettings();
  }

  private applyMusicVolume() {
    if (!this.bgmAudio) return;
    const base =
      this.currentBgm.startsWith('bgm_login') || this.currentBgm.startsWith('bgm_select')
        ? 0.44
        : 0.38;
    this.bgmAudio.volume = Math.max(0, Math.min(1, base * this._musicVolume));
  }

  private applyAmbientBaseVolumes() {
    if (this.ambLayerAudio) {
      this.ambLayerAudio.volume = Math.max(
        0,
        Math.min(1, (this.worldKind === 'dungeon' ? 0.32 : 0.24) * this._ambientVolume)
      );
    }
    if (this.ambWind) {
      this.ambWind.volume = Math.max(0, Math.min(1, 0.22 * this._ambientVolume));
    }
    if (this.ambBird) {
      this.ambBird.volume = Math.max(0, Math.min(1, 0.2 * this._ambientVolume));
    }
    if (this.ambWaterfall) {
      this.ambWaterfall.volume = Math.max(0, Math.min(1, this.waterfallVol * this._ambientVolume));
    }
    if (this.ambStream) {
      this.ambStream.volume = Math.max(0, Math.min(1, this.streamVol * this._ambientVolume));
    }
    if (this.ambFire) {
      this.ambFire.volume = Math.max(0, Math.min(1, this.fireVol * this._ambientVolume));
    }
    if (this.ambWatermill) {
      this.ambWatermill.volume = Math.max(0, Math.min(1, this.watermillVol * this._ambientVolume));
    }
    if (this.ambDrip) {
      this.ambDrip.volume = Math.max(0, Math.min(1, this.dripVol * this._ambientVolume));
    }
    if (this.ambLava) {
      this.ambLava.volume = Math.max(0, Math.min(1, this.lavaVol * this._ambientVolume));
    }
    if (this.ambLeaves) {
      this.ambLeaves.volume = Math.max(0, Math.min(1, this.leavesVol * this._ambientVolume));
    }
    if (this.ambDungeonBed) {
      this.ambDungeonBed.volume = Math.max(0, Math.min(1, this.dungeonBedVol * this._ambientVolume));
    }
  }

  private ensureCtx(): AudioContext | null {
    if (this._muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private loadOgg(path: string): Promise<AudioBuffer | null> {
    const existing = this.bufferCache.get(path);
    if (existing) return existing;
    const ctx = this.ensureCtx();
    if (!ctx) return Promise.resolve(null);

    const promise = fetch(path)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? ctx.decodeAudioData(buf) : null))
      .catch(() => null);
    this.bufferCache.set(path, promise);
    return promise;
  }

  private playOgg(
    path: string,
    volume = 0.6,
    fallback?: () => void,
    channel: 'sfx' | 'ambient' = 'sfx',
    playbackRate = 1.0
  ) {
    const chanVol = channel === 'ambient' ? this._ambientVolume : this._sfxVolume;
    if (this._muted || chanVol <= 0.01) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    this.loadOgg(path).then((audioBuf) => {
      if (this._muted) return;
      const effectiveVol = Math.max(
        0,
        Math.min(1, volume * (channel === 'ambient' ? this._ambientVolume : this._sfxVolume))
      );
      if (effectiveVol <= 0.005) return;
      if (audioBuf) {
        try {
          const src = ctx.createBufferSource();
          const gain = ctx.createGain();
          src.buffer = audioBuf;
          src.playbackRate.value = playbackRate;
          gain.gain.value = effectiveVol;
          src.connect(gain);
          gain.connect(ctx.destination);
          src.start();
          return;
        } catch {
          // fallback below
        }
      }
      fallback?.();
    });
  }

  public startMenuMusic(track: 'bgm_login001' | 'bgm_select01' | 'bgm_select02') {
    this.menuStarted = true;
    this.worldStarted = false;
    this.ambLayerAudio?.pause();
    this.ambWind?.pause();
    this.ambBird?.pause();
    this.ambWaterfall?.pause();
    this.ambStream?.pause();
    this.ambFire?.pause();
    this.ambWatermill?.pause();
    this.ambDrip?.pause();
    this.ambLava?.pause();
    this.ambLeaves?.pause();
    this.ambDungeonBed?.pause();
    this.ensureCtx();
    this.playMusic(track, true);
  }

  public setEnvironmentKind(kind: 'field' | 'dungeon') {
    this.worldKind = kind;
    this.applyAmbientBaseVolumes();
    if (kind === 'dungeon') {
      this.ambWind?.pause();
      this.ambBird?.pause();
      this.ambLeaves?.pause();
    } else {
      this.ambDungeonBed?.pause();
      if (this.worldStarted && !this._muted && this._ambientVolume > 0.01) {
        this.ambWind?.play().catch(() => {});
        this.ambBird?.play().catch(() => {});
      }
    }
  }

  public getAmbientMusicForMap(
    mapId: number,
    bgm?: string,
    faction?: string,
    kind: 'field' | 'dungeon' = 'field'
  ): string {
    if (mapId === 4 || mapId === 41 || mapId === 58 || mapId === 73 || mapId === 83 || mapId === 85) {
      return mapId === 41 || mapId === 83 ? 'amb_haunted' : 'amb_dungeon001';
    }
    if (mapId === 25 || mapId === 39 || mapId === 40 || mapId === 51 || mapId === 52 || mapId === 64 || mapId === 70 || bgm === 'pvp') {
      return mapId === 64 || mapId === 70 ? 'amb_dike' : 'amb_frontier';
    }
    if (kind === 'dungeon' || bgm === 'dungeon') {
      return 'amb_dungeon001';
    }
    if (faction === 'fury' || bgm === 'fury') return 'amb_fury';
    if (bgm === 'desert') return 'amb_dike';
    return 'amb_light';
  }

  public getSurfaceForMap(mapId: number): TerrainSurfaceKind {
    if (mapId === 4 || mapId === 39 || mapId === 40 || mapId === 41 || mapId === 42 || mapId === 54 || mapId === 58 || mapId === 73 || mapId === 83 || mapId === 85 || mapId === 90) {
      return 'stone';
    }
    if (mapId === 45 || mapId === 46) return 'sand';
    if (mapId === 28 || mapId === 29 || mapId === 68 || mapId === 69) return 'snow';
    if (mapId === 0 || mapId === 2 || mapId === 20 || mapId === 44 || mapId === 50 || mapId === 64 || mapId === 70 || mapId === 76) {
      return 'earth';
    }
    return 'grass';
  }

  public getTrackForMap(
    mapId: number,
    bgm?: string,
    faction?: string,
    x = 0,
    z = 0
  ): string {
    // Named iconic Shaiya maps & special zones
    if (mapId === 59 || mapId === 61 || bgm === 'wedding') return 'bgm_wedding';
    if (mapId === 35) return 'bgm_town01';
    if (mapId === 36) return 'BGM_deatheatertown';
    if (mapId === 42) return 'bgm_town02';
    if (mapId === 54) return 'bgm_town06';
    if (mapId === 90) return 'bgm_town09';
    if (mapId === 34) return 'bgm_goddess01';
    if (mapId === 75) return 'bgm_pantanassa';
    if (mapId === 76) return 'bgm_Theodores';
    if (mapId === 60 || mapId === 82) return 'BGM_WorldCupEvent';
    if (mapId === 68) return 'Caelumchakra_1F';
    if (mapId === 69) return 'Caelumchakra_2F';

    // Erina (Map 1) - Town / Castle vs Forest
    if (mapId === 1) {
      const dCastle = Math.hypot(x - 481, z + 247);
      const dTown = Math.hypot(x + 205, z - 530);
      if (dCastle < 120) return 'bgm_town04';
      if (dTown < 65) return 'bgm_town01';
      return 'bgm_forest01';
    }
    // Reikeuseu (Map 2) - Fury starter town vs wilderness
    if (mapId === 2) {
      const dTown = Math.hypot(x - 64, z - 19);
      return dTown < 95 ? 'bgm_town03' : 'bgm_begin01';
    }
    // Frontier Towns / Neutral Villages
    if (mapId === 19) return Math.hypot(x, z) < 120 ? 'bgm_town05' : 'bgm_forest01';
    if (mapId === 20) return Math.hypot(x, z) < 120 ? 'bgm_town08' : 'bgm_spirit01';
    if (mapId === 28) return Math.hypot(x, z) < 120 ? 'bgm_town07' : 'bgm_goddess01';
    if (mapId === 29) return Math.hypot(x, z) < 120 ? 'bgm_town08' : 'bgm_begin01';
    if (mapId === 43) return 'bgm_forest01';
    if (mapId === 44) return 'bgm_spirit01';
    if (mapId === 47) return 'bgm_forest01'; // Stable Erde Jungle
    if (mapId === 50 || mapId === 64) return 'bgm_battle01'; // Oblivion Island
    if (mapId === 70) return 'bgm_battle02'; // Kanos Illium

    // Dungeons
    if (mapId === 4) return 'bgm_dung01';
    if (mapId === 41) return 'bgm_dung03';
    if (mapId === 58) return 'bgm_dung02';
    if (mapId === 73) return 'bgm_dung03';
    if (mapId === 83) return 'bgm_dung01';
    if (mapId === 85) return 'bgm_dung02';

    // Arenas & PvP
    if (mapId === 18 || mapId === 102) return 'bgm_frt01';
    if (mapId === 30 || mapId === 103) return 'bgm_frt02';
    if (mapId === 0 || mapId === 25 || mapId === 39 || mapId === 40 || mapId === 51 || mapId === 52) {
      return mapId === 0 ? 'bgm_battle01' : 'bgm_battle02';
    }

    if (bgm === 'city') {
      return faction === 'fury' ? 'BGM_deatheatertown' : 'bgm_town04';
    }
    if (bgm === 'pvp') return 'bgm_battle02';
    if (bgm === 'desert') return 'bgm_battle03';
    if (bgm === 'dungeon') {
      if (mapId % 3 === 0) return 'bgm_dung03';
      if (mapId % 2 === 0) return 'bgm_dung02';
      return 'bgm_dung01';
    }
    if (bgm === 'fury') return 'bgm_begin01';
    return 'bgm_forest01';
  }

  public startWorldAudio(
    mapId = 1,
    bgm?: string,
    faction?: string,
    x = 0,
    z = 0,
    kind: 'field' | 'dungeon' = 'field'
  ) {
    this.ensureMobSoundMapLoaded();
    this.worldStarted = true;
    this.menuStarted = false;
    this.activeMapId = mapId;
    this.worldKind = kind;
    this.ensureCtx();
    if (this._muted || typeof Audio === 'undefined') return;

    if (!this.ambWind) {
      this.ambWind = new Audio('/shaiya/sound/amb/bg_wind0001.ogg');
      this.ambWind.loop = true;
    }
    if (!this.ambBird) {
      this.ambBird = new Audio('/shaiya/sound/amb/bg_bird0003.ogg');
      this.ambBird.loop = true;
    }

    const ambTrack = this.getAmbientMusicForMap(mapId, bgm, faction, kind);
    if (this.currentAmbTrack !== ambTrack || !this.ambLayerAudio) {
      this.currentAmbTrack = ambTrack;
      if (this.ambLayerAudio) this.ambLayerAudio.pause();
      this.ambLayerAudio = new Audio(`/shaiya/sound/music/${ambTrack}.ogg`);
      this.ambLayerAudio.loop = true;
    }
    this.applyAmbientBaseVolumes();

    if (this._ambientVolume > 0.01) {
      this.ambLayerAudio.play().catch(() => {});
      if (kind === 'field') {
        this.ambWind.play().catch(() => {});
        this.ambBird.play().catch(() => {});
      } else {
        this.ambWind.pause();
        this.ambBird.pause();
      }
    }
    this.playMusic(this.getTrackForMap(mapId, bgm, faction, x, z), true);
  }

  public playMusic(track: string, forcePlay = false) {
    if (this.currentBgm === track && this.bgmAudio) {
      this.applyMusicVolume();
      if (forcePlay && !this._muted && this._musicVolume > 0.01 && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
      return;
    }
    this.currentBgm = track;
    if (typeof Audio === 'undefined') return;

    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }
    this.bgmAudio = new Audio(`/shaiya/sound/music/${track}.ogg`);
    this.bgmAudio.loop = true;
    this.applyMusicVolume();
    if (!this._muted && this._musicVolume > 0.01 && (this.worldStarted || this.menuStarted || forcePlay)) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  public updateMusicZone(mapId: number, x: number, z: number, bgm?: string, faction?: string) {
    if (!this.worldStarted) return;
    this.activeMapId = mapId;
    if (mapId === 1) {
      const dCastle = Math.hypot(x - 481, z + 247);
      const dTown = Math.hypot(x + 205, z - 530);
      if (dCastle < 110) {
        this.playMusic('bgm_town04');
      } else if (dTown < 55) {
        this.playMusic('bgm_town01');
      } else if (dCastle > 155 && dTown > 80) {
        this.playMusic('bgm_forest01');
      }
      return;
    }
    if (mapId === 2) {
      const dTown = Math.hypot(x - 64, z - 19);
      if (dTown < 88) {
        this.playMusic('bgm_town03');
      } else if (dTown > 125) {
        this.playMusic('bgm_begin01');
      }
      return;
    }
    this.playMusic(this.getTrackForMap(mapId, bgm, faction, x, z));
  }

  private updateLoopElement(
    curAudio: HTMLAudioElement | null,
    srcPath: string,
    curVol: number,
    targetVol: number,
    dt: number
  ): { audio: HTMLAudioElement | null; vol: number } {
    if (typeof Audio === 'undefined') return { audio: curAudio, vol: 0 };
    const nextVol = curVol + (targetVol - curVol) * Math.min(1, 4 * dt);
    const scaled = nextVol * this._ambientVolume;
    if (scaled <= 0.015) {
      if (curAudio && !curAudio.paused) curAudio.pause();
      return { audio: curAudio, vol: nextVol };
    }
    let audio = curAudio;
    if (!audio) {
      audio = new Audio(srcPath);
      audio.loop = true;
    }
    audio.volume = Math.max(0, Math.min(1, scaled));
    if (!this._muted && audio.paused) {
      audio.play().catch(() => {});
    }
    return { audio, vol: nextVol };
  }

  /** Spatial water, waterfall, fountain, watermill, fire/torch, lava, dungeon & forest ambient sound mixer */
  public updateEnvironmentAudio(
    dt: number,
    info: {
      waterfallDist: number;
      streamDist: number;
      fireDist: number;
      watermillDist?: number;
      dripDist?: number;
      lavaDist?: number;
      fountainDist?: number;
      hasLeaves?: boolean;
      swimming: boolean;
    }
  ) {
    if (!this.worldStarted || this._muted) return;
    const clampedDt = Math.min(0.25, dt);

    const fDist = info.fountainDist ?? 9999;
    const effectiveWfDist = Math.min(info.waterfallDist, fDist * 1.15);
    const wfAtt = Math.max(0, 1 - effectiveWfDist / 72);
    const wfTarget = 0.72 * wfAtt * wfAtt;
    const wfRes = this.updateLoopElement(
      this.ambWaterfall,
      this.activeMapId === 1 ? '/shaiya/sound/amb/bg_wafall01.ogg' : '/shaiya/sound/bg_wafall02.ogg',
      this.waterfallVol,
      wfTarget,
      clampedDt
    );
    this.ambWaterfall = wfRes.audio;
    this.waterfallVol = wfRes.vol;

    const stAtt = Math.max(0, 1 - info.streamDist / 44);
    let stTarget = 0.56 * stAtt * stAtt;
    if (info.swimming) stTarget = Math.max(stTarget, 0.42);
    const stRes = this.updateLoopElement(
      this.ambStream,
      '/shaiya/sound/amb/bg_stream02.ogg',
      this.streamVol,
      stTarget,
      clampedDt
    );
    this.ambStream = stRes.audio;
    this.streamVol = stRes.vol;

    const fiAtt = Math.max(0, 1 - info.fireDist / 24);
    const fiTarget = 0.68 * fiAtt * fiAtt;
    const fiRes = this.updateLoopElement(
      this.ambFire,
      this.worldKind === 'dungeon' ? '/shaiya/sound/amb/bg_fire0003.ogg' : '/shaiya/sound/bg_fire0002.ogg',
      this.fireVol,
      fiTarget,
      clampedDt
    );
    this.ambFire = fiRes.audio;
    this.fireVol = fiRes.vol;

    const wmDist = info.watermillDist ?? 9999;
    const wmAtt = Math.max(0, 1 - wmDist / 50);
    const wmTarget = 0.68 * wmAtt * wmAtt;
    const wmRes = this.updateLoopElement(
      this.ambWatermill,
      '/shaiya/sound/amb/bg_watermill01.ogg',
      this.watermillVol,
      wmTarget,
      clampedDt
    );
    this.ambWatermill = wmRes.audio;
    this.watermillVol = wmRes.vol;

    const drDist = Math.min(info.dripDist ?? 9999, fDist * 1.1);
    const drAtt = Math.max(0, 1 - drDist / 28);
    const drTarget = 0.52 * drAtt * drAtt;
    const drRes = this.updateLoopElement(
      this.ambDrip,
      '/shaiya/sound/amb/bg_waterdrops.ogg',
      this.dripVol,
      drTarget,
      clampedDt
    );
    this.ambDrip = drRes.audio;
    this.dripVol = drRes.vol;

    const lvDist = info.lavaDist ?? 9999;
    const lvAtt = Math.max(0, 1 - lvDist / 42);
    const lvTarget = 0.66 * lvAtt * lvAtt;
    const lvRes = this.updateLoopElement(
      this.ambLava,
      '/shaiya/sound/amb/bg_magma.ogg',
      this.lavaVol,
      lvTarget,
      clampedDt
    );
    this.ambLava = lvRes.audio;
    this.lavaVol = lvRes.vol;

    // Gentle tree-leaves rustling in forested field maps
    const leavesTarget = this.worldKind === 'field' && info.hasLeaves ? 0.24 : 0;
    const lfRes = this.updateLoopElement(
      this.ambLeaves,
      '/shaiya/sound/amb/bg_treeleaves001.ogg',
      this.leavesVol,
      leavesTarget,
      clampedDt
    );
    this.ambLeaves = lfRes.audio;
    this.leavesVol = lfRes.vol;

    // Authentic dungeon ambience bed loop (bg_dungeon01..03)
    const desiredBed =
      this.worldKind === 'dungeon'
        ? `bg_dungeon0${(this.activeMapId % 3) + 1}`
        : '';
    if (desiredBed && desiredBed !== this.currentDungeonBedTrack) {
      this.currentDungeonBedTrack = desiredBed;
      this.ambDungeonBed?.pause();
      this.ambDungeonBed = null;
      this.dungeonBedVol = 0;
    }
    const bedRes = this.updateLoopElement(
      this.ambDungeonBed,
      desiredBed ? `/shaiya/sound/amb/${desiredBed}.ogg` : '/shaiya/sound/amb/bg_dungeon01.ogg',
      this.dungeonBedVol,
      desiredBed ? 0.26 : 0,
      clampedDt
    );
    this.ambDungeonBed = bedRes.audio;
    this.dungeonBedVol = bedRes.vol;

    if (this.worldKind === 'field') {
      this.birdTimer -= clampedDt;
      if (this.birdTimer <= 0) {
        this.birdTimer = 7 + Math.random() * 11;
        const surf = this.getSurfaceForMap(this.activeMapId);
        if (surf === 'sand' || surf === 'snow') {
          const idx = 2 + Math.floor(Math.random() * 4);
          this.playOgg(`/shaiya/sound/fx/bg_wind000${idx}.ogg`, 0.34, undefined, 'ambient');
        } else {
          const pool = ['bg_bird0001', 'bg_bird0002', 'bg_bird0004', 'bg_cricket01'];
          const pick = pool[Math.floor(Math.random() * pool.length)];
          this.playOgg(`/shaiya/sound/${pick}.ogg`, info.swimming ? 0.2 : 0.34, undefined, 'ambient');
        }
      }
    } else {
      // Occasional dungeon stone/water drip echo
      this.dripOneShotTimer -= clampedDt;
      if (this.dripOneShotTimer <= 0) {
        this.dripOneShotTimer = 8 + Math.random() * 12;
        const clip = Math.random() < 0.65 ? 'bg_waterdropstone01' : 'bg_droprock001';
        this.playOgg(`/shaiya/sound/amb/${clip}.ogg`, 0.32, undefined, 'ambient');
      }
    }

    this.frogTimer -= clampedDt;
    if (this.frogTimer <= 0) {
      this.frogTimer = 6 + Math.random() * 10;
      if (info.streamDist < 34 || info.swimming) {
        this.playOgg('/shaiya/sound/bg_frog0001.ogg', 0.42, undefined, 'ambient');
      }
    }
  }

  public playWaterEnter() {
    this.playOgg('/shaiya/sound/ch_mswim001.ogg', 0.85);
  }

  public playSwimStroke() {
    const now = performance.now();
    if (now - this.lastSwimStrokeAt < 680) return;
    this.lastSwimStrokeAt = now;
    const clip = Math.random() < 0.5 ? 'ch_mswim001' : 'ch_mswim002';
    this.playOgg(`/shaiya/sound/${clip}.ogg`, 0.58);
  }

  public playJump() {
    this.playOgg('/shaiya/sound/ch_mstup001.ogg', 0.72);
  }

  public playLand() {
    this.playOgg('/shaiya/sound/ch_mdown001.ogg', 0.65);
  }

  public playFootstep(inShallowWater: boolean, surface?: TerrainSurfaceKind) {
    if (inShallowWater) {
      const idx = 1 + Math.floor(Math.random() * 3);
      this.playOgg(`/shaiya/sound/fx/ch_walkw00${idx}.ogg`, 0.56);
      return;
    }
    const kind = surface ?? this.getSurfaceForMap(this.activeMapId);
    const idx = 1 + Math.floor(Math.random() * 3);
    const char =
      kind === 'stone'
        ? 'd'
        : kind === 'sand'
          ? 's'
          : kind === 'snow'
            ? 'n'
            : kind === 'earth'
              ? 'e'
              : 'g';
    this.playOgg(`/shaiya/sound/fx/ch_walk${char}00${idx}.ogg`, kind === 'stone' ? 0.42 : 0.35);
  }

  public playLoginConfirm() {
    this.playOgg('/shaiya/sound/ui_login001.ogg', 0.65, () => this.playUiClick());
  }

  public playError() {
    this.playOgg('/shaiya/sound/ui_error001.ogg', 0.55, () => this.playUiClick());
  }

  public playLevelUp() {
    this.playOgg('/shaiya/sound/ch_levup001.ogg', 0.75);
  }

  public playUiClick() {
    this.playOgg('/shaiya/sound/fx/ui_button001.ogg', 0.55, () => {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(410, now + 0.055);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    });
  }

  public playWindowToggle(open: boolean) {
    this.playOgg('/shaiya/sound/fx/ui_window.ogg', 0.55, () => {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(open ? 360 : 520, now);
      osc.frequency.exponentialRampToValueAtTime(open ? 640 : 290, now + 0.09);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    });
  }

  public playSpellCast() {
    this.playOgg('/shaiya/sound/fx/ui_skillnew001.ogg', 0.5, () => {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(790, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    });
  }

  public playSkillAction(
    style: 'melee' | 'arrow' | 'magic' | 'heal' | 'buff' | 'portal',
    category: 'Passive' | 'Basic' | 'Combat' | 'Special' = 'Combat',
    prefix = 'humf'
  ) {
    if (style === 'heal') {
      this.playOgg('/shaiya/sound/fx/ch_maready01.ogg', 0.5);
      this.playHeal();
      return;
    }
    if (style === 'buff') {
      this.playOgg('/shaiya/sound/fx/ch_buready01.ogg', 0.52);
      this.playOgg('/shaiya/sound/fx/ch_buattack01.ogg', 0.55);
      return;
    }
    if (style === 'portal') {
      this.playGoddessBlessing();
      return;
    }
    if (style === 'magic') {
      const clip = Math.random() < 0.5 ? 'ch_maattack01' : 'ch_maattack02';
      this.playOgg(`/shaiya/sound/fx/${clip}.ogg`, 0.62);
      return;
    }
    if (category === 'Combat' || category === 'Special') {
      const clips = ['ch_skill001', 'ch_skill003', 'ch_skill004', 'ch_skill005', 'ch_skill008'];
      const pick = clips[Math.floor(Math.random() * clips.length)];
      this.playOgg(`/shaiya/sound/fx/${pick}.ogg`, 0.62);
      if (Math.random() < 0.38) {
        const female = prefix.length >= 3 && prefix[2].toLowerCase() === 'w';
        const shoutIdx = 1 + Math.floor(Math.random() * 4);
        this.playOgg(`/shaiya/sound/fx/ch_ohat${female ? 'w' : 'm'}00${shoutIdx}.ogg`, 0.5);
      }
      return;
    }
    this.playSpellCast();
  }

  private playerVoiceStem(prefix = 'humf'): string {
    const p = prefix.toLowerCase();
    const race = p.slice(0, 2);
    const sex = p.length >= 3 && p[2] === 'w' ? 'w' : 'm';
    if (race === 'hu' || race === 'el' || race === 'de' || race === 'vi') {
      return `${race}${sex}`;
    }
    return `hu${sex}`;
  }

  public playPlayerHurt(prefix = 'humf') {
    const now = performance.now();
    if (now - this.lastPlayerHurtAt < 450) return;
    this.lastPlayerHurtAt = now;
    const stem = this.playerVoiceStem(prefix);
    this.playOgg(`/shaiya/sound/fx/ch_${stem}_dam.ogg`, 0.68);
  }

  public playPlayerDeath(prefix = 'humf') {
    const stem = this.playerVoiceStem(prefix);
    this.playOgg(`/shaiya/sound/fx/ch_${stem}_die.ogg`, 0.78, () => this.playError());
  }

  public playHeal() {
    this.playOgg('/shaiya/sound/fx/ef_dmg_heal01.ogg', 0.65, () => this.playPotion());
  }

  public playGoddessBlessing() {
    this.playOgg('/shaiya/sound/fx/ui_etainbless01.ogg', 0.68, () => this.playHeal());
  }

  private soundStemForWeapon(weaponClass: string, attackStyle: 'melee' | 'arrow' | 'magic'): string {
    if (attackStyle === 'arrow' || weaponClass === '13') return 'bow';
    if (attackStyle === 'magic' || weaponClass === '12') return 'staff';
    switch (weaponClass) {
      case '01': return 'swordone';
      case '02': return 'swordtwo';
      case '03': return 'axeone';
      case '04': return 'axetwo';
      case '05': return 'twin';
      case '06': return 'spear';
      case '07': return 'weaponone';
      case '08': return 'weapontwo';
      case '09': return 'dagger';
      case '10': return 'knuckle';
      case '11': return 'javelin';
      case '14': return 'crobow';
      default: return 'swordone';
    }
  }

  public playWeaponAttack(weaponClass: string, attackStyle: 'melee' | 'arrow' | 'magic') {
    const stem = this.soundStemForWeapon(weaponClass, attackStyle);
    const idx = 1 + Math.floor(Math.random() * 3);
    this.playOgg(`/shaiya/sound/fx/ch_att_${stem}00${idx}.ogg`, 0.62, () => this.playSpellCast());
  }

  public playHitImpact(weaponClass = '12', attackStyle: 'melee' | 'arrow' | 'magic' = 'magic') {
    const stem = this.soundStemForWeapon(weaponClass, attackStyle);
    const idx = 1 + Math.floor(Math.random() * 3);
    this.playOgg(`/shaiya/sound/fx/ch_hit_${stem}00${idx}.ogg`, 0.65, () => {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.12);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    });
  }

  private mobSoundStem(mobKeyOrModel: string): string {
    this.ensureMobSoundMapLoaded();
    const k = mobKeyOrModel.toLowerCase();
    const exact = this.mobSoundMap.get(k);
    if (exact && MOB_AUDIO_MANIFEST[exact]) return exact;

    if (k.includes('monkeyboss')) return 'monkeyboss';
    if (k.includes('sheepboss')) return 'sheepboss';
    if (k.includes('sheepsmall')) return 'sheepsmall';
    if (k.includes('monkey')) return 'monkey_a01';
    if (k.includes('astaroth') || k.includes('pet_m_85')) return 'astaroth';
    if (k.includes('rashiel')) return 'eral';
    if (k.includes('sphinx')) return 'sphinx';
    if (k.includes('apis_queen') || k.includes('queen') || k.includes('pet_m_87')) return 'apis_queen';
    if (k.includes('apis_archer')) return 'apis_archer';
    if (k.includes('apis_knight')) return 'apis_knight';
    if (k.includes('apis')) return 'apis_pawn';
    if (k.includes('phoenx') || k.includes('phoenix')) return 'phoenx';
    if (k.includes('dragon01')) return 'dragon01';
    if (k.includes('dragon04')) return 'dragon04';
    if (k.includes('dragon05')) return 'dragon05';
    if (k.includes('dragon06')) return 'dragon06';
    if (k.includes('sdragon')) return 'sdragon';
    if (k.includes('dragoner03')) return 'dragoner03';
    if (k.includes('dragoner')) return 'dragoner';
    if (k.includes('firedragon') || k.includes('pet_dragon')) return 'firedragon';
    if (k.includes('wyvern') || k.includes('wywern')) return 'wyvern';
    if (k.includes('ifrit')) return 'ifrit';
    if (k.includes('hatch')) return 'hatch';
    if (k.includes('hydra')) return 'hydra';
    if (k.includes('baslk')) return 'baslk';
    if (k.includes('viper') || k.includes('pet_m_90')) return 'viper';
    if (k.includes('salamd')) return 'salamd';
    if (k.includes('veloc') || k.includes('pet_m_5') || k.includes('pet_m_114')) return 'veloc';
    if (k.includes('croc')) return 'croc1';
    if (k.includes('undead3') || k.includes('mount_v_58')) return 'undead3';
    if (k.includes('undead5') || k.includes('pet_m_52')) return 'undead5';
    if (k.includes('undead7')) return 'undead7';
    if (k.includes('undead2')) return 'undead2';
    if (k.includes('undead') || k.includes('pet_m_102')) return 'undead1';
    if (k.includes('deathknight')) return 'deathknight';
    if (k.includes('ghost')) return 'ghost';
    if (k.includes('mare')) return 'mare';
    if (k.includes('zomb06')) return 'zomb06';
    if (k.includes('zomb') || k.includes('pet_m_27')) return 'zomb10';
    if (k.includes('irongolem') || k.includes('pet_m_10')) return 'irongolem1';
    if (k.includes('golem') || k.includes('pet_m_7') || k.includes('pet_m_8') || k.includes('pet_m_9')) return 'golem1';
    if (k.includes('loka')) return 'loka1';
    if (k.includes('succ') || k.includes('pet_m_47') || k.includes('pet_m_48') || k.includes('pet_m_77')) return 'succ';
    if (k.includes('asmo')) return 'asmo';
    if (k.includes('witch') || k.includes('pet_m_21') || k.includes('pet_m_16') || k.includes('pet_m_67')) return 'witch';
    if (k.includes('demonic')) return 'demonic';
    if (k.includes('sylph')) return 'sylph';
    if (k.includes('undine')) return 'undine';
    if (k.includes('naiad')) return 'naiad';
    if (k.includes('arcane')) return 'arcane';
    if (k.includes('pexie') || k.includes('pixie') || k.includes('fairy')) return 'pexie';
    if (k.includes('harpy') || k.includes('pet_m_1')) return 'harpy';
    if (k.includes('gargyle') || k.includes('pet_m_88')) return 'gargyle';
    if (k.includes('beholder')) return 'beholder';
    if (k.includes('spdr') || k.includes('pet_m_13')) return 'spdr';
    if (k.includes('arachne')) return 'arac';
    if (k.includes('scorp') || k.includes('scorb')) return 'scorp';
    if (k.includes('watm')) return 'watm';
    if (k.includes('inst') || k.includes('mount_v_63')) return 'inst';
    if (k.includes('tatoram')) return 'tatoram';
    if (k.includes('helltooth3')) return 'helltooth3';
    if (k.includes('helltooth2')) return 'helltooth2';
    if (k.includes('helltooth') || k.includes('pet_m_98') || k.includes('mount_v_75')) return 'helltooth';
    if (k.includes('destroyer')) return 'destroyer';
    if (k.includes('jagu') || k.includes('pet_m_78')) return 'jagu';
    if (k.includes('leop') || k.includes('panther')) return 'leop';
    if (k.includes('forima')) return 'forima1';
    if (k.includes('bull') || k.includes('pet_m_25')) return 'bull';
    if (k.includes('trol3')) return 'trol3';
    if (k.includes('trol2')) return 'trol2';
    if (k.includes('trol') || k.includes('pet_m_20')) return 'trol1';
    if (k.includes('orc4')) return 'orc4';
    if (k.includes('orc2')) return 'orc2';
    if (k.includes('orc')) return 'orc2';
    if (k.includes('gbln')) return 'gbln1';
    if (k.includes('kobolt')) return 'kobolt';
    if (k.includes('dwarf')) return 'dwarf';
    if (k.includes('gnome')) return 'gnome1';
    if (k.includes('ape') || k.includes('monkey')) return 'ape';
    if (k.includes('fox') || k.includes('pet_m_2')) return 'fox';
    if (k.includes('boar') || k.includes('pet_m_65') || k.includes('pet_m_118')) return 'boar';
    if (k.includes('bear') || k.includes('pet_m_75')) return 'bear';
    if (k.includes('toad') || k.includes('pet_m_15')) return 'toad';
    if (k.includes('chick') || k.includes('pet_m_14')) return 'chick';
    if (k.includes('elk')) return 'elk';
    if (k.includes('rend') || k.includes('cnmon')) return 'rend';
    if (k.includes('nepen') || k.includes('pet_m_115')) return 'nepen';
    if (k.includes('pret')) return 'pret01';
    if (k.includes('pirate') || k.includes('pet_m_22')) return 'pirate01';
    if (k.includes('thief') || k.includes('pet_m_121') || k.includes('pet_m_122') || k.includes('pet_m_123')) return 'thief01';
    if (k.includes('grudge') || k.includes('pet_m_108')) return 'grudge';
    if (k.includes('lord')) return 'lord01';
    if (k.includes('matem') || k.includes('eral')) return 'matem';
    if (k.includes('matew')) return 'matew';
    if (k.includes('imp')) return 'imp';
    if (k.includes('leak')) return 'leak';
    if (k.includes('homun')) return 'homun1';
    return 'wolf';
  }

  public playMobAttack(mobKey: string) {
    const stem = this.mobSoundStem(mobKey);
    const meta = MOB_AUDIO_MANIFEST[stem] ?? MOB_AUDIO_MANIFEST.wolf;
    const maxAtt = meta.a > 0 ? meta.a : 1;
    const idx = 1 + Math.floor(Math.random() * maxAtt);
    const targetStem = meta.a > 0 ? stem : 'wolf';
    this.playOgg(`/shaiya/sound/fx/mob_${targetStem}_att0${idx}.ogg`, 0.56);
  }

  public playMobHurt(mobKey: string) {
    const now = performance.now();
    if (now - this.lastMobHurtAt < 340) return;
    this.lastMobHurtAt = now;
    const stem = this.mobSoundStem(mobKey);
    const meta = MOB_AUDIO_MANIFEST[stem] ?? MOB_AUDIO_MANIFEST.wolf;
    if (meta.a > 0) {
      const idx = meta.a >= 2 ? 2 : 1;
      this.playOgg(`/shaiya/sound/fx/mob_${stem}_att0${idx}.ogg`, 0.34, undefined, 'sfx', 1.18);
    }
  }

  public playMobDeath(mobKey: string) {
    const stem = this.mobSoundStem(mobKey);
    const meta = MOB_AUDIO_MANIFEST[stem];
    if (meta?.d) {
      this.playOgg(`/shaiya/sound/fx/mob_${stem}_die.ogg`, 0.68);
      return;
    }
    const dieFallback =
      stem === 'orc'
        ? 'orc1'
        : stem.startsWith('helltooth')
          ? 'helltooth'
          : stem.startsWith('watm')
            ? 'watm'
            : stem.startsWith('leop')
              ? 'leop'
              : 'wolf';
    this.playOgg(`/shaiya/sound/fx/mob_${dieFallback}_die.ogg`, 0.64);
  }

  public playPickup() {
    this.playOgg('/shaiya/sound/fx/ch_pikup001.ogg', 0.66, () => this.playUiClick());
  }

  public playItemDrop(rarity: 'normal' | 'rare' | 'boss' = 'normal', isGold = false) {
    if (isGold) {
      this.playOgg('/shaiya/sound/fx/ui_moneydrop1.ogg', 0.65);
      return;
    }
    const clip =
      rarity === 'boss'
        ? 'ui_itemdrop3'
        : rarity === 'rare'
          ? 'ui_itemdrop2'
          : 'ui_itemdrop1';
    this.playOgg(`/shaiya/sound/fx/${clip}.ogg`, rarity === 'boss' ? 0.78 : 0.64);
  }

  public playPurchase() {
    this.playOgg('/shaiya/sound/fx/ui_pay001.ogg', 0.64, () => this.playUiClick());
  }

  public playSell() {
    this.playOgg('/shaiya/sound/fx/ui_moneydrop1.ogg', 0.64, () => this.playPurchase());
  }

  public playEquipGear() {
    const idx = String(Math.floor(Math.random() * 25)).padStart(3, '0');
    this.playOgg(`/shaiya/sound/fx/ui_armor${idx}.ogg`, 0.64, () => this.playUiClick());
  }

  public playRepair() {
    this.playOgg('/shaiya/sound/fx/ui_repair001.ogg', 0.68, () => this.playUiClick());
  }

  public playLapisAction(success = true) {
    this.playOgg(
      `/shaiya/sound/fx/${success ? 'ui_rapis001' : 'ui_rapis002'}.ogg`,
      0.7,
      () => (success ? this.playLevelUp() : this.playError())
    );
  }

  public playDuelEvent(kind: 'invite' | 'start' | 'end' = 'start') {
    if (kind === 'invite') {
      this.playOgg('/shaiya/sound/fx/ui_ask.ogg', 0.65, () => this.playUiClick());
      return;
    }
    this.playOgg(
      `/shaiya/sound/fx/${kind === 'start' ? 'ui_challenge01' : 'ui_challenge02'}.ogg`,
      0.72,
      () => this.playLevelUp()
    );
  }

  public playPartyEvent(kind: 'invite' | 'join' = 'join') {
    this.playOgg(
      `/shaiya/sound/fx/${kind === 'invite' ? 'ui_party001' : 'ui_party002'}.ogg`,
      0.66,
      () => this.playUiClick()
    );
  }

  public playQuestEvent(kind: 'accept' | 'complete' = 'accept') {
    this.playOgg(
      `/shaiya/sound/fx/${kind === 'complete' ? 'ui_paper001' : 'ui_ask'}.ogg`,
      0.68,
      () => (kind === 'complete' ? this.playLevelUp() : this.playUiClick())
    );
  }

  public playSystemNotice() {
    this.playOgg('/shaiya/sound/fx/ui_news001.ogg', 0.62, () => this.playUiClick());
  }

  public playWhisperNotice() {
    this.playOgg('/shaiya/sound/fx/ui_text001.ogg', 0.6, () => this.playUiClick());
  }

  public playPotion() {
    this.playOgg('/shaiya/sound/fx/ch_potion01.ogg', 0.64, () => {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [520, 680, 860].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.045);
        gain.gain.setValueAtTime(0.06, now + i * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.045);
        osc.stop(now + i * 0.045 + 0.12);
      });
    });
  }
}

export const sfx = new SoundEngine();
