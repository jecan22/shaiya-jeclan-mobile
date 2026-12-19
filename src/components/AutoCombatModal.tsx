import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Heart,
  Play,
  Plus,
  RotateCcw,
  Shield,
  Sparkles,
  Square,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import { translateSkill } from '../i18n/gameEntities';
import { useI18n } from '../i18n/I18nContext';
import {
  AutoCombatConfig,
  SkillDef,
  buildDefaultAutoCombatConfig,
} from '../types/shaiya';
import { SkillArtIcon } from './SkillIconSvg';

interface AutoCombatModalProps {
  open: boolean;
  active: boolean;
  statusText: string;
  skills: SkillDef[];
  config: AutoCombatConfig;
  hpPotQty: number;
  mpPotQty: number;
  onChangeConfig: (next: AutoCombatConfig) => void;
  onToggleActive: () => void;
  onClose: () => void;
}

type ModalTab = 'combat' | 'heal';

export const AutoCombatModal: React.FC<AutoCombatModalProps> = ({
  open,
  active,
  statusText,
  skills,
  config,
  hpPotQty,
  mpPotQty,
  onChangeConfig,
  onToggleActive,
  onClose,
}) => {
  const { lang } = useI18n();
  const L = (es: string, en: string, ro: string) =>
    lang === 'en' ? en : lang === 'ro' ? ro : es;

  const [tab, setTab] = useState<ModalTab>('combat');

  const skillById = useMemo(() => {
    const m = new Map<string, SkillDef>();
    for (const sk of skills) m.set(sk.id, sk);
    return m;
  }, [skills]);

  const attackPool = useMemo(
    () =>
      skills.filter(
        (s) =>
          s.category !== 'Passive' &&
          (s.combatMode === 'melee' ||
            s.combatMode === 'arrow' ||
            s.combatMode === 'magic')
      ),
    [skills]
  );

  const healPool = useMemo(
    () => skills.filter((s) => s.category !== 'Passive' && s.combatMode === 'heal'),
    [skills]
  );

  const buffPool = useMemo(
    () => skills.filter((s) => s.category !== 'Passive' && s.combatMode === 'buff'),
    [skills]
  );

  if (!open) return null;

  const moveItem = (list: string[], idx: number, dir: -1 | 1): string[] => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return list;
    const copy = [...list];
    const [picked] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, picked);
    return copy;
  };

  const addToSequence = (key: 'attackSkillIds' | 'healSkillIds' | 'buffSkillIds', id: string) => {
    const current = config[key];
    if (key === 'attackSkillIds') {
      if (current.length >= 8) return;
      onChangeConfig({ ...config, attackSkillIds: [...current, id] });
      return;
    }
    if (current.includes(id)) return;
    onChangeConfig({ ...config, [key]: [...current, id] });
  };

  const removeAt = (key: 'attackSkillIds' | 'healSkillIds' | 'buffSkillIds', idx: number) => {
    const copy = [...config[key]];
    copy.splice(idx, 1);
    onChangeConfig({ ...config, [key]: copy });
  };

  const resetDefaults = () => {
    onChangeConfig(buildDefaultAutoCombatConfig(skills));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-2"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="shaiya-panel w-[min(520px,96vw)] max-h-[90vh] flex flex-col rounded border border-[#9b7a3c] bg-[#14100c]/96 shadow-[0_14px_40px_rgba(0,0,0,0.92)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-gradient-to-r from-[#281f12] via-[#1d170e] to-[#281f12] border-b border-[#6e562b]">
          <div className="flex items-center gap-2 min-w-0">
            <Swords className="w-4 h-4 text-[#f5ca63] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-bold text-[#fde68a] truncate">
                {L('Auto-Ataque y Secuencia de Skills', 'Auto-Attack & Skill Sequence', 'Auto-Atac & Secvență Abilități')}
              </h2>
              <p className="text-[10px] text-[#cbb88c] truncate">
                {active
                  ? `${L('Activo', 'Active', 'Activ')}: ${statusText}`
                  : L(
                      'Salta cooldowns en espera, cura automático y respeta movimiento manual.',
                      'Smart-skips skills on cooldown, auto-heals and yields to manual input.',
                      'Sare peste cooldown, vindecă automat și cedează controlul manual.'
                    )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded bg-black/50 border border-[#5f4d2c] text-[#e5dec9] hover:text-white flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 px-3 pt-2 border-b border-[#3f321c] bg-[#120e0a]">
          <button
            type="button"
            onClick={() => setTab('combat')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-t border border-b-0 transition-colors ${
              tab === 'combat'
                ? 'bg-[#2a2012] border-[#b78f42] text-[#fde68a]'
                : 'bg-[#17120c] border-[#3d301b] text-[#a79776] hover:text-[#e5dec9]'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            <span>
              {L('Combate', 'Combat', 'Luptă')} ({config.attackSkillIds.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('heal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-t border border-b-0 transition-colors ${
              tab === 'heal'
                ? 'bg-[#15291d] border-[#4ade80]/80 text-[#bbf7d0]'
                : 'bg-[#17120c] border-[#3d301b] text-[#a79776] hover:text-[#e5dec9]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>
              {L('Curación, Buffs y Caza', 'Heal, Buffs & Hunt', 'Vindecare & Vânătoare')} ({config.healSkillIds.length})
            </span>
          </button>
          <div className="flex-1" />
          <button
            type="button"
            onClick={resetDefaults}
            title={L('Restaurar valores sugeridos', 'Reset recommended defaults', 'Resetează implicit')}
            className="flex items-center gap-1 px-2 py-1 mb-1 text-[10px] rounded bg-[#231b10] border border-[#6e562b] text-[#f3cf72] hover:border-[#e6be69]"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">{L('Auto-Rellenar', 'Auto-Fill', 'Auto-Completare')}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto shaiya-scroll p-3 space-y-3">
          {tab === 'combat' ? (
            <>
              {/* Active Ordered Sequence */}
              <div className="shaiya-subbox rounded p-2.5 space-y-2 border border-[#5d4a28] bg-black/35">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#f6d57a]">
                    {L('Orden de rotación (1 → N)', 'Rotation Order (1 → N)', 'Ordine rotație (1 → N)')}
                  </span>
                  {config.attackSkillIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onChangeConfig({ ...config, attackSkillIds: [] })}
                      className="flex items-center gap-1 text-[10px] text-[#fca5a5] hover:text-white"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{L('Limpiar', 'Clear', 'Golește')}</span>
                    </button>
                  )}
                </div>

                {config.attackSkillIds.length === 0 ? (
                  <p className="text-[10.5px] text-[#b4a585] py-2 text-center">
                    {L(
                      'Sin skills en secuencia. Se usará ataque básico si está activado abajo, o añade skills desde la lista.',
                      'No skills in sequence. Basic attack fallback will be used if enabled, or add skills below.',
                      'Nicio abilitate în secvență. Adaugă abilități din lista de mai jos.'
                    )}
                  </p>
                ) : (
                  <div className="space-y-1">
                    {config.attackSkillIds.map((sid, idx) => {
                      const raw = skillById.get(sid);
                      const sk = raw ? translateSkill(raw, lang) : null;
                      if (!sk) return null;
                      return (
                        <div
                          key={`${sid}-${idx}`}
                          className="flex items-center gap-2 px-2 py-1 rounded bg-[#1b150e] border border-[#564324]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#3f2f16] border border-[#b48b44] text-[10px] font-shaiya-num font-bold text-[#fde68a] flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <div className="w-7 h-7 rounded-sm bg-[#0f0c09] border border-[#6e562b] overflow-hidden shrink-0">
                            <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[11px] font-semibold text-[#f5ecd8] truncate">
                              {sk.name}
                            </div>
                            <div className="text-[9.5px] text-[#bfae8b] font-shaiya-num">
                              CD {sk.cooldownSec}s
                              {sk.mpCost > 0 ? ` · ${sk.mpCost} MP` : ''}
                              {sk.spCost > 0 ? ` · ${sk.spCost} SP` : ''}
                              {` · ${sk.rangeMeters}m`}
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                onChangeConfig({
                                  ...config,
                                  attackSkillIds: moveItem(config.attackSkillIds, idx, -1),
                                })
                              }
                              className="w-6 h-6 rounded bg-black/50 border border-[#4e3e22] text-[#e6c473] disabled:opacity-30 flex items-center justify-center"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === config.attackSkillIds.length - 1}
                              onClick={() =>
                                onChangeConfig({
                                  ...config,
                                  attackSkillIds: moveItem(config.attackSkillIds, idx, 1),
                                })
                              }
                              className="w-6 h-6 rounded bg-black/50 border border-[#4e3e22] text-[#e6c473] disabled:opacity-30 flex items-center justify-center"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeAt('attackSkillIds', idx)}
                              className="w-6 h-6 rounded bg-[#3b1515] border border-[#8b3030] text-[#fca5a5] flex items-center justify-center ml-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Available Attack Skills */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#e6d6b3]">
                    {L('Skills de ataque disponibles (toca + para añadir, máx. 8)', 'Available attack skills (tap + to append, max 8)', 'Abilități de atac disponibile (max 8)')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {attackPool.map((raw) => {
                    const sk = translateSkill(raw, lang);
                    const countInSeq = config.attackSkillIds.filter((x) => x === sk.id).length;
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        disabled={config.attackSkillIds.length >= 8}
                        onClick={() => addToSequence('attackSkillIds', sk.id)}
                        className="flex items-center gap-2 p-1.5 rounded bg-[#18130d] border border-[#4e3e22] hover:border-[#cfa754] text-left disabled:opacity-45 active:scale-[0.99]"
                      >
                        <div className="w-8 h-8 rounded-sm bg-[#0f0c09] border border-[#6e562b] overflow-hidden shrink-0">
                          <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-medium text-[#f5ecd8] truncate">
                            {sk.name}
                          </div>
                          <div className="text-[9.5px] text-[#cbb88c] font-shaiya-num truncate">
                            {sk.damageBase > 0 ? `${sk.damageBase} dmg · ` : ''}
                            {sk.cooldownSec}s · {sk.rangeMeters}m
                          </div>
                        </div>
                        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#2d2314] border border-[#8e6f38] text-[10px] font-bold text-[#fde68a] shrink-0">
                          <Plus className="w-3 h-3" />
                          {countInSeq > 0 ? `×${countInSeq}` : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fallback option */}
              <label className="flex items-center justify-between gap-2 px-2.5 py-2 rounded bg-[#18140e] border border-[#4b3c23] cursor-pointer">
                <span className="text-[11px] text-[#e6d6b3]">
                  {L(
                    'Usar ataque básico mientras las demás skills están en recarga',
                    'Use basic attack while configured skills are on cooldown',
                    'Folosește atacul de bază când abilitățile sunt în cooldown'
                  )}
                </span>
                <input
                  type="checkbox"
                  checked={config.fallbackBasicAttack}
                  onChange={(e) =>
                    onChangeConfig({ ...config, fallbackBasicAttack: e.target.checked })
                  }
                  className="accent-[#eab308] w-4 h-4 shrink-0"
                />
              </label>
            </>
          ) : (
            <>
              {/* Healing Skill Sequence + Threshold */}
              <div className="shaiya-subbox rounded p-2.5 space-y-2 border border-[#28593c] bg-[#0e1c14]/70">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#86efac]">
                    <Heart className="w-3.5 h-3.5" />
                    {L('Skills de Curación Automática', 'Auto-Healing Skills', 'Abilități Vindecare Automată')}
                  </span>
                  <span className="text-[10.5px] font-shaiya-num font-bold text-[#bbf7d0]">
                    HP &lt; {config.healHpThresholdPct}%
                  </span>
                </div>

                <input
                  type="range"
                  min={25}
                  max={90}
                  step={5}
                  value={config.healHpThresholdPct}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      healHpThresholdPct: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#22c55e]"
                />

                {healPool.length === 0 ? (
                  <p className="text-[10px] text-[#9ec4ad]">
                    {L(
                      'Esta clase no tiene hechizos de curación propios; se usarán pociones de HP abajo.',
                      'This class has no healing spells; HP potions below will be used.',
                      'Această clasă nu are vrăji de vindecare; se vor folosi poțiuni HP mai jos.'
                    )}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {config.healSkillIds.length > 0 && (
                      <div className="space-y-1">
                        {config.healSkillIds.map((sid, idx) => {
                          const raw = skillById.get(sid);
                          const sk = raw ? translateSkill(raw, lang) : null;
                          if (!sk) return null;
                          return (
                            <div
                              key={`${sid}-${idx}`}
                              className="flex items-center gap-2 px-2 py-1 rounded bg-[#12261a] border border-[#2f6f49]"
                            >
                              <span className="text-[10px] font-shaiya-num font-bold text-[#86efac] w-4">
                                #{idx + 1}
                              </span>
                              <div className="w-6 h-6 rounded-sm bg-black/70 border border-[#3c8358] overflow-hidden shrink-0">
                                <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                              </div>
                              <div className="min-w-0 flex-1 text-[11px] text-[#dcfce7] truncate">
                                {sk.name}{' '}
                                <span className="text-[9.5px] text-[#86efac]">
                                  (+{sk.healAmount ?? 180} · {sk.mpCost} MP · {sk.cooldownSec}s)
                                </span>
                              </div>
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() =>
                                  onChangeConfig({
                                    ...config,
                                    healSkillIds: moveItem(config.healSkillIds, idx, -1),
                                  })
                                }
                                className="w-5 h-5 rounded bg-black/50 text-[#bbf7d0] disabled:opacity-30 flex items-center justify-center"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === config.healSkillIds.length - 1}
                                onClick={() =>
                                  onChangeConfig({
                                    ...config,
                                    healSkillIds: moveItem(config.healSkillIds, idx, 1),
                                  })
                                }
                                className="w-5 h-5 rounded bg-black/50 text-[#bbf7d0] disabled:opacity-30 flex items-center justify-center"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeAt('healSkillIds', idx)}
                                className="w-5 h-5 rounded bg-[#4c1414] text-[#fca5a5] flex items-center justify-center"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {healPool.map((raw) => {
                        const sk = translateSkill(raw, lang);
                        const added = config.healSkillIds.includes(sk.id);
                        return (
                          <button
                            key={sk.id}
                            type="button"
                            onClick={() => {
                              if (added) {
                                onChangeConfig({
                                  ...config,
                                  healSkillIds: config.healSkillIds.filter((x) => x !== sk.id),
                                });
                              } else {
                                addToSequence('healSkillIds', sk.id);
                              }
                            }}
                            className={`flex items-center gap-1.5 px-2 py-1 rounded border text-[10.5px] ${
                              added
                                ? 'bg-[#19422b] border-[#4ade80] text-[#dcfce7]'
                                : 'bg-black/45 border-[#385e47] text-[#a7ccb5] hover:border-[#4ade80]'
                            }`}
                          >
                            <div className="w-5 h-5 rounded-sm overflow-hidden shrink-0">
                              <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                            </div>
                            <span>{sk.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Potions Z / X */}
              <div className="shaiya-subbox rounded p-2.5 space-y-2 border border-[#5d4a28] bg-black/35">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-[#fca5a5] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.useHpPotion}
                      onChange={(e) =>
                        onChangeConfig({ ...config, useHpPotion: e.target.checked })
                      }
                      className="accent-[#ef4444] w-4 h-4"
                    />
                    <span>
                      {L('Auto-Poción HP [Z]', 'Auto HP Potion [Z]', 'Auto Poțiune HP [Z]')} ({hpPotQty})
                    </span>
                  </label>
                  <span className="text-[10.5px] font-shaiya-num text-[#fecaca]">
                    HP &lt; {config.hpPotionThresholdPct}%
                  </span>
                </div>
                {config.useHpPotion && (
                  <input
                    type="range"
                    min={15}
                    max={85}
                    step={5}
                    value={config.hpPotionThresholdPct}
                    onChange={(e) =>
                      onChangeConfig({
                        ...config,
                        hpPotionThresholdPct: Number(e.target.value),
                      })
                    }
                    className="w-full accent-[#ef4444]"
                  />
                )}

                <div className="border-t border-[#3b301c] pt-2 flex items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-[#93c5fd] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.useMpPotion}
                      onChange={(e) =>
                        onChangeConfig({ ...config, useMpPotion: e.target.checked })
                      }
                      className="accent-[#3b82f6] w-4 h-4"
                    />
                    <span>
                      {L('Auto-Poción MP [X]', 'Auto MP Potion [X]', 'Auto Poțiune MP [X]')} ({mpPotQty})
                    </span>
                  </label>
                  <span className="text-[10.5px] font-shaiya-num text-[#bfdbfe]">
                    MP &lt; {config.mpPotionThresholdPct}%
                  </span>
                </div>
                {config.useMpPotion && (
                  <input
                    type="range"
                    min={10}
                    max={75}
                    step={5}
                    value={config.mpPotionThresholdPct}
                    onChange={(e) =>
                      onChangeConfig({
                        ...config,
                        mpPotionThresholdPct: Number(e.target.value),
                      })
                    }
                    className="w-full accent-[#3b82f6]"
                  />
                )}
              </div>

              {/* Auto Buffs */}
              {buffPool.length > 0 && (
                <div className="shaiya-subbox rounded p-2.5 space-y-2 border border-[#2d4a70] bg-[#0e1724]/70">
                  <label className="flex items-center justify-between gap-2 cursor-pointer">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#93c5fd]">
                      <Sparkles className="w-3.5 h-3.5" />
                      {L('Auto-Buffs / Auras (sin acumulación duplicada)', 'Auto-Buffs / Auras (safe duration renewal)', 'Auto-Buff / Aure')}
                    </span>
                    <input
                      type="checkbox"
                      checked={config.autoBuff}
                      onChange={(e) =>
                        onChangeConfig({ ...config, autoBuff: e.target.checked })
                      }
                      className="accent-[#3b82f6] w-4 h-4"
                    />
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {buffPool.map((raw) => {
                      const sk = translateSkill(raw, lang);
                      const enabled = config.buffSkillIds.includes(sk.id);
                      return (
                        <button
                          key={sk.id}
                          type="button"
                          onClick={() => {
                            const nextIds = enabled
                              ? config.buffSkillIds.filter((x) => x !== sk.id)
                              : [...config.buffSkillIds, sk.id];
                            onChangeConfig({ ...config, buffSkillIds: nextIds });
                          }}
                          className={`flex items-center gap-1.5 px-2 py-1 rounded border text-[10.5px] ${
                            enabled
                              ? 'bg-[#173054] border-[#60a5fa] text-[#dbeafe]'
                              : 'bg-black/45 border-[#334662] text-[#9fb3cf]'
                          }`}
                        >
                          <div className="w-5 h-5 rounded-sm overflow-hidden shrink-0">
                            <SkillArtIcon kind={sk.iconKind} accent={sk.accent} iconId={sk.skillIconId} />
                          </div>
                          <span>{sk.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Targeting & Radius */}
              <div className="shaiya-subbox rounded p-2.5 space-y-2 border border-[#5d4a28] bg-black/35">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#f6d57a]">
                    <Shield className="w-3.5 h-3.5" />
                    {L('Radio de búsqueda de monstruos', 'Monster search radius', 'Raza de căutare')}
                  </span>
                  <div className="flex items-center gap-1">
                    {[15, 25, 35, 50].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onChangeConfig({ ...config, searchRadiusMeters: r })}
                        className={`px-2 py-0.5 rounded text-[10px] font-shaiya-num font-bold border ${
                          config.searchRadiusMeters === r
                            ? 'bg-[#5c4319] border-[#f4c553] text-[#fef08a]'
                            : 'bg-black/45 border-[#4c3e25] text-[#cbb88c]'
                        }`}
                      >
                        {r}m
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-2 text-[11px] text-[#e6d6b3] cursor-pointer">
                  <span>
                    {L(
                      'Buscar automáticamente el siguiente enemigo al matar',
                      'Automatically target next nearest enemy after kill',
                      'Selectează automat următorul inamic'
                    )}
                  </span>
                  <input
                    type="checkbox"
                    checked={config.autoRetarget}
                    onChange={(e) =>
                      onChangeConfig({ ...config, autoRetarget: e.target.checked })
                    }
                    className="accent-[#eab308] w-4 h-4 shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 text-[11px] text-[#e6d6b3] cursor-pointer">
                  <span>
                    {L(
                      'Mantener zona de inicio (vuelve al punto inicial si no hay mobs)',
                      'Stay near start anchor (returns to origin when clear)',
                      'Rămâi lângă punctul de start'
                    )}
                  </span>
                  <input
                    type="checkbox"
                    checked={config.stayNearOrigin}
                    onChange={(e) =>
                      onChangeConfig({ ...config, stayNearOrigin: e.target.checked })
                    }
                    className="accent-[#eab308] w-4 h-4 shrink-0"
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#110d09] border-t border-[#5d4a28]">
          <button
            type="button"
            onClick={onToggleActive}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded text-[11.5px] font-bold border transition-all active:scale-95 ${
              active
                ? 'bg-gradient-to-b from-[#7f1d1d] to-[#450a0a] border-[#f87171] text-[#fee2e2]'
                : 'bg-gradient-to-b from-[#166534] to-[#0d3b1e] border-[#4ade80] text-[#dcfce7]'
            }`}
          >
            {active ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>
              {active
                ? L('Detener Auto-Ataque', 'Stop Auto-Attack', 'Oprește Auto-Atac')
                : L('Iniciar Auto-Ataque', 'Start Auto-Attack', 'Pornește Auto-Atac')}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="shaiya-btn px-3.5 py-1.5 rounded text-[11.5px] font-semibold"
          >
            {L('Listo', 'Done', 'Gata')}
          </button>
        </div>
      </div>
    </div>
  );
};
