import React from 'react';

export interface SpriteSheetSpec {
  cols: number;
  rows: number;
}

export const ICON_SHEET_SPECS: Record<string, SpriteSheetSpec> = {
  '01': { cols: 4, rows: 16 },
  '02': { cols: 4, rows: 16 },
  '03': { cols: 4, rows: 16 },
  '04': { cols: 4, rows: 16 },
  '05': { cols: 4, rows: 16 },
  '06': { cols: 4, rows: 16 },
  '07': { cols: 4, rows: 16 },
  '08': { cols: 4, rows: 16 },
  '09': { cols: 4, rows: 16 },
  '10': { cols: 4, rows: 16 },
  '11': { cols: 4, rows: 16 },
  '12': { cols: 4, rows: 16 },
  '13': { cols: 4, rows: 16 },
  '14': { cols: 4, rows: 16 },
  '15': { cols: 4, rows: 16 },
  '16': { cols: 4, rows: 16 },
  '17': { cols: 4, rows: 16 },
  '18': { cols: 4, rows: 16 },
  '19': { cols: 4, rows: 16 },
  '20': { cols: 4, rows: 16 },
  '21': { cols: 4, rows: 16 },
  '22': { cols: 4, rows: 16 },
  '23': { cols: 4, rows: 16 },
  '24': { cols: 4, rows: 16 },
  '29': { cols: 4, rows: 4 },
  '31': { cols: 4, rows: 16 },
  '32': { cols: 4, rows: 16 },
  '33': { cols: 4, rows: 16 },
  '34': { cols: 4, rows: 16 },
  '35': { cols: 4, rows: 16 },
  '36': { cols: 4, rows: 16 },
  '37': { cols: 4, rows: 16 },
  '38': { cols: 4, rows: 16 },
  '39': { cols: 4, rows: 16 },
  '40': { cols: 4, rows: 16 },
  '96': { cols: 4, rows: 16 },
  '97': { cols: 4, rows: 16 },
  icon_DualLayer: { cols: 16, rows: 16 },
  icon_pet: { cols: 16, rows: 16 },
  icon_quest: { cols: 8, rows: 16 },
  icon_rapis: { cols: 8, rows: 16 },
  icon_skill: { cols: 16, rows: 16 },
  icon_skill2: { cols: 16, rows: 16 },
  icon_skill3: { cols: 16, rows: 16 },
  icon_somo: { cols: 16, rows: 16 },
  icon_somo1: { cols: 16, rows: 16 },
  icon_somo2: { cols: 16, rows: 16 },
  icon_somo3: { cols: 16, rows: 16 },
  icon_Wing: { cols: 16, rows: 16 },
};

export function resolveSkillSprite(iconId?: number): { sheet: string; cell: number } | null {
  if (typeof iconId !== 'number' || !Number.isFinite(iconId) || iconId <= 0) return null;
  if (iconId >= 2001) {
    return { sheet: 'icon_skill3', cell: iconId - 2001 };
  }
  if (iconId >= 1001) {
    return { sheet: 'icon_skill2', cell: iconId - 1001 };
  }
  return { sheet: 'icon_skill', cell: iconId - 1 };
}

export function getSpriteStyle(sheet: string, cell: number): React.CSSProperties | null {
  const spec = ICON_SHEET_SPECS[sheet];
  if (!spec || cell < 0 || cell >= spec.cols * spec.rows) return null;
  const col = cell % spec.cols;
  const row = Math.floor(cell / spec.cols);
  const posX = spec.cols > 1 ? (col / (spec.cols - 1)) * 100 : 0;
  const posY = spec.rows > 1 ? (row / (spec.rows - 1)) * 100 : 0;
  return {
    backgroundImage: `url(/shaiya/icons/${sheet}.png)`,
    backgroundSize: `${spec.cols * 100}% ${spec.rows * 100}%`,
    backgroundPosition: `${posX}% ${posY}%`,
    backgroundRepeat: 'no-repeat',
  };
}
