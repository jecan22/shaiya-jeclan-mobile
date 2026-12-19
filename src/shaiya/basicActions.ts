import { BasicActionId } from '../types/shaiya';

export const BASIC_ACTION_PREFIX = 'action:';

export interface BasicActionItemDef {
  id: BasicActionId;
  iconSrc: string;
  labelKey:
    | 'dock.action.sit'
    | 'dock.action.walk'
    | 'dock.action.autorun'
    | 'dock.action.pickup'
    | 'dock.action.attack'
    | 'dock.action.victory'
    | 'dock.action.beg'
    | 'dock.action.love'
    | 'dock.action.laugh'
    | 'dock.action.clap'
    | 'dock.action.greet'
    | 'dock.action.start'
    | 'dock.action.defeat'
    | 'dock.action.provoke'
    | 'dock.action.insult'
    | 'dock.action.market';
  hotkey?: string;
}

export const BASIC_ACTION_ITEMS: BasicActionItemDef[] = [
  { id: 'sit', iconSrc: '/shaiya/ui/actions/act_00_sit.png', labelKey: 'dock.action.sit' },
  { id: 'walk', iconSrc: '/shaiya/ui/actions/act_01_walk.png', labelKey: 'dock.action.walk' },
  { id: 'autorun', iconSrc: '/shaiya/ui/actions/act_02_autorun.png', labelKey: 'dock.action.autorun' },
  { id: 'pickup', iconSrc: '/shaiya/ui/actions/act_03_pickup.png', labelKey: 'dock.action.pickup', hotkey: 'E' },
  { id: 'attack', iconSrc: '/shaiya/ui/actions/act_04_attack.png', labelKey: 'dock.action.attack', hotkey: 'F' },
  { id: 'victory', iconSrc: '/shaiya/ui/actions/act_05_victory.png', labelKey: 'dock.action.victory' },
  { id: 'beg', iconSrc: '/shaiya/ui/actions/act_06_beg.png', labelKey: 'dock.action.beg' },
  { id: 'love', iconSrc: '/shaiya/ui/actions/act_07_love.png', labelKey: 'dock.action.love' },
  { id: 'laugh', iconSrc: '/shaiya/ui/actions/act_08_laugh.png', labelKey: 'dock.action.laugh' },
  { id: 'clap', iconSrc: '/shaiya/ui/actions/act_09_clap.png', labelKey: 'dock.action.clap' },
  { id: 'greet', iconSrc: '/shaiya/ui/actions/act_10_greet.png', labelKey: 'dock.action.greet' },
  { id: 'start', iconSrc: '/shaiya/ui/actions/act_11_start.png', labelKey: 'dock.action.start' },
  { id: 'defeat', iconSrc: '/shaiya/ui/actions/act_12_defeat.png', labelKey: 'dock.action.defeat' },
  { id: 'provoke', iconSrc: '/shaiya/ui/actions/act_13_provoke.png', labelKey: 'dock.action.provoke' },
  { id: 'insult', iconSrc: '/shaiya/ui/actions/act_14_insult.png', labelKey: 'dock.action.insult' },
  { id: 'market', iconSrc: '/shaiya/ui/actions/act_15_market.png', labelKey: 'dock.action.market' },
];

export function makeBasicActionRef(actionId: BasicActionId): string {
  return `${BASIC_ACTION_PREFIX}${actionId}`;
}

export function parseBasicActionRef(slotVal: string | null | undefined): BasicActionItemDef | null {
  if (!slotVal || !slotVal.startsWith(BASIC_ACTION_PREFIX)) return null;
  const rawId = slotVal.slice(BASIC_ACTION_PREFIX.length) as BasicActionId;
  return BASIC_ACTION_ITEMS.find((a) => a.id === rawId) ?? null;
}
