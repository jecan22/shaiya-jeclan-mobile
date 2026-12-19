export interface PvpRankInfo {
  rankNum: number;
  title: string;
  badgeUrl: string;
}

// Official Shaiya 31-rank PvP kill thresholds (ranks 1..31 from grade2.tga).
// 0 kills renders rank 0 ('Novato') without a rank badge emblem.
const RANK_DEFINITIONS: ReadonlyArray<{ minKills: number; title: string }> = [
  { minKills: 1, title: 'Recluta' },
  { minKills: 50, title: 'Soldado' },
  { minKills: 300, title: 'Guerrero' },
  { minKills: 1000, title: 'Veterano' },
  { minKills: 5000, title: 'Centurión' },
  { minKills: 10000, title: 'Caballero' },
  { minKills: 20000, title: 'Escudero' },
  { minKills: 30000, title: 'Barón' },
  { minKills: 40000, title: 'Vizconde' },
  { minKills: 50000, title: 'Conde' },
  { minKills: 70000, title: 'Marqués' },
  { minKills: 90000, title: 'Duque' },
  { minKills: 110000, title: 'Príncipe' },
  { minKills: 130000, title: 'Comandante' },
  { minKills: 150000, title: 'Gran Mariscal' },
  { minKills: 200000, title: 'Guardián I' },
  { minKills: 250000, title: 'Guardián II' },
  { minKills: 300000, title: 'Guardián III' },
  { minKills: 350000, title: 'Paladín I' },
  { minKills: 400000, title: 'Paladín II' },
  { minKills: 450000, title: 'Paladín III' },
  { minKills: 500000, title: 'Templario I' },
  { minKills: 550000, title: 'Templario II' },
  { minKills: 600000, title: 'Templario III' },
  { minKills: 650000, title: 'Soberano I' },
  { minKills: 700000, title: 'Soberano II' },
  { minKills: 750000, title: 'Soberano III' },
  { minKills: 800000, title: 'Héroe I' },
  { minKills: 850000, title: 'Héroe II' },
  { minKills: 900000, title: 'Héroe III' },
  { minKills: 1000000, title: 'Leyenda Suprema' },
];

export function getPvpRankInfo(kills: number = 0, _deaths: number = 0): PvpRankInfo {
  const safeKills = Number.isFinite(kills) ? Math.max(0, Math.floor(kills)) : 0;
  let rankNum = 0;
  for (let i = RANK_DEFINITIONS.length - 1; i >= 0; i--) {
    if (safeKills >= RANK_DEFINITIONS[i].minKills) {
      rankNum = i + 1;
      break;
    }
  }

  if (rankNum === 0) {
    return {
      rankNum: 0,
      title: 'Novato',
      badgeUrl: '',
    };
  }

  const def = RANK_DEFINITIONS[rankNum - 1];
  const badgeUrl = `/shaiya/rank_${String(rankNum).padStart(2, '0')}.png`;

  return {
    rankNum,
    title: def.title,
    badgeUrl,
  };
}
