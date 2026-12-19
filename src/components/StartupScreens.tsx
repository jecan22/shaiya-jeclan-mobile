import React, { useEffect, useMemo, useState } from 'react';
import { Copy, Download, FileText, Globe, Settings, Share2 } from 'lucide-react';
import { sfx } from '../audio/sfx';
import {
  translateClassDescription,
  translateClassName,
  translateFactionLabel,
  translateModeLabel,
  translateRaceLabel,
} from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import { AppLanguage, LANGUAGE_OPTIONS } from '../i18n/types';
import { CharacterPedestalPreview } from './CharacterPedestalPreview';
import { PWAInstallButton } from './PWAInstallButton';
import {
  loadShaiyaEndpoint,
  saveShaiyaEndpoint,
  ShaiyaEndpointConfig,
} from '../net/shaiyaConfig';
import {
  copyDiagnosticLogTxt,
  saveDiagnosticLogTxt,
  shareDiagnosticLogTxt,
} from '../net/shaiyaLog';
import {
  CharacterPrefix,
  FactionId,
  RACE_CLASS_OPTIONS,
  RaceClassOption,
  resolvePrefixForOption,
  resolveRaceLabelForSex,
  SavedCharacter,
  StartupStage,
} from '../types/shaiya';

interface StartupScreensProps {
  stage: Exclude<StartupStage, 'world'>;
  savedUser: string;
  chosenFaction: FactionId | null;
  characters: SavedCharacter[];
  selectedCharacterId: string | null;
  networkMode?: 'online' | 'local';
  externalError?: string | null;
  onLoginSubmit: (
    username: string,
    password: string,
    remember: boolean,
    endpoint: ShaiyaEndpointConfig
  ) => Promise<void> | void;
  onOfflineLogin: (username: string, remember: boolean) => void;
  onSelectFaction: (faction: FactionId) => Promise<void> | void;
  onSelectCharacter: (charId: string) => void;
  onCreateCharacter: (
    name: string,
    option: RaceClassOption,
    prefixOverride?: CharacterPrefix,
    sex?: 0 | 1
  ) => Promise<void> | void;
  onDeleteCharacter: (charId: string) => Promise<void> | void;
  onChangeFactionRequest: () => void;
  onBackToLogin: () => void;
  onEnterWorld: () => Promise<void> | void;
}

const L = {
  es: {
    logSaved: 'Log guardado:',
    logSaveErr: 'No se pudo guardar el log.',
    logShared: 'Log compartido.',
    logShareErr: 'No se pudo compartir el log.',
    logCopied: 'Log copiado al portapapeles.',
    logCopyErr: 'No se pudo copiar el log.',
    saveLog: 'Guardar Log .txt',
    shareLog: 'Compartir .txt',
    copy: 'Copiar',
    errUser: 'Ingresa tu nombre de usuario.',
    errPass: 'Ingresa tu contraseña.',
    errConn: 'No se pudo conectar al servidor.',
    loginTitle: 'Iniciar Sesión',
    serverSettings: 'Ajustes de IP y puertos',
    serverIp: 'IP Servidor',
    user: 'Usuario',
    pass: 'Contraseña',
    remember: 'Recordar usuario en este dispositivo',
    connecting: 'Conectando al Servidor...',
    connect: 'Conectar al Servidor',
    enterLocal: 'Entrar en Modo Local (Sin conexión)',
    compatNote: 'Compatible con Android 10+, controles táctiles móviles y teclado/ratón',
    chooseCountry: 'ELECCIÓN DE FACCIÓN',
    accountSub: 'Cuenta',
    selectFactionInTeos: 'Selecciona tu facción en Teos',
    luzCapital: 'Capital: Apulune · Bosque Ráfaga',
    furiaCapital: 'Capital: Iris · Pantanos de Gliter',
    chosen: 'Elegido',
    luzStory: 'Guardianes bendecidos por la diosa Etain. Defienden Bosque Ráfaga y los bastiones humanos.',
    furiaStory: 'Forjados en la guerra eterna. Los implacables Deatheaters y los místicos Vails dominan las tierras fronterizas.',
    luzRaces: ['Humanos', 'Elfos'],
    luzClassesLine: 'Luchador · Defensor · Curandero · Ranger · Arquero · Mago',
    furiaRaces: ['Deatheaters', 'Vails'],
    furiaClassesLine: 'Guerrero · Guardián · Cazador · Asesino · Pagano · Oráculo',
    errFaction: 'No se pudo seleccionar la facción.',
    back: 'Volver',
    saving: 'Guardando...',
    confirmFaction: 'Confirmar Facción',
    charSelTitle: 'SELECCIÓN DE PERSONAJE',
    localBadge: 'Modo Local',
    changeFaction: 'Cambiar Facción',
    logout: 'Cerrar Sesión',
    slots: 'Ranuras',
    createCharBtn: '+ Crear Personaje',
    noCharsIn: 'No tienes personajes en',
    createFirst: 'Crear Primer Personaje',
    modeWord: 'Modo',
    errDelete: 'No se pudo borrar el personaje.',
    errEnter: 'No se pudo entrar al mundo.',
    entering: 'Entrando al Mundo...',
    enterWorld: 'Entrar al Mundo',
    newChar: 'Nuevo Personaje',
    charName: 'Nombre del Personaje',
    charNamePh: 'Ej: EtainHero',
    sexLabel: 'Sexo / Apariencia',
    sexHint: 'Cada sexo muestra modelos 3D auténticos de su raza y clase.',
    male: 'Hombre',
    female: 'Mujer',
    raceClassCount: 'Raza y Clase',
    ranged: 'Distancia',
    melee: 'Cuerpo a cuerpo',
    creating: 'Creando Personaje...',
    createBtn: 'Crear Personaje',
    nameRule: 'El nombre debe tener entre 3 y 14 caracteres.',
    errCreate: 'Error creando personaje.',
    footer: 'Shaiya JeClan Mobile · Map 1 Bosque Ráfaga con agua animada, nado y efectos en tiempo real',
  },
  en: {
    logSaved: 'Log saved:',
    logSaveErr: 'Could not save log.',
    logShared: 'Log shared.',
    logShareErr: 'Could not share log.',
    logCopied: 'Log copied to clipboard.',
    logCopyErr: 'Could not copy log.',
    saveLog: 'Save Log .txt',
    shareLog: 'Share .txt',
    copy: 'Copy',
    errUser: 'Enter your username.',
    errPass: 'Enter your password.',
    errConn: 'Could not connect to server.',
    loginTitle: 'Account Login',
    serverSettings: 'Server IP & Port Settings',
    serverIp: 'Server IP',
    user: 'Username',
    pass: 'Password',
    remember: 'Remember username on this device',
    connecting: 'Connecting to Server...',
    connect: 'Connect to Server',
    enterLocal: 'Enter Local Mode (Offline)',
    compatNote: 'Supports Android 10+, mobile touch controls & PC keyboard/mouse',
    chooseCountry: 'CHOOSE YOUR FACTION',
    accountSub: 'Account',
    selectFactionInTeos: 'Select your realm in Teos',
    luzCapital: 'Capital: Apulune · Gliter Forest',
    furiaCapital: 'Capital: Iris · Swamp of Gliter',
    chosen: 'Selected',
    luzStory: 'Noble guardians blessed by Goddess Etain, defending Gliter Forest and the human strongholds.',
    furiaStory: 'Forged in endless war. Relentless Deatheaters and mystic Vails rule the frontier lands.',
    luzRaces: ['Humans', 'Elves'],
    luzClassesLine: 'Fighter · Defender · Priest · Ranger · Archer · Mage',
    furiaRaces: ['Deatheaters', 'Vails'],
    furiaClassesLine: 'Warrior · Guardian · Hunter · Assassin · Pagan · Oracle',
    errFaction: 'Could not select faction.',
    back: 'Back',
    saving: 'Saving...',
    confirmFaction: 'Confirm Faction',
    charSelTitle: 'CHARACTER SELECTION',
    localBadge: 'Local Mode',
    changeFaction: 'Switch Faction',
    logout: 'Log Out',
    slots: 'Slots',
    createCharBtn: '+ Create Character',
    noCharsIn: 'You have no characters in',
    createFirst: 'Create First Character',
    modeWord: 'Mode',
    errDelete: 'Could not delete character.',
    errEnter: 'Could not enter world.',
    entering: 'Entering World...',
    enterWorld: 'Enter World',
    newChar: 'New Character',
    charName: 'Character Name',
    charNamePh: 'e.g. EtainHero',
    sexLabel: 'Gender / Look',
    sexHint: 'Each gender displays authentic 3D models matched to its race & class.',
    male: 'Male',
    female: 'Female',
    raceClassCount: 'Race & Class',
    ranged: 'Ranged',
    melee: 'Melee',
    creating: 'Creating Character...',
    createBtn: 'Create Character',
    nameRule: 'Name must be between 3 and 14 characters.',
    errCreate: 'Error creating character.',
    footer: 'Shaiya JeClan Mobile · Map 1 Gliter Forest with animated water, swimming & real-time effects',
  },
  ro: {
    logSaved: 'Jurnal salvat:',
    logSaveErr: 'Nu s-a putut salva jurnalul.',
    logShared: 'Jurnal partajat.',
    logShareErr: 'Nu s-a putut partaja jurnalul.',
    logCopied: 'Jurnal copiat în clipboard.',
    logCopyErr: 'Nu s-a putut copia jurnalul.',
    saveLog: 'Salvează Log .txt',
    shareLog: 'Partajează .txt',
    copy: 'Copiază',
    errUser: 'Introdu numele de utilizator.',
    errPass: 'Introdu parola.',
    errConn: 'Nu s-a putut conecta la server.',
    loginTitle: 'Autentificare Cont',
    serverSettings: 'Setări IP și porturi server',
    serverIp: 'IP Server',
    user: 'Utilizator',
    pass: 'Parolă',
    remember: 'Ține minte utilizatorul pe acest dispozitiv',
    connecting: 'Conectare la Server...',
    connect: 'Conectare la Server',
    enterLocal: 'Intră în Mod Local (Offline)',
    compatNote: 'Compatibil cu Android 10+, controale tactile mobile și tastatură/mouse PC',
    chooseCountry: 'ALEGE FACȚIUNEA',
    accountSub: 'Cont',
    selectFactionInTeos: 'Selectează facțiunea ta din Teos',
    luzCapital: 'Capitală: Apulune · Pădurea Rafală',
    furiaCapital: 'Capitală: Iris · Mlaștinile Gliter',
    chosen: 'Ales',
    luzStory: 'Păzitori nobili binecuvântați de Zeița Etain. Apără Pădurea Rafală și bastioanele umane.',
    furiaStory: 'Căliți în războiul etern. Neînfricații Deatheaters și misticii Vail domină ținuturile de graniță.',
    luzRaces: ['Oameni', 'Elfi'],
    luzClassesLine: 'Luptător · Apărător · Preot · Ranger · Arcaș · Mag',
    furiaRaces: ['Deatheaters', 'Vail'],
    furiaClassesLine: 'Războinic · Gardian · Vânător · Asasin · Păgân · Oracol',
    errFaction: 'Nu s-a putut selecta facțiunea.',
    back: 'Înapoi',
    saving: 'Se salvează...',
    confirmFaction: 'Confirmă Facțiunea',
    charSelTitle: 'SELECȚIE PERSONAJ',
    localBadge: 'Mod Local',
    changeFaction: 'Schimbă Facțiunea',
    logout: 'Deconectare',
    slots: 'Locuri',
    createCharBtn: '+ Creează Personaj',
    noCharsIn: 'Nu ai personaje în',
    createFirst: 'Creează Primul Personaj',
    modeWord: 'Mod',
    errDelete: 'Nu s-a putut șterge personajul.',
    errEnter: 'Nu s-a putut intra în lume.',
    entering: 'Se intră în Lume...',
    enterWorld: 'Intră în Lume',
    newChar: 'Personaj Nou',
    charName: 'Numele Personajului',
    charNamePh: 'Ex: EtainHero',
    sexLabel: 'Gen / Aspect',
    sexHint: 'Fiecare gen afișează modele 3D autentice pentru rasa și clasa sa.',
    male: 'Masculin',
    female: 'Feminin',
    raceClassCount: 'Rasă și Clasă',
    ranged: 'Distanță',
    melee: 'Corp la corp',
    creating: 'Se creează Personajul...',
    createBtn: 'Creează Personaj',
    nameRule: 'Numele trebuie să aibă între 3 și 14 caractere.',
    errCreate: 'Eroare la crearea personajului.',
    footer: 'Shaiya JeClan Mobile · Harta 1 Pădurea Rafală cu apă animată, înot și efecte în timp real',
  },
} as const;

const LanguageSwitcherPill: React.FC<{
  lang: AppLanguage;
  onSelect: (code: AppLanguage) => void;
}> = ({ lang, onSelect }) => (
  <div className="inline-flex items-center gap-1 bg-black/75 border border-[#6e562b] rounded-full px-1.5 py-0.5 shadow-md">
    <Globe className="w-3 h-3 text-[#f6d57a] ml-0.5 shrink-0" />
    {LANGUAGE_OPTIONS.map((opt) => (
      <button
        key={opt.code}
        type="button"
        onClick={() => {
          sfx.playUiClick();
          onSelect(opt.code);
        }}
        title={opt.nativeName}
        className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold transition-colors ${
          lang === opt.code
            ? 'bg-[#f4c553] text-[#1c1306]'
            : 'text-[#e5d5b0] hover:text-white'
        }`}
      >
        {opt.flag} {opt.shortLabel}
      </button>
    ))}
  </div>
);

export const StartupScreens: React.FC<StartupScreensProps> = ({
  stage,
  savedUser,
  chosenFaction,
  characters,
  selectedCharacterId,
  networkMode = 'local',
  externalError = null,
  onLoginSubmit,
  onOfflineLogin,
  onSelectFaction,
  onSelectCharacter,
  onCreateCharacter,
  onDeleteCharacter,
  onChangeFactionRequest,
  onBackToLogin,
  onEnterWorld,
}) => {
  const { lang, setLang, t } = useI18n();
  const s = L[lang];

  const [username, setUsername] = useState(savedUser || 'morg');
  const [password, setPassword] = useState('******');
  const [remember, setRemember] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [showEndpointEditor, setShowEndpointEditor] = useState(false);
  const [endpoint, setEndpoint] = useState<ShaiyaEndpointConfig>(() => loadShaiyaEndpoint());

  const [pendingFaction, setPendingFaction] = useState<FactionId>(chosenFaction ?? 'luz');

  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [createError, setCreateError] = useState('');
  const [actionError, setActionError] = useState('');
  const [busyAction, setBusyAction] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showLogTools, setShowLogTools] = useState(false);
  const [logStatus, setLogStatus] = useState('');

  const handleSaveLog = async () => {
    sfx.playUiClick();
    try {
      const res = await saveDiagnosticLogTxt(`shaiya-jeclan-${Date.now()}.txt`, {
        stage,
        networkMode,
        host: endpoint.host,
        loginPort: endpoint.loginPort,
        gamePort: endpoint.gamePort,
        user: username || savedUser,
      });
      setLogStatus(`${s.logSaved} ${res.location}`);
    } catch (err) {
      setLogStatus(err instanceof Error ? err.message : s.logSaveErr);
    }
  };

  const handleShareLog = async () => {
    sfx.playUiClick();
    try {
      await shareDiagnosticLogTxt(`shaiya-jeclan-${Date.now()}.txt`, {
        stage,
        networkMode,
        host: endpoint.host,
        loginPort: endpoint.loginPort,
        gamePort: endpoint.gamePort,
        user: username || savedUser,
      });
      setLogStatus(s.logShared);
    } catch (err) {
      setLogStatus(err instanceof Error ? err.message : s.logShareErr);
    }
  };

  const handleCopyLog = async () => {
    sfx.playUiClick();
    try {
      await copyDiagnosticLogTxt({
        stage,
        networkMode,
        host: endpoint.host,
        loginPort: endpoint.loginPort,
        gamePort: endpoint.gamePort,
        user: username || savedUser,
      });
      setLogStatus(s.logCopied);
    } catch (err) {
      setLogStatus(err instanceof Error ? err.message : s.logCopyErr);
    }
  };

  const renderLogButtons = (compact = false) => (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={handleSaveLog}
        className={`inline-flex items-center gap-1 rounded bg-black/75 border border-[#6e562b] text-[#f3dfb0] hover:border-[#d8a745] ${
          compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[10.5px]'
        }`}
      >
        <Download className="w-3 h-3" />
        <span>{s.saveLog}</span>
      </button>
      <button
        type="button"
        onClick={handleShareLog}
        className={`inline-flex items-center gap-1 rounded bg-black/75 border border-[#6e562b] text-[#f3dfb0] hover:border-[#d8a745] ${
          compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[10.5px]'
        }`}
      >
        <Share2 className="w-3 h-3" />
        <span>{s.shareLog}</span>
      </button>
      <button
        type="button"
        onClick={handleCopyLog}
        className={`inline-flex items-center gap-1 rounded bg-black/75 border border-[#6e562b] text-[#f3dfb0] hover:border-[#d8a745] ${
          compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[10.5px]'
        }`}
      >
        <Copy className="w-3 h-3" />
        <span>{s.copy}</span>
      </button>
      {logStatus && <span className="text-[10px] text-[#fde68a]">{logStatus}</span>}
    </div>
  );

  const activeFaction: FactionId = chosenFaction ?? pendingFaction;

  const factionOptions = useMemo(
    () => RACE_CLASS_OPTIONS.filter((o) => o.faction === activeFaction),
    [activeFaction]
  );
  const [createOptionId, setCreateOptionId] = useState<string>(factionOptions[0]?.id ?? 'luz_human_fighter');
  const [createSex, setCreateSex] = useState<0 | 1>(() => factionOptions[0]?.nativeSex ?? 0);

  useEffect(() => {
    if (!factionOptions.some((o) => o.id === createOptionId)) {
      const first = factionOptions[0];
      setCreateOptionId(first?.id ?? '');
      if (first) setCreateSex(first.nativeSex);
    }
  }, [createOptionId, factionOptions]);

  const factionCharacters = useMemo(
    () => characters.filter((c) => c.faction === activeFaction),
    [activeFaction, characters]
  );

  const activeChar = useMemo(() => {
    if (selectedCharacterId) {
      const found = factionCharacters.find((c) => c.id === selectedCharacterId);
      if (found) return found;
    }
    return factionCharacters[0] ?? null;
  }, [factionCharacters, selectedCharacterId]);

  const createOption = useMemo(
    () => factionOptions.find((o) => o.id === createOptionId) ?? factionOptions[0],
    [createOptionId, factionOptions]
  );

  const createResolvedPrefix: CharacterPrefix = createOption
    ? resolvePrefixForOption(createOption, createSex)
    : 'humf';

  const raceGroups = useMemo(() => {
    const groups: { family: number; label: string; options: RaceClassOption[] }[] = [];
    for (const opt of factionOptions) {
      let grp = groups.find((g) => g.family === opt.family);
      if (!grp) {
        grp = {
          family: opt.family,
          label: resolveRaceLabelForSex(opt.family, createSex),
          options: [],
        };
        groups.push(grp);
      }
      grp.options.push(opt);
    }
    return groups;
  }, [createSex, factionOptions]);

  // Trigger authentic Shaiya menu music on first pointer interaction if blocked initially
  useEffect(() => {
    setLoginError('');
    setActionError('');
    setCreateError('');
    setCreating(false);
    const track = stage === 'login' ? 'bgm_login001' : 'bgm_select01';
    sfx.startMenuMusic(track);
    const unlock = () => sfx.startMenuMusic(track);
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, [stage]);

  // ---------------------------------------------------------------------------
  // SCREEN 1: LOGIN (USUARIO Y CONTRASEÑA)
  // ---------------------------------------------------------------------------
  if (stage === 'login') {
    const handleEnterLocal = () => {
      const u = username.trim() || 'morg';
      setLoginError('');
      setActionError('');
      setShowEndpointEditor(false);
      sfx.playLoginConfirm();
      onOfflineLogin(u, remember);
    };

    const handleConnect = async (e: React.FormEvent) => {
      e.preventDefault();
      if (connecting) return;
      const rawHost = endpoint.host.trim().toLowerCase();
      if (rawHost === 'local' || rawHost === 'offline') {
        handleEnterLocal();
        return;
      }
      const u = username.trim();
      if (!u) {
        sfx.playError();
        setLoginError(s.errUser);
        return;
      }
      if (!password.trim()) {
        sfx.playError();
        setLoginError(s.errPass);
        return;
      }
      const cleanEndpoint: ShaiyaEndpointConfig = {
        host: endpoint.host.trim() || '100.100.143.4',
        loginPort: Number(endpoint.loginPort) || 30800,
        gamePort: Number(endpoint.gamePort) || 30810,
      };
      saveShaiyaEndpoint(cleanEndpoint);
      setLoginError('');
      setConnecting(true);
      sfx.playLoginConfirm();
      try {
        await onLoginSubmit(u, password, remember, cleanEndpoint);
      } catch (err) {
        sfx.playError();
        const msg = err instanceof Error ? err.message : s.errConn;
        setLoginError(msg);
      } finally {
        setConnecting(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-between hud-safe-inset py-3 sm:py-6 px-3 bg-gradient-to-b from-black/65 via-black/25 to-black/80 overflow-y-auto">
        <div className="w-full max-w-4xl flex flex-col items-center gap-1 shrink-0 relative">
          <div className="self-end">
            <LanguageSwitcherPill lang={lang} onSelect={setLang} />
          </div>
          <svg viewBox="0 0 380 78" className="w-[min(320px,82vw)] hud-landscape-compact-logo mx-auto drop-shadow-[0_5px_14px_rgba(0,0,0,0.9)]">
            <text
              x="190"
              y="46"
              textAnchor="middle"
              className="font-shaiya-title"
              fill="#f6d57a"
              stroke="#2a1a07"
              strokeWidth="3.5"
              paintOrder="stroke"
              fontSize="40"
              fontWeight="700"
              letterSpacing="3"
            >
              SHAIYA JECLAN
            </text>
            <text
              x="190"
              y="68"
              textAnchor="middle"
              fill="#dfd0ac"
              fontSize="12"
              letterSpacing="4"
            >
              MOBILE · EPISODE 6
            </text>
          </svg>
        </div>

        <form
          onSubmit={handleConnect}
          className="w-[min(365px,92vw)] shaiya-panel rounded-md p-3.5 sm:p-5 flex flex-col gap-2.5 sm:gap-3 shadow-[0_14px_40px_rgba(0,0,0,0.85)] my-auto"
        >
          <div className="flex items-center justify-between border-b border-[#6e562b] pb-1.5 sm:pb-2 gap-2">
            <span className="font-shaiya-title text-sm font-bold text-[#f6d57a] tracking-wide">
              {s.loginTitle}
            </span>
            <button
              type="button"
              onClick={() => {
                sfx.playUiClick();
                setShowEndpointEditor((v) => !v);
              }}
              aria-label={s.serverSettings}
              title={s.serverSettings}
              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                showEndpointEditor
                  ? 'bg-[#4f3d1d] border-[#e8b85b] text-[#fde68a]'
                  : 'bg-black/55 border-[#6e562b] text-[#cbb88c] hover:text-[#f6d57a] hover:border-[#c9a14e]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>

          {showEndpointEditor && (
            <div className="space-y-2 bg-black/65 border border-[#5e4a25] rounded p-2.5 text-[11px]">
              <div className="grid grid-cols-12 gap-1.5">
                <label className="col-span-6 flex flex-col gap-0.5 text-[#cbb88c]">
                  <span>{s.serverIp}</span>
                  <input
                    type="text"
                    value={endpoint.host}
                    onChange={(e) => setEndpoint((p) => ({ ...p, host: e.target.value }))}
                    className="h-7 px-2 rounded bg-black/80 border border-[#725b31] text-xs text-[#fff6dc]"
                  />
                </label>
                <label className="col-span-3 flex flex-col gap-0.5 text-[#cbb88c]">
                  <span>Login</span>
                  <input
                    type="number"
                    value={endpoint.loginPort}
                    onChange={(e) =>
                      setEndpoint((p) => ({ ...p, loginPort: Number(e.target.value) || 30800 }))
                    }
                    className="h-7 px-1.5 rounded bg-black/80 border border-[#725b31] text-xs text-[#fff6dc]"
                  />
                </label>
                <label className="col-span-3 flex flex-col gap-0.5 text-[#cbb88c]">
                  <span>Game</span>
                  <input
                    type="number"
                    value={endpoint.gamePort}
                    onChange={(e) =>
                      setEndpoint((p) => ({ ...p, gamePort: Number(e.target.value) || 30810 }))
                    }
                    className="h-7 px-1.5 rounded bg-black/80 border border-[#725b31] text-xs text-[#fff6dc]"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 border-t border-[#4b3b1e]">
                {renderLogButtons(true)}
                <button
                  type="button"
                  onClick={() => {
                    sfx.playUiClick();
                    const clean: ShaiyaEndpointConfig = {
                      host: endpoint.host.trim() || '100.100.143.4',
                      loginPort: Number(endpoint.loginPort) || 30800,
                      gamePort: Number(endpoint.gamePort) || 30810,
                    };
                    setEndpoint(clean);
                    saveShaiyaEndpoint(clean);
                    setShowEndpointEditor(false);
                  }}
                  className="px-2.5 py-1 rounded shaiya-btn text-[10.5px] font-semibold ml-auto"
                >
                  {t('common.save')}
                </button>
              </div>
            </div>
          )}

          <label className="flex flex-col gap-1 text-xs text-[#e7d8b5]">
            <span className="font-semibold">{s.user}</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={s.user}
              autoComplete="username"
              className="h-9 sm:h-11 px-3 rounded bg-black/75 border border-[#725b31] text-sm text-[#fff6dc] placeholder-[#7f6f52] focus:outline-none focus:border-[#e0b85c]"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs text-[#e7d8b5]">
            <span className="font-semibold">{s.pass}</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={s.pass}
              autoComplete="current-password"
              className="h-9 sm:h-11 px-3 rounded bg-black/75 border border-[#725b31] text-sm text-[#fff6dc] placeholder-[#7f6f52] focus:outline-none focus:border-[#e0b85c]"
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-[#d6c49d] cursor-pointer select-none min-h-[26px] sm:min-h-[32px]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 accent-[#d8a745]"
            />
            <span>{s.remember}</span>
          </label>

          {(loginError || externalError) && (
            <div className="space-y-1.5 bg-[#3f1414]/85 border border-[#7f2b2b] rounded px-2.5 py-2">
              <p className="text-[11.5px] text-[#fca5a5] leading-snug">{loginError || externalError}</p>
              {renderLogButtons(true)}
            </div>
          )}

          <button
            type="submit"
            disabled={connecting}
            className="min-h-[42px] sm:min-h-[46px] rounded shaiya-btn font-shaiya-title text-sm font-bold tracking-wider uppercase disabled:opacity-60"
          >
            {connecting ? s.connecting : s.connect}
          </button>

          <button
            type="button"
            disabled={connecting}
            onClick={handleEnterLocal}
            className="min-h-[38px] rounded bg-black/70 border border-[#6e562b] text-xs font-semibold text-[#e5d5b0] hover:border-[#d8a745] hover:text-[#fde68a] transition-colors disabled:opacity-50"
          >
            {s.enterLocal}
          </button>
        </form>

        <div className="flex flex-col items-center gap-1.5 shrink-0 hud-landscape-hide">
          <PWAInstallButton />
          <p className="text-[11px] text-[#cbb88c] bg-black/60 px-3 py-1 rounded text-center">
            {s.compatNote}
          </p>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCREEN 2: FACTION / COUNTRY SELECTION (ALIANZA DE LA LUZ VS UNIÓN DE LA FURIA)
  // ---------------------------------------------------------------------------
  if (stage === 'faction') {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-between hud-safe-inset py-3 sm:py-5 px-3 bg-gradient-to-b from-black/75 via-black/45 to-black/85 overflow-y-auto">
        <div className="w-full max-w-4xl flex flex-col items-center gap-1 shrink-0">
          <div className="self-end">
            <LanguageSwitcherPill lang={lang} onSelect={setLang} />
          </div>
          <div className="text-center space-y-0.5">
            <h1 className="font-shaiya-title text-lg sm:text-2xl font-bold text-[#f6d57a] tracking-wider drop-shadow">
              {s.chooseCountry}
            </h1>
            <p className="text-[11px] sm:text-xs text-[#dcd0b6]">
              {s.accountSub} <span className="text-[#f6d57a] font-semibold">{savedUser}</span> · {s.selectFactionInTeos}
            </p>
          </div>
        </div>

        <div className="w-[min(820px,96vw)] grid grid-cols-1 min-[560px]:grid-cols-2 gap-2.5 sm:gap-4 my-auto py-2">
          {/* Alianza de la Luz */}
          <button
            type="button"
            onClick={() => {
              sfx.playUiClick();
              setPendingFaction('luz');
            }}
            className={`text-left rounded-md p-3 sm:p-4 transition-all shaiya-panel border-2 ${
              pendingFaction === 'luz'
                ? 'border-[#f4c553] shadow-[0_0_24px_rgba(244,197,83,0.35)]'
                : 'border-[#5a4726] opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5 sm:mb-2">
              <div className="flex items-center gap-2">
                <img
                  src="/shaiya/faction_luz.png"
                  alt={translateFactionLabel('luz', lang)}
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 drop-shadow"
                />
                <div>
                  <h2 className="font-shaiya-title text-sm sm:text-base font-bold text-[#fde68a]">
                    {translateFactionLabel('luz', lang)}
                  </h2>
                  <p className="text-[10.5px] sm:text-[11px] text-[#93c5fd]">{s.luzCapital}</p>
                </div>
              </div>
              {pendingFaction === 'luz' && (
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#f4c553]/20 border border-[#f4c553] text-[#fde68a] shrink-0">
                  {s.chosen}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-[#ded2b6] leading-snug mb-2">
              {s.luzStory}
            </p>
            <div className="text-[10.5px] sm:text-[11px] text-[#cbb993] flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.luzRaces[0]}</span>
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.luzRaces[1]}</span>
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.luzClassesLine}</span>
            </div>
          </button>

          {/* Unión de la Furia */}
          <button
            type="button"
            onClick={() => {
              sfx.playUiClick();
              setPendingFaction('furia');
            }}
            className={`text-left rounded-md p-3 sm:p-4 transition-all shaiya-panel border-2 ${
              pendingFaction === 'furia'
                ? 'border-[#e05246] shadow-[0_0_24px_rgba(224,82,70,0.35)]'
                : 'border-[#5a4726] opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5 sm:mb-2">
              <div className="flex items-center gap-2">
                <img
                  src="/shaiya/faction_furia.png"
                  alt={translateFactionLabel('furia', lang)}
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 drop-shadow"
                />
                <div>
                  <h2 className="font-shaiya-title text-sm sm:text-base font-bold text-[#fca5a5]">
                    {translateFactionLabel('furia', lang)}
                  </h2>
                  <p className="text-[10.5px] sm:text-[11px] text-[#f87171]">{s.furiaCapital}</p>
                </div>
              </div>
              {pendingFaction === 'furia' && (
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#ef4444]/20 border border-[#ef4444] text-[#fca5a5] shrink-0">
                  {s.chosen}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-[#ded2b6] leading-snug mb-2">
              {s.furiaStory}
            </p>
            <div className="text-[10.5px] sm:text-[11px] text-[#cbb993] flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.furiaRaces[0]}</span>
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.furiaRaces[1]}</span>
              <span className="px-2 py-0.5 rounded bg-black/55 border border-[#6e562b]">{s.furiaClassesLine}</span>
            </div>
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          {(actionError || externalError) && (
            <p className="text-[11.5px] text-[#fca5a5] bg-[#3f1414]/85 border border-[#7f2b2b] rounded px-3 py-1.5">
              {actionError || externalError}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={busyAction}
              onClick={() => {
                sfx.playUiClick();
                setActionError('');
                onBackToLogin();
              }}
              className="min-h-[40px] sm:min-h-[44px] px-5 rounded bg-black/75 border border-[#6e562b] text-xs text-[#e5d5b0] font-semibold hover:border-[#d7aa4c] disabled:opacity-50"
            >
              {s.back}
            </button>
            <button
              type="button"
              disabled={busyAction}
              onClick={async () => {
                if (busyAction) return;
                setActionError('');
                setBusyAction(true);
                sfx.playLoginConfirm();
                try {
                  await onSelectFaction(pendingFaction);
                } catch (err) {
                  sfx.playError();
                  setActionError(err instanceof Error ? err.message : s.errFaction);
                } finally {
                  setBusyAction(false);
                }
              }}
              className="min-h-[40px] sm:min-h-[44px] px-7 rounded shaiya-btn font-shaiya-title text-sm font-bold tracking-wider uppercase disabled:opacity-50"
            >
              {busyAction ? s.saving : s.confirmFaction}
            </button>
          </div>
          {renderLogButtons(true)}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // SCREEN 3: CHARACTER SELECTION & CREATION
  // ---------------------------------------------------------------------------
  const activeCharOpt = activeChar
    ? RACE_CLASS_OPTIONS.find((o) => o.id === activeChar.optionId)
    : undefined;
  const activeResolvedPrefix: CharacterPrefix = activeChar
    ? activeCharOpt
      ? resolvePrefixForOption(activeCharOpt, activeChar.sex)
      : activeChar.prefix
    : factionOptions[0]?.prefix ?? 'humf';

  const previewConfig = creating
    ? {
        prefix: createResolvedPrefix,
        weaponUrl: createOption?.weaponUrl ?? '/shaiya/item_12_12001_12001.bin',
        weaponClass: createOption?.weaponClass ?? '12',
        shieldUrl: createOption?.shieldUrl,
        armorTier: createOption?.armorTier ?? '20',
        faction: activeFaction,
      }
    : {
        prefix: activeResolvedPrefix,
        weaponUrl: activeChar?.weaponUrl ?? '/shaiya/item_12_12001_12001.bin',
        weaponClass: activeChar?.weaponClass ?? '12',
        shieldUrl: activeChar?.shieldUrl,
        armorTier: activeChar?.armorTier ?? '20',
        faction: activeFaction,
      };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busyAction) return;
    const cleaned = newName.trim();
    if (cleaned.length < 3 || cleaned.length > 14) {
      sfx.playError();
      setCreateError(s.nameRule);
      return;
    }
    if (!createOption) return;
    setCreateError('');
    setBusyAction(true);
    try {
      await onCreateCharacter(cleaned, createOption, createResolvedPrefix, createSex);
      sfx.playLoginConfirm();
      setNewName('');
      setCreating(false);
    } catch (err) {
      sfx.playError();
      setCreateError(err instanceof Error ? err.message : s.errCreate);
    } finally {
      setBusyAction(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between hud-safe-inset sm:p-5 bg-gradient-to-b from-black/60 via-black/30 to-black/80 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div>
          <h1 className="font-shaiya-title text-base sm:text-xl font-bold text-[#f6d57a] tracking-wide leading-tight">
            {s.charSelTitle}
          </h1>
          <p className="text-[11px] sm:text-xs text-[#d6c59f] flex flex-wrap items-center gap-1.5">
            <span>
              {s.user} <span className="text-[#f6d57a] font-semibold">{savedUser}</span> ·{' '}
              <span className={`inline-flex items-center gap-1 align-middle ${activeFaction === 'luz' ? 'text-[#93c5fd]' : 'text-[#fca5a5]'}`}>
                <img
                  src={activeFaction === 'luz' ? '/shaiya/faction_luz.png' : '/shaiya/faction_furia.png'}
                  alt={translateFactionLabel(activeFaction, lang)}
                  className="w-3.5 h-3.5 object-contain shrink-0"
                />
                {translateFactionLabel(activeFaction, lang)}
              </span>
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                networkMode === 'online'
                  ? 'bg-[#14532d]/80 border-[#4ade80] text-[#bbf7d0]'
                  : 'bg-black/65 border-[#6e562b] text-[#d6c49d]'
              }`}
            >
              {networkMode === 'online' ? `Online ${endpoint.host}` : s.localBadge}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <LanguageSwitcherPill lang={lang} onSelect={setLang} />
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={() => {
              sfx.playUiClick();
              setShowLogTools((v) => !v);
            }}
            className={`min-h-[34px] sm:min-h-[42px] px-2 sm:px-3 rounded border text-[11px] sm:text-xs inline-flex items-center gap-1 ${
              showLogTools
                ? 'bg-[#3f2f14] border-[#f4c553] text-[#fde68a]'
                : 'bg-black/75 border-[#6e562b] text-[#e5d5b0]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Log .txt</span>
          </button>
          <button
            type="button"
            disabled={busyAction}
            onClick={() => {
              sfx.playUiClick();
              setActionError('');
              onChangeFactionRequest();
            }}
            className="min-h-[34px] sm:min-h-[42px] px-2.5 sm:px-3.5 rounded bg-black/75 border border-[#7c6131] text-[11px] sm:text-xs font-semibold text-[#f5d57e] hover:border-[#f0bd55] disabled:opacity-50"
          >
            {s.changeFaction}
          </button>
          <button
            type="button"
            disabled={busyAction}
            onClick={() => {
              sfx.playUiClick();
              setActionError('');
              onBackToLogin();
            }}
            className="min-h-[34px] sm:min-h-[42px] px-2.5 sm:px-3.5 rounded bg-black/75 border border-[#6e562b] text-[11px] sm:text-xs text-[#e5d5b0] disabled:opacity-50"
          >
            {s.logout}
          </button>
        </div>
      </div>

      {showLogTools && (
        <div className="bg-black/75 border border-[#6e562b] rounded px-2.5 py-1.5 shrink-0 flex flex-wrap items-center justify-between gap-2 max-w-5xl w-full mx-auto">
          {renderLogButtons(true)}
        </div>
      )}

      {/* Main Split: 3D Pedestal + Slot / Creation Panel (side-by-side on mobile landscape >=560px) */}
      <div className="my-1.5 sm:my-2 flex-1 min-h-0 grid grid-cols-1 min-[560px]:grid-cols-12 gap-2 sm:gap-3 items-stretch max-w-5xl w-full mx-auto">
        {/* 3D Real Character Pedestal */}
        <div className="min-[560px]:col-span-6 lg:col-span-7 shaiya-panel rounded-md overflow-hidden flex flex-col justify-between p-1.5 sm:p-2 h-[33dvh] min-[560px]:h-auto min-h-[180px]">
          <CharacterPedestalPreview
            prefix={previewConfig.prefix}
            weaponUrl={previewConfig.weaponUrl}
            weaponClass={previewConfig.weaponClass}
            shieldUrl={previewConfig.shieldUrl}
            armorTier={previewConfig.armorTier}
            faction={previewConfig.faction}
          />
          {!creating && activeChar && (
            <div className="flex items-center justify-between px-2.5 py-1 bg-black/60 rounded border border-[#5e4a25] text-[11px] sm:text-xs shrink-0">
              <span className="font-bold text-[#fde68a] truncate">
                {activeChar.name}{' '}
                <span className="text-[#cbd5e1] font-normal">
                  {t('common.levelShort')}{activeChar.level}
                </span>
              </span>
              <span className="text-[#d6c49d] truncate ml-2">
                {translateRaceLabel(resolveRaceLabelForSex(activeChar.raceLabel, activeChar.sex), lang)} ·{' '}
                {translateClassName(activeChar.className, lang)} (
                {translateModeLabel(activeChar.mode, lang)})
              </span>
            </div>
          )}
        </div>

        {/* Character Slots / Creation Panel */}
        <div className="min-[560px]:col-span-6 lg:col-span-5 shaiya-panel rounded-md p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 min-h-0 overflow-hidden">
          {!creating ? (
            <>
              <div className="flex flex-col gap-1.5 min-h-0 flex-1">
                <div className="flex items-center justify-between border-b border-[#665028] pb-1.5 shrink-0">
                  <span className="font-shaiya-title text-xs sm:text-sm font-bold text-[#f6d57a]">
                    {s.slots} ({factionCharacters.length}/5)
                  </span>
                  {factionCharacters.length < 5 && (
                    <button
                      type="button"
                      onClick={() => {
                        sfx.playUiClick();
                        if (createOption) setCreateSex(createOption.nativeSex);
                        setCreating(true);
                      }}
                      className="min-h-[32px] sm:min-h-[36px] px-2.5 sm:px-3 rounded shaiya-btn text-[11px] sm:text-xs font-bold"
                    >
                      {s.createCharBtn}
                    </button>
                  )}
                </div>

                {factionCharacters.length === 0 ? (
                  <div className="py-6 text-center space-y-2">
                    <p className="text-xs text-[#d6c49d]">
                      {s.noCharsIn} {translateFactionLabel(activeFaction, lang)}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        sfx.playUiClick();
                        if (createOption) setCreateSex(createOption.nativeSex);
                        setCreating(true);
                      }}
                      className="min-h-[40px] px-5 rounded shaiya-btn text-xs font-bold"
                    >
                      {s.createFirst}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5 overflow-y-auto shaiya-scroll pr-0.5 flex-1 min-h-0">
                    {factionCharacters.map((ch) => {
                      const isSel = activeChar?.id === ch.id;
                      return (
                        <div
                          key={ch.id}
                          className={`rounded border p-2 flex items-center justify-between gap-2 transition-colors ${
                            isSel
                              ? 'bg-[#3d2e14]/85 border-[#f4c553]'
                              : 'bg-black/55 border-[#5a4726] hover:border-[#9e7c3e]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              sfx.playUiClick();
                              setConfirmDeleteId(null);
                              onSelectCharacter(ch.id);
                            }}
                            className="flex-1 text-left min-h-[34px] min-w-0"
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs sm:text-sm font-bold text-[#fff4d4] truncate">{ch.name}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-[#fde68a] shrink-0">
                                {t('common.levelShort')}{ch.level}
                              </span>
                            </div>
                            <div className="text-[10.5px] sm:text-[11px] text-[#cbb88c] truncate">
                              {translateRaceLabel(resolveRaceLabelForSex(ch.raceLabel, ch.sex), lang)} · {translateClassName(ch.className, lang)} · {s.modeWord} {translateModeLabel(ch.mode, lang)}
                            </div>
                          </button>

                          {confirmDeleteId === ch.id ? (
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={async () => {
                                if (busyAction) return;
                                sfx.playUiClick();
                                setConfirmDeleteId(null);
                                setActionError('');
                                setBusyAction(true);
                                try {
                                  await onDeleteCharacter(ch.id);
                                } catch (err) {
                                  sfx.playError();
                                  setActionError(err instanceof Error ? err.message : s.errDelete);
                                } finally {
                                  setBusyAction(false);
                                }
                              }}
                              className="min-h-[32px] px-2 rounded bg-[#7f1d1d] border border-[#ef4444] text-[10.5px] text-white font-semibold shrink-0 disabled:opacity-50"
                            >
                              {t('common.confirm')}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => {
                                sfx.playUiClick();
                                setConfirmDeleteId(ch.id);
                              }}
                              className="min-h-[32px] px-2 rounded bg-black/60 border border-[#5f4d2c] text-[10.5px] text-[#d6c49d] hover:text-[#fca5a5] shrink-0 disabled:opacity-50"
                            >
                              {t('common.delete')}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {(actionError || externalError) && (
                <div className="space-y-1 bg-[#3f1414]/85 border border-[#7f2b2b] rounded px-2.5 py-1.5 shrink-0">
                  <p className="text-[11px] text-[#fca5a5] leading-snug">{actionError || externalError}</p>
                  {renderLogButtons(true)}
                </div>
              )}

              <button
                type="button"
                disabled={!activeChar || busyAction}
                onClick={async () => {
                  if (!activeChar || busyAction) return;
                  setActionError('');
                  setBusyAction(true);
                  sfx.playLoginConfirm();
                  try {
                    await onEnterWorld();
                  } catch (err) {
                    sfx.playError();
                    setActionError(err instanceof Error ? err.message : s.errEnter);
                  } finally {
                    setBusyAction(false);
                  }
                }}
                className="min-h-[42px] sm:min-h-[48px] w-full rounded shaiya-btn font-shaiya-title text-xs sm:text-sm font-bold tracking-wider uppercase disabled:opacity-45 shrink-0"
              >
                {busyAction ? s.entering : s.enterWorld}
              </button>
            </>
          ) : (
            <form onSubmit={handleCreateSubmit} className="flex flex-col justify-between gap-2 h-full min-h-0">
              <div className="flex items-center justify-between border-b border-[#665028] pb-1 shrink-0">
                <span className="font-shaiya-title text-xs sm:text-sm font-bold text-[#f6d57a]">
                  {s.newChar}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sfx.playUiClick();
                    setCreating(false);
                    setCreateError('');
                  }}
                  className="text-xs text-[#cbb88c] hover:text-white px-2 py-0.5"
                >
                  {t('common.cancel')}
                </button>
              </div>

              <div className="space-y-2 overflow-y-auto shaiya-scroll pr-0.5 flex-1 min-h-0">
                <label className="flex flex-col gap-1 text-xs text-[#e5d5b0]">
                  <span className="font-semibold">{s.charName}</span>
                  <input
                    type="text"
                    maxLength={14}
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={s.charNamePh}
                    className="h-9 px-3 rounded bg-black/75 border border-[#725b31] text-sm text-[#fff6dc] focus:outline-none focus:border-[#e0b85c]"
                  />
                </label>

                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#e5d5b0]">{s.sexLabel}</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([
                      { val: 0 as const, label: `♂ ${s.male}` },
                      { val: 1 as const, label: `♀ ${s.female}` },
                    ]).map((sx) => (
                      <button
                        key={sx.val}
                        type="button"
                        onClick={() => {
                          sfx.playUiClick();
                          setCreateSex(sx.val);
                        }}
                        className={`min-h-[36px] px-2.5 rounded border text-xs font-bold transition-colors ${
                          createSex === sx.val
                            ? 'bg-[#3f2f14]/90 border-[#f4c553] text-[#fff3ce]'
                            : 'bg-black/55 border-[#5a4726] text-[#cbb88c]'
                        }`}
                      >
                        {sx.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-[#bfae86] leading-tight">{s.sexHint}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#e5d5b0]">
                    {s.raceClassCount} ({factionOptions.length})
                  </span>
                  <div className="space-y-2">
                    {raceGroups.map((group) => (
                      <div key={group.family} className="space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#f6d57a]/90 px-0.5">
                          {translateRaceLabel(group.label, lang)}
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {group.options.map((opt) => {
                            const isRanged = opt.weaponClass === '13' || opt.weaponClass === '12';
                            const sexTag = createSex === 1 ? '♀' : '♂';
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  sfx.playUiClick();
                                  setCreateOptionId(opt.id);
                                }}
                                className={`min-h-[42px] p-1.5 sm:p-2 rounded border text-left transition-colors ${
                                  createOption?.id === opt.id
                                    ? 'bg-[#3f2f14]/90 border-[#f4c553] text-[#fff3ce]'
                                    : 'bg-black/55 border-[#5a4726] text-[#cbb88c]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs font-bold leading-tight">
                                  <span className="truncate">{translateClassName(opt.className, lang)}</span>
                                  <span className={`text-[10px] shrink-0 ${createSex === 1 ? 'text-[#f9a8d4]' : 'text-[#93c5fd]'}`}>
                                    {sexTag}
                                  </span>
                                </div>
                                <div className="text-[9.5px] sm:text-[10px] opacity-85 truncate">
                                  {isRanged ? s.ranged : s.melee}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {createOption && (
                  <p className="text-[10.5px] sm:text-[11px] text-[#ded2b6] bg-black/50 p-1.5 sm:p-2 rounded border border-[#524020]">
                    {translateClassDescription(createOption.id, createOption.description, lang)}
                  </p>
                )}

                {(createError || externalError) && (
                  <div className="space-y-1.5 bg-[#3f1414]/80 border border-[#7f2b2b] rounded px-2.5 py-2">
                    <p className="text-xs text-[#fca5a5]">{createError || externalError}</p>
                    {renderLogButtons(true)}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={busyAction}
                className="min-h-[42px] sm:min-h-[46px] w-full rounded shaiya-btn font-shaiya-title text-xs sm:text-sm font-bold tracking-wider uppercase shrink-0 disabled:opacity-50"
              >
                {busyAction ? s.creating : s.createBtn}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="text-center text-[10.5px] sm:text-[11px] text-[#cbb88c]/85 shrink-0 hud-landscape-hide">
        {s.footer}
      </div>
    </div>
  );
};
