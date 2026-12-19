import { MallTab, QuestEntry, SkillDef } from '../types/shaiya';
import type { NpcDef, PortalDef } from '../shaiya/npcPortalData';
import { AppLanguage } from './types';

// ─── Classes, Races, Factions, Modes ─────────────────────────────────────────

const CLASS_NAME_MAP: Record<string, { es: string; en: string; ro: string }> = {
  luchador: { es: 'Luchador', en: 'Fighter', ro: 'Luptător' },
  defensor: { es: 'Defensor', en: 'Defender', ro: 'Apărător' },
  ranger: { es: 'Ranger', en: 'Ranger', ro: 'Ranger' },
  arquero: { es: 'Arquero', en: 'Archer', ro: 'Arcaș' },
  mago: { es: 'Mago', en: 'Mage', ro: 'Mag' },
  curandero: { es: 'Curandero', en: 'Priest', ro: 'Preot' },
  guerrero: { es: 'Guerrero', en: 'Warrior', ro: 'Războinic' },
  guardian: { es: 'Guardián', en: 'Guardian', ro: 'Gardian' },
  asesino: { es: 'Asesino', en: 'Assassin', ro: 'Asasin' },
  cazador: { es: 'Cazador', en: 'Hunter', ro: 'Vânător' },
  pagano: { es: 'Pagano', en: 'Pagan', ro: 'Păgân' },
  oraculo: { es: 'Oráculo', en: 'Oracle', ro: 'Oracol' },
};

function norm(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function translateClassName(className: string, lang: AppLanguage): string {
  if (lang === 'es') return className;
  const entry = CLASS_NAME_MAP[norm(className)];
  return entry ? entry[lang] : className;
}

const CLASS_DESC_MAP: Record<string, { en: string; ro: string }> = {
  luz_human_fighter: {
    en: 'Frontline Human melee warrior wielding a 2H greatsword for heavy physical damage.',
    ro: 'Războinic uman de primă linie cu sabie grea de două mâini și daune fizice mari.',
  },
  luz_human_defender: {
    en: 'Armored Human tank with one-handed sword, heavy shield, and taunts.',
    ro: 'Tanc uman blindat cu sabie de o mână, scut greu și provocări.',
  },
  luz_human_healer: {
    en: 'Sacred Human priest wielding light magic, heals, and party buffs.',
    ro: 'Preot uman sacru cu magie de lumină, vindecări și binecuvântări.',
  },
  luz_elf_ranger: {
    en: 'Agile Elven scout dual-wielding daggers with stealth and high evasion.',
    ro: 'Cercetașă elfă agilă cu pumnale duble, camuflaj și eschivă ridicată.',
  },
  luz_elf_archer: {
    en: 'Long-range Elven sniper with longbow, piercing arrows, and critical hits.',
    ro: 'Arcașă elfă de distanță cu arc lung, săgeți penetrante și lovituri critice.',
  },
  luz_elf_mage: {
    en: 'Elven master of arcane elemental spells with high AoE bursts.',
    ro: 'Maestru elf al magiei elementale cu daune puternice de zonă.',
  },
  furia_death_warrior: {
    en: 'Brutal Deatheater frontline fighter wielding a heavy spear for high damage.',
    ro: 'Luptător brutal Deatheater de primă linie înarmat cu suliță de război.',
  },
  furia_death_guardian: {
    en: 'Ironclad Deatheater tank guarding allies with heavy mace and shield.',
    ro: 'Gardian de fier Deatheater care apără aliații cu buzdugan și scut greu.',
  },
  furia_death_hunter: {
    en: 'Deadly Deatheater marksman firing piercing compound bow arrows from afar.',
    ro: 'Vânător mortal Deatheater cu arc compus și lovituri critice de la distanță.',
  },
  furia_vail_assassin: {
    en: 'Silent Vail shadow striker with dual daggers, stealth, and lethal crits.',
    ro: 'Asasină Vail rapidă cu pumnale duble din umbră și lovituri critice letale.',
  },
  furia_vail_pagan: {
    en: 'Dark Vail sorcerer unleashing abyssal fire, lightning, and storm spells.',
    ro: 'Vrăjitor întunecat Vail al focului abisal, fulgerelor și furtunilor.',
  },
  furia_vail_oracle: {
    en: 'Mystic Vail priest with ceremonial robes restoring allies and casting lunar magic.',
    ro: 'Preot mistic Vail în robă ceremonială cu vindecare și magie lunară.',
  },
};

export function translateClassDescription(
  optionId: string,
  fallbackEs: string,
  lang: AppLanguage
): string {
  if (lang === 'es') return fallbackEs;
  return CLASS_DESC_MAP[optionId]?.[lang] ?? fallbackEs;
}

const RACE_MAP: Record<string, { en: string; ro: string }> = {
  humano: { en: 'Human', ro: 'Om' },
  humana: { en: 'Human', ro: 'Om' },
  elfo: { en: 'Elf', ro: 'Elf' },
  elfa: { en: 'Elf', ro: 'Elf' },
  deatheater: { en: 'Deatheater', ro: 'Deatheater' },
  vail: { en: 'Vail', ro: 'Vail' },
};

export function translateRaceLabel(raceLabel: string, lang: AppLanguage): string {
  if (lang === 'es') return raceLabel;
  return RACE_MAP[norm(raceLabel)]?.[lang] ?? raceLabel;
}

export function translateFactionLabel(factionOrText: string, lang: AppLanguage): string {
  const k = norm(factionOrText);
  if (lang === 'es') {
    if (k === 'luz') return 'Alianza de la Luz';
    if (k === 'furia') return 'Unión de la Furia';
    return factionOrText;
  }
  if (k === 'luz' || k.includes('alianza de la luz')) {
    return lang === 'en' ? 'Alliance of Light' : 'Alianța Luminii';
  }
  if (k === 'furia' || k.includes('union de la furia')) {
    return lang === 'en' ? 'Union of Fury' : 'Uniunea Furiei';
  }
  return factionOrText;
}

const MODE_MAP: Record<string, { en: string; ro: string }> = {
  facil: { en: 'Easy', ro: 'Ușor' },
  normal: { en: 'Normal', ro: 'Normal' },
  dificil: { en: 'Hard', ro: 'Greu' },
  definitivo: { en: 'Ultimate', ro: 'Ultim' },
  'easy': { en: 'Easy', ro: 'Ușor' },
  'hard': { en: 'Hard', ro: 'Greu' },
  'ultimate': { en: 'Ultimate', ro: 'Ultim' },
};

export function translateModeLabel(mode: string, lang: AppLanguage): string {
  if (lang === 'es') return mode;
  return MODE_MAP[norm(mode)]?.[lang] ?? mode;
}

export function translateGuildRank(rank: string, lang: AppLanguage): string {
  if (lang === 'es') return rank;
  const k = norm(rank);
  if (k.includes('maestro')) return lang === 'en' ? 'Guild Master' : 'Maestru de Breaslă';
  if (k.includes('oficial')) return lang === 'en' ? 'Officer' : 'Ofițer';
  return rank;
}

// ─── Skills ──────────────────────────────────────────────────────────────────

interface SkillLoc {
  name: string;
  description: string;
}

const SKILL_LOC: Record<Exclude<AppLanguage, 'es'>, Record<string, SkillLoc>> = {
  en: {
    portal_ciudad: {
      name: 'Town Recall',
      description: 'Teleports you safely back to your faction capital/starting village.',
    },
    melee_slash: {
      name: 'Furious Slash',
      description: 'Basic physical strike with sword, axe, or greatsword.',
    },
    picadura_carga: {
      name: 'Charge Sting',
      description: 'Lunges toward the target for heavy physical damage.',
    },
    impacto_ascendente: {
      name: 'Rising Crash',
      description: 'Upward cleave that cuts through enemy armor.',
    },
    concentracion: {
      name: 'Concentration',
      description: 'Boosts attack power and combat focus.',
    },
    sacudida_terrestre: {
      name: 'Earthquake',
      description: 'Slams the ground to deal shockwave damage.',
    },
    centrifugador: {
      name: 'Whirlwind',
      description: 'Spins your weapon in a wide arc slashing nearby enemies.',
    },
    golpe_mortifero: {
      name: 'Deadly Strike',
      description: 'Crushing finisher targeting enemy vital points.',
    },
    berserker: {
      name: 'Berserk',
      description: 'Unleashes wild fury, greatly increasing physical attack.',
    },
    tajo_desgarrador: {
      name: 'Tearing Slash',
      description: 'Double rending strike leaving deep wounds.',
    },
    entrenamiento_musculatura: {
      name: 'Muscle Training',
      description: 'Passively increases physical attack and stamina.',
    },
    lanza_fortalecida: {
      name: 'Spear Mastery',
      description: 'Passively boosts damage when wielding polearms.',
    },
    dos_manos_fortalecida: {
      name: 'Two-Handed Mastery',
      description: 'Passively boosts heavy two-handed weapon power.',
    },
    relajacuerpos: {
      name: 'Body Relaxation',
      description: 'Passively accelerates stamina and HP recovery.',
    },
    shield_strike: {
      name: 'Shield Bash',
      description: 'Strikes the enemy with your heavy shield.',
    },
    carga_proteccion: {
      name: 'Guardian Charge',
      description: 'Rushes forward to intercept and strike foes.',
    },
    piel_dura: {
      name: 'Tough Skin',
      description: 'Hardens armor and boosts physical defense.',
    },
    burla: {
      name: 'Taunt',
      description: 'Draws enemy attention and reduces their morale.',
    },
    aplastar_pesadamente: {
      name: 'Heavy Slam',
      description: 'Overhead crushing blow with shield & blunt.',
    },
    golpe_incitante: {
      name: 'Provoking Blow',
      description: 'Staggering strike that keeps foes locked on you.',
    },
    golpe_tinieblas: {
      name: 'Darkness Strike',
      description: 'Shadow-infused slam shaking nearby enemies.',
    },
    guardia_seguro: {
      name: 'Iron Guard',
      description: 'Raises defensive stance significantly boosting DEF.',
    },
    drenaje_salud: {
      name: 'Vitality Drain',
      description: 'Restores health while fortifying defense.',
    },
    maestria_escudo: {
      name: 'Shield Mastery',
      description: 'Passively boosts block rate and shield defense.',
    },
    entrenamiento_corporal: {
      name: 'Body Training',
      description: 'Passively increases maximum HP and physical resistance.',
    },
    arma_pesada_fortalecida: {
      name: 'Blunt Mastery',
      description: 'Passively increases damage with maces and heavy arms.',
    },
    estocada_rapida: {
      name: 'Quick Thrust',
      description: 'Rapid twin-blade strike at close quarters.',
    },
    golpe_fatal: {
      name: 'Fatal Hit',
      description: 'Precise strike aiming for high critical damage.',
    },
    agilidad: {
      name: 'Agility',
      description: 'Sharpens reflexes and attack speed.',
    },
    patada_detencion: {
      name: 'Stun Kick',
      description: 'Low sweep kick interrupting enemy actions.',
    },
    choque_aturdido: {
      name: 'Daze Crash',
      description: 'Sudden twin-dagger clash disorienting the target.',
    },
    colapso_venenoso: {
      name: 'Venom Collapse',
      description: 'Coats blades in toxin dealing sustained damage.',
    },
    sigilo: {
      name: 'Stealth',
      description: 'Fades into shadow and raises ambush power.',
    },
    degollador: {
      name: 'Throat Cutter',
      description: 'Lethal backstab dealing massive burst damage.',
    },
    ataque_grotesco: {
      name: 'Phantom Strike',
      description: 'Frenzied flurry of rapid shadow slashes.',
    },
    daga_fortalecida: {
      name: 'Dagger Mastery',
      description: 'Passively increases dagger and claw damage.',
    },
    esquivo: {
      name: 'Evasion',
      description: 'Passively improves dodge chance against physical hits.',
    },
    arma_forajido_fortalecida: {
      name: 'Rogue Weapon Mastery',
      description: 'Passively increases critical power with assassin weapons.',
    },
    disparo_arco: {
      name: 'Bow Shot',
      description: 'Standard long-range arrow shot.',
    },
    disparo_perforador: {
      name: 'Piercing Shot',
      description: 'Armor-piercing arrow fired with high velocity.',
    },
    disparo_lento: {
      name: 'Slowing Shot',
      description: 'Barbed arrow that hinders target movement.',
    },
    largo_alcance: {
      name: 'Long Range',
      description: 'Sharpens focus to boost bow attack power.',
    },
    disparo_veloz: {
      name: 'Rapid Shot',
      description: 'Fires two swift arrows in rapid succession.',
    },
    ojo_toro: {
      name: "Bull's Eye",
      description: 'Pinpoint aimed shot for lethal critical damage.',
    },
    disparo_amplio: {
      name: 'Spread Shot',
      description: 'Releases a fan of arrows striking the target zone.',
    },
    ataque_absoluto: {
      name: 'Absolute Strike',
      description: 'Focused high-impact arrow breaking defenses.',
    },
    bombardeo_flechas: {
      name: 'Arrow Rain',
      description: 'Calls down a barrage of arrows from above.',
    },
    maestria_arcos: {
      name: 'Bow Mastery',
      description: 'Passively increases bow and crossbow attack.',
    },
    maestria_proyectiles: {
      name: 'Projectile Mastery',
      description: 'Passively improves ranged precision and speed.',
    },
    arco_fortalecido: {
      name: 'Reinforced Bow',
      description: 'Passively boosts arrow critical damage.',
    },
    luz_castigadora: {
      name: 'Punishing Light',
      description: 'Fires a bolt of holy/abyssal energy at the target.',
    },
    curacion: {
      name: 'Healing',
      description: 'Restores HP to yourself or a selected ally.',
    },
    auto_curacion: {
      name: 'Self Heal',
      description: 'Quickly mends your own wounds in battle.',
    },
    flecha_hielo: {
      name: 'Ice Bolt',
      description: 'Launches a freezing spear of magic.',
    },
    protector_magico: {
      name: 'Magic Barrier',
      description: 'Surrounds you with an arcane shield increasing DEF.',
    },
    plegaria_curacion: {
      name: 'Healing Prayer',
      description: 'Sacred chant restoring a large amount of HP.',
    },
    impacto_elemental: {
      name: 'Elemental Impact',
      description: 'Channels raw spiritual energy at enemies.',
    },
    curacion_grupo: {
      name: 'Party Heal',
      description: 'Radiant blessing restoring health in combat.',
    },
    entrenamiento_mana: {
      name: 'Mana Training',
      description: 'Passively increases maximum MP and regeneration.',
    },
    potenciacion_baculo: {
      name: 'Staff Mastery',
      description: 'Passively boosts healing and magic power with staves.',
    },
    orbe_abismo: {
      name: 'Abyssal Orb',
      description: 'Launches a condensed sphere of dark magic.',
    },
    bola_fuego: {
      name: 'Fireball',
      description: 'Hurls a blazing sphere that explodes on impact.',
    },
    raices_magicas: {
      name: 'Magic Roots',
      description: 'Summons arcane thorns under the enemy.',
    },
    rayo_sonico: {
      name: 'Lightning Bolt',
      description: 'Strikes the target instantly with high-voltage lightning.',
    },
    espina_fuego: {
      name: 'Fire Thorn',
      description: 'Erupts searing flames beneath the foe.',
    },
    impacto_meteoro: {
      name: 'Meteor Strike',
      description: 'Calls down a blazing meteor for heavy AoE damage.',
    },
    fuego_infernal: {
      name: 'Hellfire',
      description: 'Engulfs enemies in devastating infernal flames.',
    },
    protector_corporal: {
      name: 'Body Barrier',
      description: 'Strengthens physical and magical resilience.',
    },
    basic_magic: {
      name: 'Magic Arrow',
      description: 'Fires an arcane energy bolt at the selected foe.',
    },
    tormenta: {
      name: 'Lightning Storm',
      description: 'Unleashes an electric tempest on enemies.',
    },
    ampliar_bolsa: {
      name: 'Upgrade Bag',
      description: 'Passive: unlocks extra inventory bags (Lv.1 → B3, Lv.2 → B4, Lv.3 → B5).',
    },
  },
  ro: {
    portal_ciudad: {
      name: 'Întoarcere în Oraș',
      description: 'Te teleportează în siguranță în capitala sau satul de start al facțiunii.',
    },
    melee_slash: {
      name: 'Lovitură Furioasă',
      description: 'Atac fizic de bază cu sabie, topor sau sabie de două mâini.',
    },
    picadura_carga: {
      name: 'Șarjă Pătrunzătoare',
      description: 'Te avânți spre țintă provocând daune fizice mari.',
    },
    impacto_ascendente: {
      name: 'Tăietură Ascendentă',
      description: 'Lovitură puternică ce sparge armura inamicului.',
    },
    concentracion: {
      name: 'Concentrare',
      description: 'Crește puterea de atac și precizia în luptă.',
    },
    sacudida_terrestre: {
      name: 'Cutremur',
      description: 'Lovește pământul cu o undă de șoc devastatoare.',
    },
    centrifugador: {
      name: 'Vârtej de Oțel',
      description: 'Rotește arma tăind inamicii din apropiere.',
    },
    golpe_mortifero: {
      name: 'Lovitură Mortală',
      description: 'Atac final zdrobitor asupra punctelor vitale.',
    },
    berserker: {
      name: 'Furia Berserk',
      description: 'Dezlănțuie furia sălbatică, crescând masiv atacul fizic.',
    },
    tajo_desgarrador: {
      name: 'Tăietură Sfâșietoare',
      description: 'Dublă lovitură ce provoacă răni adânci.',
    },
    entrenamiento_musculatura: {
      name: 'Antrenament Muscular',
      description: 'Crește pasiv atacul fizic și rezistența.',
    },
    lanza_fortalecida: {
      name: 'Măiestrie Suliță',
      description: 'Crește pasiv daunele armelor cu coadă lungă.',
    },
    dos_manos_fortalecida: {
      name: 'Măiestrie Două Mâini',
      description: 'Crește pasiv puterea armelor grele de două mâini.',
    },
    relajacuerpos: {
      name: 'Recuperare Fizică',
      description: 'Accelerează pasiv regenerarea de SP și HP.',
    },
    shield_strike: {
      name: 'Lovitură cu Scutul',
      description: 'Izbește inamicul cu scutul greu.',
    },
    carga_proteccion: {
      name: 'Șarja Gardianului',
      description: 'Atac rapid de interceptare pentru a bloca inamicii.',
    },
    piel_dura: {
      name: 'Piele de Fier',
      description: 'Întărește armura și crește apărarea fizică.',
    },
    burla: {
      name: 'Provocare',
      description: 'Atrage atenția inamicilor și le scade moralul.',
    },
    aplastar_pesadamente: {
      name: 'Zdrobire Grea',
      description: 'Lovitură grea de sus cu buzduganul și scutul.',
    },
    golpe_incitante: {
      name: 'Lovitură Provocatoare',
      description: 'Lovitură care destabilizează inamicul.',
    },
    golpe_tinieblas: {
      name: 'Lovitura Întunericului',
      description: 'Impact încărcat cu umbră ce zguduie inamicii.',
    },
    guardia_seguro: {
      name: 'Gardă de Fier',
      description: 'Postură defensivă ce crește semnificativ apărarea.',
    },
    drenaje_salud: {
      name: 'Drenaj de Viață',
      description: 'Recuperează viață și întărește apărarea.',
    },
    maestria_escudo: {
      name: 'Măiestrie Scut',
      description: 'Crește pasiv rata de blocare și apărarea scutului.',
    },
    entrenamiento_corporal: {
      name: 'Antrenament Corporal',
      description: 'Crește pasiv viața maximă și rezistența.',
    },
    arma_pesada_fortalecida: {
      name: 'Măiestrie Arme Grele',
      description: 'Crește pasiv daunele buzduganelor și topoarelor grele.',
    },
    estocada_rapida: {
      name: 'Împungere Rapidă',
      description: 'Atac fulgerător cu pumnale duble.',
    },
    golpe_fatal: {
      name: 'Lovitură Fatală',
      description: 'Lovitură precisă cu șansă mare de critic.',
    },
    agilidad: {
      name: 'Agilitate',
      description: 'Ascute reflexele și crește viteza de atac.',
    },
    patada_detencion: {
      name: 'Lovitură de Oprire',
      description: 'Șut rapid ce întrerupe acțiunea inamicului.',
    },
    choque_aturdido: {
      name: 'Șoc Amețitor',
      description: 'Impact rapid care dezorientează ținta.',
    },
    colapso_venenoso: {
      name: 'Colaps Veninos',
      description: 'Lame otrăvite care provoacă daune intense.',
    },
    sigilo: {
      name: 'Camuflaj',
      description: 'Dispare în umbre și crește puterea ambuscadei.',
    },
    degollador: {
      name: 'Tăietorul din Umbră',
      description: 'Atac letal pe la spate cu daune masive.',
    },
    ataque_grotesco: {
      name: 'Furtună de Lame',
      description: 'Rafală rapidă de lovituri din umbră.',
    },
    daga_fortalecida: {
      name: 'Măiestrie Pumnal',
      description: 'Crește pasiv daunele cu pumnale și gheare.',
    },
    esquivo: {
      name: 'Eschivă',
      description: 'Crește pasiv șansa de a evita loviturile fizice.',
    },
    arma_forajido_fortalecida: {
      name: 'Măiestrie Asasin',
      description: 'Crește pasiv daunele critice ale asasinului.',
    },
    disparo_arco: {
      name: 'Tragere cu Arcul',
      description: 'Săgeată standard de la distanță.',
    },
    disparo_perforador: {
      name: 'Săgeată Perforantă',
      description: 'Săgeată de mare viteză ce străpunge armura.',
    },
    disparo_lento: {
      name: 'Săgeată de Încetinire',
      description: 'Săgeată ghimpată ce încetinește mișcarea țintei.',
    },
    largo_alcance: {
      name: 'Rază Lungă',
      description: 'Crește concentrarea și atacul cu arcul.',
    },
    disparo_veloz: {
      name: 'Tir Rapid',
      description: 'Lansează două săgeți rapide una după alta.',
    },
    ojo_toro: {
      name: 'Ochi de Vultur',
      description: 'Lovitură precisă cu daune critice letale.',
    },
    disparo_amplio: {
      name: 'Tir Evantai',
      description: 'Aruncă un evantai de săgeți în zona țintei.',
    },
    ataque_absoluto: {
      name: 'Lovitură Absolută',
      description: 'Săgeată încărcată ce zdrobește apărarea.',
    },
    bombardeo_flechas: {
      name: 'Ploaie de Săgeți',
      description: 'Cheamă o ploaie de săgeți din cer.',
    },
    maestria_arcos: {
      name: 'Măiestrie Arc',
      description: 'Crește pasiv atacul cu arcuri și arbalete.',
    },
    maestria_proyectiles: {
      name: 'Măiestrie Proiectile',
      description: 'Îmbunătățește pasiv precizia la distanță.',
    },
    arco_fortalecido: {
      name: 'Arc Întărit',
      description: 'Crește pasiv daunele critice ale săgeților.',
    },
    luz_castigadora: {
      name: 'Lumină Pedepsitoare',
      description: 'Lansează un proiectil de energie sacră.',
    },
    curacion: {
      name: 'Vindecare',
      description: 'Restabilește HP pentru tine sau un aliat selectat.',
    },
    auto_curacion: {
      name: 'Autovindecare',
      description: 'Îți vindecă rapid propriile răni în luptă.',
    },
    flecha_hielo: {
      name: 'Săgeată de Gheață',
      description: 'Aruncă o suliță magică înghețată.',
    },
    protector_magico: {
      name: 'Scut Magic',
      description: 'Te înconjoară cu o barieră crescând apărarea.',
    },
    plegaria_curacion: {
      name: 'Rugăciune de Vindecare',
      description: 'Incantație sacră ce reface mult HP.',
    },
    impacto_elemental: {
      name: 'Impact Elemental',
      description: 'Canalizează energie spirituală asupra inamicului.',
    },
    curacion_grupo: {
      name: 'Vindecare de Grup',
      description: 'Binecuvântare puternică în timpul luptei.',
    },
    entrenamiento_mana: {
      name: 'Antrenament Mană',
      description: 'Crește pasiv MP-ul maxim și regenerarea.',
    },
    potenciacion_baculo: {
      name: 'Măiestrie Toiag',
      description: 'Crește pasiv puterea magică și vindecarea.',
    },
    orbe_abismo: {
      name: 'Globul Abisului',
      description: 'Lansează o sferă densă de magie întunecată.',
    },
    bola_fuego: {
      name: 'Minge de Foc',
      description: 'Aruncă o sferă arzătoare ce explodează la impact.',
    },
    raices_magicas: {
      name: 'Rădăcini Magice',
      description: 'Invocă spini arcani sub picioarele inamicului.',
    },
    rayo_sonico: {
      name: 'Fulger Sonic',
      description: 'Lovește instantaneu ținta cu un fulger puternic.',
    },
    espina_fuego: {
      name: 'Spini de Foc',
      description: 'Erupție de flăcări mistuitoare sub inamic.',
    },
    impacto_meteoro: {
      name: 'Impact Meteoric',
      description: 'Cheamă un meteorit arzător cu daune masive.',
    },
    fuego_infernal: {
      name: 'Foc Infernal',
      description: 'Învăluie inamicii în flăcări infernale devastatoare.',
    },
    protector_corporal: {
      name: 'Barieră Corporală',
      description: 'Întărește rezistența fizică și magică.',
    },
    basic_magic: {
      name: 'Săgeată Magică',
      description: 'Lansează un proiectil de energie arcană spre inamic.',
    },
    tormenta: {
      name: 'Furtună de Fulgere',
      description: 'Dezlănțuie o furtună electrică asupra inamicilor.',
    },
    ampliar_bolsa: {
      name: 'Extindere Sac',
      description: 'Pasivă: deblochează saci suplimentari în inventar (Nv.1 → B3, Nv.2 → B4, Nv.3 → B5).',
    },
  },
};

export function translateSkill(skill: SkillDef, lang: AppLanguage): SkillDef {
  if (lang === 'es') return skill;
  const loc = SKILL_LOC[lang][skill.id];
  if (!loc) return skill;
  return {
    ...skill,
    name: loc.name,
    description: loc.description,
  };
}

// ─── Quests ──────────────────────────────────────────────────────────────────

interface QuestLoc {
  title: string;
  zone: string;
  giver: string;
  description: string;
  rewardText: string;
  visitLabel?: string;
}

const QUEST_LOC: Record<Exclude<AppLanguage, 'es'>, Record<string, QuestLoc>> = {
  en: {
    q1: {
      title: 'Threat in Gliter Forest',
      zone: 'Apulune Outskirts (Map 1)',
      giver: 'Commander Ashilry',
      description:
        'Defeat 4 Thief Monkeys or Foxes near the west exit of Apulune and report back to Commander Ashilry.',
      rewardText: '14,000 EXP · 4,500 Gold · Guard Helm Lv.20',
    },
    q2: {
      title: 'Beasts on the Trail',
      zone: 'Forest Trails (Map 1)',
      giver: 'Master Keira',
      description:
        'Hunt 4 Boars, Craggy Antelopes, or Bluntfang Wolves to secure the travelers’ road.',
      rewardText: '24,000 EXP · 8,000 Gold · Potions x15',
    },
    q3: {
      title: 'The Waters of Etain',
      zone: 'Gliter Forest River',
      giver: 'Sage Eldon',
      description:
        'Walk down to the river south of Apulune (-216, 396) and step into its crystal-clear waters.',
      rewardText: '16,000 EXP · 5,500 Gold',
      visitLabel: 'River of Etain',
    },
    q4: {
      title: 'The Sacred Cascade',
      zone: 'Eastern Waterfall (Map 1)',
      giver: 'Bard Bragi',
      description:
        'Travel to the Eastern Waterfall (108, 774) following the forest paths or using the Portal.',
      rewardText: '28,000 EXP · 10,000 Gold',
      visitLabel: 'Eastern Waterfall',
    },
    q5: {
      title: 'Orc & Sealakel Patrol',
      zone: 'Castle Road / South',
      giver: 'Captain Cail',
      description:
        'Defeat 4 fierce enemies (Bears, Grimaxe Orcs, Sealakel Warriors, or Zombies) in the southern and eastern zones.',
      rewardText: '45,000 EXP · 15,000 Gold',
    },
  },
  ro: {
    q1: {
      title: 'Amenințarea din Pădurea Rafală',
      zone: 'Împrejurimile Apulune (Harta 1)',
      giver: 'Comandant Ashilry',
      description:
        'Învinge 4 Maimuțe Hoțomane sau Vulpi lângă ieșirea de vest din Apulune și întoarce-te la Comandant Ashilry.',
      rewardText: '14.000 EXP · 4.500 Aur · Coif de Gardă Niv.20',
    },
    q2: {
      title: 'Fiarele de pe Cărare',
      zone: 'Potecile Pădurii (Harta 1)',
      giver: 'Maestra Keira',
      description:
        'Vânează 4 Mistreți, Antilope sau Lupi Colț-Tocit pentru a elibera drumul călătorilor.',
      rewardText: '24.000 EXP · 8.000 Aur · Poțiuni x15',
    },
    q3: {
      title: 'Apele lui Etain',
      zone: 'Râul din Pădurea Rafală',
      giver: 'Înțeleptul Eldon',
      description:
        'Apropie-te de râul la sud de Apulune (-216, 396) și intră în apele sale cristaline.',
      rewardText: '16.000 EXP · 5.500 Aur',
      visitLabel: 'Râul lui Etain',
    },
    q4: {
      title: 'Cascada Sacră',
      zone: 'Cascada Estică (Harta 1)',
      giver: 'Bardul Bragi',
      description:
        'Călătorește până la Cascada Estică (108, 774) pe potecile pădurii sau folosind Portalul.',
      rewardText: '28.000 EXP · 10.000 Aur',
      visitLabel: 'Cascada Estică',
    },
    q5: {
      title: 'Patrula Orcilor și Sealakel',
      zone: 'Drumul Castelului / Sud',
      giver: 'Căpitanul Cail',
      description:
        'Învinge 4 inamici puternici (Urși, Orci Grimaxe, Sealakel sau Zombi) în zonele de sud și est.',
      rewardText: '45.000 EXP · 15.000 Aur',
    },
  },
};

export function translateQuest(quest: QuestEntry, lang: AppLanguage): QuestEntry {
  if (lang === 'es') return quest;
  const loc = QUEST_LOC[lang][quest.id];
  if (!loc) return quest;
  return {
    ...quest,
    title: loc.title,
    zone: loc.zone,
    giver: loc.giver,
    description: loc.description,
    rewardText: loc.rewardText,
    visitCoord:
      quest.visitCoord && loc.visitLabel
        ? { ...quest.visitCoord, label: loc.visitLabel }
        : quest.visitCoord,
  };
}

// ─── Maps & Regions & Portals ────────────────────────────────────────────────

const MAP_NAME_LOC: Record<Exclude<AppLanguage, 'es'>, Record<string, string>> = {
  en: {
    'Erina (Bosque Ráfaga)': 'Erina (Gliter Forest)',
    'Reikeuseu (Keolloseu)': 'Reikeuseu (Keolloseu)',
    'Frontera de Proelium': 'Proelium Frontier',
    'Casa de Kalamus 2F': "Kalamus's House 2F",
    'Arena de Batalla (R1)': 'Battle Arena (R1)',
    'Prisión Subterránea': 'Underground Prison',
    'Mercado Negro (Trade)': 'Black Market (Trade)',
    'Desierto Profundo I': 'Deep Desert I',
    'Desierto Profundo II': 'Deep Desert II',
    'Stable Erde (Selva)': 'Stable Erde (Jungle)',
    'Isla del Olvido': 'Oblivion Island',
    'Arena Gremial (Luz)': 'Guild Arena (Light)',
    'Arena Gremial (Furia)': 'Guild Arena (Fury)',
    'Antesala de Gremio': 'Guild Lobby',
    'Cámara de Kimuraku': "Kimuraku's Chamber",
    'Estadio Mundial 2010': 'World Stadium 2010',
    'Santuario de Jqwust': 'Sanctuary of Jqwust',
    'Ruinas de Cornwell 2F': "Cornwell's Ruin 2F",
    'Caverna de Argon 2F': 'Argon Caverns 2F',
    'Mansión Secreta': 'Secret Mansion',
    'Salón de Bodas (Luz)': 'Wedding Hall (Light)',
    'Salón de Bodas (Furia)': 'Wedding Hall (Fury)',
  },
  ro: {
    'Erina (Bosque Ráfaga)': 'Erina (Pădurea Rafală)',
    'Reikeuseu (Keolloseu)': 'Reikeuseu (Keolloseu)',
    'Frontera de Proelium': 'Frontiera Proelium',
    'Casa de Kalamus 2F': 'Casa lui Kalamus 2F',
    'Arena de Batalla (R1)': 'Arena de Luptă (R1)',
    'Prisión Subterránea': 'Închisoarea Subterană',
    'Mercado Negro (Trade)': 'Piața Neagră (Schimb)',
    'Desierto Profundo I': 'Deșertul Adânc I',
    'Desierto Profundo II': 'Deșertul Adânc II',
    'Stable Erde (Selva)': 'Stable Erde (Junglă)',
    'Isla del Olvido': 'Insula Uitării',
    'Arena Gremial (Luz)': 'Arena Breslei (Lumină)',
    'Arena Gremial (Furia)': 'Arena Breslei (Furie)',
    'Antesala de Gremio': 'Sala Breslei',
    'Cámara de Kimuraku': 'Camera lui Kimuraku',
    'Estadio Mundial 2010': 'Stadionul Mondial 2010',
    'Santuario de Jqwust': 'Sanctuarul lui Jqwust',
    'Ruinas de Cornwell 2F': 'Ruinele Cornwell 2F',
    'Caverna de Argon 2F': 'Peștera Argon 2F',
    'Mansión Secreta': 'Conacul Secret',
    'Salón de Bodas (Luz)': 'Sala de Nuntă (Lumină)',
    'Salón de Bodas (Furia)': 'Sala de Nuntă (Furie)',
  },
};

export function translateMapName(name: string, lang: AppLanguage): string {
  if (lang === 'es') return name;
  return MAP_NAME_LOC[lang][name] ?? name;
}

const REGION_MAP: Record<Exclude<AppLanguage, 'es'>, Record<string, string>> = {
  en: {
    'Zona PvP Principal · Agua Profunda': 'Main PvP Zone · Deep Water',
    'Reino de la Luz · Inicio': 'Realm of Light · Starting Zone',
    'Unión de la Furia · Inicio': 'Union of Fury · Starting Zone',
    'Mazmorra D-Water': 'D-Water Dungeon',
    'Zona PvP · Niveles 1–15': 'PvP Zone · Levels 1–15',
    'Reino de la Luz · Tierras Medias': 'Realm of Light · Midlands',
    'Unión de la Furia · Tierras Medias': 'Union of Fury · Midlands',
    'Coliseo PvP Clásico': 'Classic PvP Colosseum',
    'Reino de la Luz · Frontera Sur': 'Realm of Light · South Border',
    'Unión de la Furia · Frontera Norte': 'Union of Fury · North Border',
    'Zona PvP · Niveles 20–30': 'PvP Zone · Levels 20–30',
    'Capital de la Alianza de la Luz': 'Capital of Alliance of Light',
    'Capital de la Unión de la Furia': 'Capital of Union of Fury',
    'Mazmorra de Duelo A4': 'A4 Duel Dungeon',
    'Mazmorra de Duelo B4': 'B4 Duel Dungeon',
    'Calabozo Real': 'Royal Dungeon',
    'Salón Comercial Subterráneo': 'Underground Trade Hall',
    'Reino de la Luz · Meseta': 'Realm of Light · Plateau',
    'Unión de la Furia · Cañón': 'Union of Fury · Canyon',
    'Desierto Neutral · Oeste': 'Neutral Desert · West',
    'Desierto Neutral · Extremo': 'Neutral Desert · Far Reach',
    'Tierra Antigua Neutral': 'Ancient Neutral Land',
    'Arena de Supervivencia': 'Survival Arena',
    'Isla de Entrenamiento Luz': 'Light Training Island',
    'Isla de Entrenamiento Furia': 'Fury Training Island',
    'Salón Gremial Subterráneo': 'Underground Guild Hall',
    'Mazmorra de Jefe · D-Water': 'Boss Dungeon · D-Water',
    'Coliseo de Eventos': 'Event Colosseum',
    'Santuario de Jefes': 'Boss Sanctuary',
    'Salón Ceremonial · Alianza de la Luz': 'Ceremonial Hall · Alliance of Light',
    'Salón Ceremonial · Unión de la Furia': 'Ceremonial Hall · Union of Fury',
    'Reino de la Luz · Ep.5': 'Realm of Light · Ep.5',
    'Unión de la Furia · Ep.5': 'Union of Fury · Ep.5',
    'Cráter Neutral PvP · Ep.5': 'Neutral PvP Crater · Ep.5',
    'Mazmorra · Kanos Illium': 'Dungeon · Kanos Illium',
    'Tierras Sagradas Luz · Ep.6': 'Sacred Light Lands · Ep.6',
    'Tierras Oscuras Furia · Ep.6': 'Dark Fury Lands · Ep.6',
    'Mazmorra Luz · Erina': 'Light Dungeon · Erina',
    'Mazmorra Furia · Reikeuseu': 'Fury Dungeon · Reikeuseu',
    'Residencia Especial': 'Special Residence',
  },
  ro: {
    'Zona PvP Principal · Agua Profunda': 'Zonă PvP Principală · Ape Adânci',
    'Reino de la Luz · Inicio': 'Tărâmul Luminii · Zonă de Start',
    'Unión de la Furia · Inicio': 'Uniunea Furiei · Zonă de Start',
    'Mazmorra D-Water': 'Temniță D-Water',
    'Zona PvP · Niveles 1–15': 'Zonă PvP · Niveluri 1–15',
    'Reino de la Luz · Tierras Medias': 'Tărâmul Luminii · Ținutul Mijlociu',
    'Unión de la Furia · Tierras Medias': 'Uniunea Furiei · Ținutul Mijlociu',
    'Coliseo PvP Clásico': 'Colosseum PvP Clasic',
    'Reino de la Luz · Frontera Sur': 'Tărâmul Luminii · Granița de Sud',
    'Unión de la Furia · Frontera Norte': 'Uniunea Furiei · Granița de Nord',
    'Zona PvP · Niveles 20–30': 'Zonă PvP · Niveluri 20–30',
    'Capital de la Alianza de la Luz': 'Capitala Alianței Luminii',
    'Capital de la Unión de la Furia': 'Capitala Uniunii Furiei',
    'Mazmorra de Duelo A4': 'Temniță de Duel A4',
    'Mazmorra de Duelo B4': 'Temniță de Duel B4',
    'Calabozo Real': 'Temnița Regală',
    'Salón Comercial Subterráneo': 'Hală Comercială Subterană',
    'Reino de la Luz · Meseta': 'Tărâmul Luminii · Platou',
    'Unión de la Furia · Cañón': 'Uniunea Furiei · Canion',
    'Desierto Neutral · Oeste': 'Deșert Neutru · Vest',
    'Desierto Neutral · Extremo': 'Deșert Neutru · Extrem',
    'Tierra Antigua Neutral': 'Tărâm Antic Neutru',
    'Arena de Supervivencia': 'Arenă de Supraviețuire',
    'Isla de Entrenamiento Luz': 'Insula de Antrenament Lumină',
    'Isla de Entrenamiento Furia': 'Insula de Antrenament Furie',
    'Salón Gremial Subterráneo': 'Sală Subterană de Breaslă',
    'Mazmorra de Jefe · D-Water': 'Temniță cu Boși · D-Water',
    'Coliseo de Eventos': 'Colosseum de Evenimente',
    'Santuario de Jefes': 'Sanctuarul Boșilor',
    'Reino de la Luz · Ep.5': 'Tărâmul Luminii · Ep.5',
    'Unión de la Furia · Ep.5': 'Uniunea Furiei · Ep.5',
    'Cráter Neutral PvP · Ep.5': 'Crater Neutru PvP · Ep.5',
    'Mazmorra · Kanos Illium': 'Temniță · Kanos Illium',
    'Tierras Sagradas Luz · Ep.6': 'Ținuturi Sacre Lumină · Ep.6',
    'Tierras Oscuras Furia · Ep.6': 'Ținuturi Întunecate Furie · Ep.6',
    'Mazmorra Luz · Erina': 'Temniță Lumină · Erina',
    'Mazmorra Furia · Reikeuseu': 'Temniță Furie · Reikeuseu',
    'Residencia Especial': 'Reședință Specială',
  },
};

export function translateMapRegion(region: string, lang: AppLanguage): string {
  if (lang === 'es') return region;
  return REGION_MAP[lang][region] ?? region;
}

export function translatePortal(portal: PortalDef, lang: AppLanguage): PortalDef {
  if (lang === 'es') return portal;
  const reg = translateMapRegion(portal.region, lang);
  let name = portal.name;
  let description = portal.description;

  const portalTo = /^Portal a (.+)$/.exec(name);
  const exitTo = /^Salida a (.+)$/.exec(name);
  const returnTo = /^Regreso a (.+)$/.exec(name);
  const passTo = /^Paso a (.+)$/.exec(name);
  const internalTo = /^Portal interno \((.+)\)$/.exec(name);

  if (portalTo) {
    const dest = translateMapName(portalTo[1], lang);
    name = lang === 'en' ? `Portal to ${dest}` : `Portal spre ${dest}`;
  } else if (exitTo) {
    const dest = translateMapName(exitTo[1], lang);
    name = lang === 'en' ? `Exit to ${dest}` : `Ieșire spre ${dest}`;
  } else if (returnTo) {
    const dest = translateMapName(returnTo[1], lang);
    name = lang === 'en' ? `Return to ${dest}` : `Întoarcere în ${dest}`;
  } else if (passTo) {
    const dest = translateMapName(passTo[1], lang);
    name = lang === 'en' ? `Gate to ${dest}` : `Poartă spre ${dest}`;
  } else if (internalTo) {
    const dest = translateMapName(internalTo[1], lang);
    name = lang === 'en' ? `Inner Portal (${dest})` : `Portal intern (${dest})`;
  }

  if (description.startsWith('Viaje directo hacia ')) {
    const rest = description.slice('Viaje directo hacia '.length).replace(/\.$/, '');
    description =
      lang === 'en'
        ? `Direct teleport to ${translateMapName(rest, lang)} (${reg}).`
        : `Teleportare directă spre ${translateMapName(rest, lang)} (${reg}).`;
  }

  return {
    ...portal,
    name,
    region: reg,
    description,
  };
}

// ─── NPCs ────────────────────────────────────────────────────────────────────

interface NpcLoc {
  name?: string;
  title: string;
  greeting: string;
}

const NPC_LOC: Record<Exclude<AppLanguage, 'es'>, Record<string, NpcLoc>> = {
  en: {
    npc_ashilry: {
      name: 'Commander Ashilry',
      title: '[Guard Captain]',
      greeting: 'Soldier, Gliter Forest is restless today. Thief Monkeys and foxes are raiding Apulune supplies.',
    },
    npc_armsm_shop: {
      name: 'Merchant Hoss',
      title: '[Weapons & Armor]',
      greeting: 'I carry freshly forged steel, arcane staves, bows, shields, and armor sets for your class.',
    },
    npc_keira: {
      name: 'Master Keira',
      title: '[Hunt Instructor]',
      greeting: 'If you want to prove your worth in battle, clear the roads of wild boars and bluntfang wolves.',
    },
    npc_eldon: {
      name: 'Sage Eldon',
      title: '[Chronicler of Etain]',
      greeting: 'The crystal waters of Gliter Forest lie just south. You may also use the Sanctuary Portal to explore.',
    },
    npc_bragi: {
      name: 'Bard Bragi',
      title: '[River Watcher]',
      greeting: 'From the riverbank you can hear the water spirits. Have you beheld the great Eastern Waterfall yet?',
    },
    npc_cail: {
      name: 'Captain Cail',
      title: '[South Gate Warden]',
      greeting: 'Beyond this gate lurk Grimaxe Orcs and Sealakel warriors. Prepare carefully before advancing.',
    },
    npc_apulune_smith: {
      name: 'Blacksmith Borin',
      title: '[Blacksmith · Lapis & Enchanting]',
      greeting: 'Bring your gear, Lapis, and Lapisia. I can repair, socket, extract gems, or enchant your weapons.',
    },
    npc_apulune_bank: {
      name: 'Keeper Taren',
      title: '[Warehouse · 120 Slots]',
      greeting: 'Your 120-slot personal vault is safe here. Deposit and withdraw items anytime.',
    },
    npc_apulune_gk: {
      name: 'Tellonia Druimos',
      title: '[GateKeeper · Black Market]',
      greeting: 'I can teleport you to the Black Market (Guild Auction House · Map 42) or the Underground Stadium (Map 40).',
    },
    npc_erina_goddess_gk: {
      name: 'Yoanna House',
      title: '[GateKeeper · Wedding Hall]',
      greeting: 'The Ceremonial Chapel awaits. I can transport you to the Wedding Hall (Map 59) in an instant.',
    },
    npc_beika_captain: {
      name: 'Captain Rodrick',
      title: 'Beika Village Guard',
      greeting: 'Keep your eyes open, recruit. Creatures from Gliter Forest are drawing near the village.',
    },
    npc_rina_merchant: {
      name: 'Merchant Hoss',
      title: 'Supply & Arms Merchant',
      greeting: 'I have potions, weapons, and basic gear to boost your adventure.',
    },
    npc_gatekeeper: {
      name: 'GateKeeper Iris',
      title: 'Teos Portal Keeper',
      greeting: 'Touch my arcane stone and travel anywhere across Teos in an instant.',
    },
    npc_blacksmith: {
      name: 'Blacksmith Vulcan',
      title: 'Forge & Lapis Master',
      greeting: 'I repair worn gear, socket Lapis stones, and enchant your weapons.',
    },
    npc_warehouse: {
      name: 'Keeper Helga',
      title: 'Safe Warehouse',
      greeting: 'Deposit your armor, Lapis, and Gold securely inside my 120-slot vault.',
    },
  },
  ro: {
    npc_ashilry: {
      name: 'Comandant Ashilry',
      title: '[Căpitanul Gărzii]',
      greeting: 'Soldat, Pădurea Rafală e neliniștită azi. Maimuțele și vulpile jefuiesc proviziile din Apulune.',
    },
    npc_armsm_shop: {
      name: 'Negustorul Hoss',
      title: '[Arme și Armuri]',
      greeting: 'Am oțel proaspăt făurit, toiege arcane, arcuri, scuturi și seturi de armură pentru clasa ta.',
    },
    npc_keira: {
      name: 'Maestra Keira',
      title: '[Instructoare de Vânătoare]',
      greeting: 'Dacă vrei să-ți dovedești valoarea în luptă, curăță drumurile de mistreți și lupi.',
    },
    npc_eldon: {
      name: 'Înțeleptul Eldon',
      title: '[Cronicarul lui Etain]',
      greeting: 'Apele cristaline ale Pădurii Rafală sunt chiar la sud. Poți folosi și Portalul Sanctuarului.',
    },
    npc_bragi: {
      name: 'Bardul Bragi',
      title: '[Străjerul Râului]',
      greeting: 'De pe mal se aud spiritele apei. Ai admirat deja marea Cascadă Estică?',
    },
    npc_cail: {
      name: 'Căpitanul Cail',
      title: '[Gardianul Porții de Sud]',
      greeting: 'Dincolo de această poartă pândesc Orcii Grimaxe și războinicii Sealakel. Pregătește-te bine!',
    },
    npc_apulune_smith: {
      name: 'Fierarul Borin',
      title: '[Fierar · Lapis & Încântare]',
      greeting: 'Adu-ți echipamentul, Lapisul și Lapisia. Pot repara, monta, extrage pietre sau încânta armele.',
    },
    npc_apulune_bank: {
      name: 'Păzitorul Taren',
      title: '[Depozit · 120 Locuri]',
      greeting: 'Seiful tău personal de 120 de locuri este în siguranță aici. Depune și retrage obiecte oricând.',
    },
    npc_apulune_gk: {
      name: 'Tellonia Druimos',
      title: '[GateKeeper · Piața Neagră]',
      greeting: 'Te pot teleporta la Piața Neagră (Harta 42) sau la Stadionul Subteran (Harta 40).',
    },
    npc_erina_goddess_gk: {
      name: 'Yoanna House',
      title: '[GateKeeper · Sala de Nuntă]',
      greeting: 'Capela Ceremonială te așteaptă. Te pot trimite instantaneu în Sala de Nuntă (Harta 59).',
    },
    npc_beika_captain: {
      name: 'Căpitanul Rodrick',
      title: 'Garda Satului Beika',
      greeting: 'Fii cu ochii în patru, recrutule. Creaturile din Pădurea Rafală se apropie de sat.',
    },
    npc_rina_merchant: {
      name: 'Negustorul Hoss',
      title: 'Negustor de Provizii și Arme',
      greeting: 'Am poțiuni, arme și echipament de bază pentru a-ți întări aventura.',
    },
    npc_gatekeeper: {
      name: 'GateKeeper Iris',
      title: 'Păzitoarea Portalurilor din Teos',
      greeting: 'Atinge piatra mea arcană și călătorește oriunde în Teos într-o clipă.',
    },
    npc_blacksmith: {
      name: 'Fierarul Vulcan',
      title: 'Maestru al Forjei și Lapisului',
      greeting: 'Repar armurile, montez pietre Lapis și îți încânt armele.',
    },
    npc_warehouse: {
      name: 'Păzitoarea Helga',
      title: 'Depozit Sigur',
      greeting: 'Păstrează-ți armele, Lapisul și Aurul în siguranță în seiful cu 120 de locuri.',
    },
  },
};

export function translateNpc(npc: NpcDef, lang: AppLanguage): NpcDef {
  if (lang === 'es') return npc;
  const specific = NPC_LOC[lang][npc.id];
  if (specific) {
    return {
      ...npc,
      name: specific.name ?? npc.name,
      title: specific.title,
      greeting: specific.greeting,
    };
  }

  let name = npc.name;
  let title = npc.title;
  let greeting = npc.greeting;

  if (name.startsWith('Guía #')) {
    name = name.replace('Guía #', lang === 'en' ? 'Guide #' : 'Ghid #');
  } else if (name === 'Banquero de la Luz') {
    name = lang === 'en' ? 'Banker of Light' : 'Bancherul Luminii';
  } else if (name === 'Banquero de la Furia') {
    name = lang === 'en' ? 'Banker of Fury' : 'Bancherul Furiei';
  }

  const titleMap: Record<string, { en: string; ro: string }> = {
    '[Mercader]': { en: '[Merchant]', ro: '[Negustor]' },
    '[Herrero]': { en: '[Blacksmith]', ro: '[Fierar]' },
    '[Almacén]': { en: '[Warehouse]', ro: '[Depozit]' },
    '[GateKeeper]': { en: '[GateKeeper]', ro: '[GateKeeper]' },
    '[Misiones]': { en: '[Quests]', ro: '[Misiuni]' },
    '[Gremio]': { en: '[Guild]', ro: '[Breaslă]' },
  };
  if (titleMap[title]) {
    title = titleMap[title][lang];
  } else if (title.startsWith('Guía')) {
    title = lang === 'en' ? 'Zone Guide' : 'Ghid de Zonă';
  }

  if (greeting.includes('¿En qué puedo ayudarte')) {
    greeting =
      lang === 'en'
        ? `Greetings! How can I assist you in ${name}'s services?`
        : `Salutări! Cu ce te pot ajuta astăzi?`;
  } else if (greeting.includes('Saludos, aventurero')) {
    greeting =
      lang === 'en'
        ? 'Greetings, adventurer. What brings you here?'
        : 'Salutări, aventurierule. Ce te aduce pe aici?';
  }

  return { ...npc, name, title, greeting };
}

export function translateProjectedNpcTag(
  id: string,
  name: string,
  title: string,
  lang: AppLanguage
): { name: string; title: string } {
  if (lang === 'es') return { name, title };
  const fake: NpcDef = {
    id,
    name,
    title,
    modelUrl: '',
    x: 0,
    z: 0,
    facing: 0,
    scale: 1,
    role: 'guide',
    greeting: '',
  };
  const tr = translateNpc(fake, lang);
  return { name: tr.name, title: tr.title };
}

export function translateProjectedPortalName(name: string, lang: AppLanguage): string {
  if (lang === 'es') return name;
  const tr = translatePortal(
    { id: '', name, region: '', levelRange: '', x: 0, z: 0, description: '' },
    lang
  );
  return tr.name;
}

// ─── Mobs ────────────────────────────────────────────────────────────────────

const MOB_MAP: Record<Exclude<AppLanguage, 'es'>, Record<string, string>> = {
  en: {
    'Pixie del Jardín': 'Garden Pixie',
    'Sílfide Sagrada': 'Sacred Sylph',
    'Ondina del Manantial': 'Spring Undine',
    'Espíritu del Bosque': 'Forest Spirit',
    'Serafín Guardián': 'Guardian Seraph',
    'Gólem Dorado de Etain': 'Golden Golem of Etain',
    'Hada de la Luz': 'Fairy of Light',
    'Custodia Sílfide': 'Sylph Warden',
    'Guardián de Savia': 'Sap Guardian',
    'Mensajero de Etain': 'Messenger of Etain',
    'Guardiana Celestial': 'Celestial Warden',
    'Pixie Carmesí': 'Crimson Pixie',
    'Ondina Abisal': 'Abyssal Undine',
    'Espíritu Sombrío': 'Shadow Spirit',
    'Centinela de la Furia': 'Fury Sentinel',
    'Guardiana de la Diosa': 'Warden of the Goddess',
    'Dragón Óseo de Jqwust': 'Bone Dragon of Jqwust',
    'Espectro de la Cripta': 'Crypt Specter',
    'Ánima del Santuario': 'Sanctuary Wraith',
    'Archiguardián Jqwust': 'Archguardian Jqwust',
    'Dama de la Mansión': 'Lady of the Mansion',
    'Espectro Noble': 'Noble Specter',
    'Sabueso Fantasmal': 'Phantom Hound',
    'Caballero Maldito': 'Cursed Knight',
    'Bestia del Bosque': 'Forest Beast',
    'Lobo Salvaje': 'Wild Wolf',
    'Guerrero Duende': 'Goblin Warrior',
    'Hada Guardiana': 'Guardian Fairy',
    'Gólem Elemental': 'Elemental Golem',
    'Zorro del Bosque': 'Forest Fox',
    'Zorro Salvaje': 'Wild Fox',
    'Lobo Gris': 'Gray Wolf',
    'Oso Pardo': 'Brown Bear',
    'Orco Explorador': 'Orc Scout',
    'Guardián de Piedra': 'Stone Guardian',
  },
  ro: {
    'Pixie del Jardín': 'Pixie de Grădină',
    'Sílfide Sagrada': 'Silfidă Sacră',
    'Ondina del Manantial': 'Undină de Izvor',
    'Espíritu del Bosque': 'Spiritul Pădurii',
    'Serafín Guardián': 'Serafim Gardian',
    'Gólem Dorado de Etain': 'Golem Auriu al lui Etain',
    'Hada de la Luz': 'Zâna Luminii',
    'Custodia Sílfide': 'Păzitoare Silfidă',
    'Guardián de Savia': 'Gardian al Sevei',
    'Mensajero de Etain': 'Mesagerul lui Etain',
    'Guardiana Celestial': 'Păzitoare Celestă',
    'Pixie Carmesí': 'Pixie Purpurie',
    'Ondina Abisal': 'Undină Abisală',
    'Espíritu Sombrío': 'Spirit Întunecat',
    'Centinela de la Furia': 'Santinela Furiei',
    'Guardiana de la Diosa': 'Păzitoarea Zeiței',
    'Dragón Óseo de Jqwust': 'Dragon Osos Jqwust',
    'Espectro de la Cripta': 'Spectru din Criptă',
    'Ánima del Santuario': 'Suflet din Sanctuar',
    'Archiguardián Jqwust': 'Arhigardian Jqwust',
    'Dama de la Mansión': 'Doamna Conacului',
    'Espectro Noble': 'Spectru Nobil',
    'Sabueso Fantasmal': 'Ogar Fantomatic',
    'Caballero Maldito': 'Cavaler Blestemat',
    'Bestia del Bosque': 'Fiară a Pădurii',
    'Lobo Salvaje': 'Lup Sălbatic',
    'Guerrero Duende': 'Războinic Goblin',
    'Hada Guardiana': 'Zână Gardian',
    'Gólem Elemental': 'Golem Elemental',
    'Zorro del Bosque': 'Vulpe de Pădure',
    'Zorro Salvaje': 'Vulpe Sălbatică',
    'Lobo Gris': 'Lup Cenușiu',
    'Oso Pardo': 'Urs Brun',
    'Orco Explorador': 'Orc Cercetaș',
    'Guardián de Piedra': 'Gardian de Piatră',
  },
};

export function translateMobName(name: string, lang: AppLanguage): string {
  if (lang === 'es') return name;
  return MOB_MAP[lang][name] ?? name;
}

// ─── Items, Mall Tabs, Starter Gear & Cosmetics ──────────────────────────────

const MALL_TAB_LOC: Record<Exclude<AppLanguage, 'es'>, Record<MallTab, string>> = {
  en: {
    Popular: 'Popular',
    Essentials: 'Essentials',
    Buffs: 'Buffs',
    Packages: 'Packages',
    Wings: 'Wings',
    Costumes: 'Costumes',
    Pets: 'Pets',
    Mounts: 'Mounts',
  },
  ro: {
    Popular: 'Popular',
    Essentials: 'Esențiale',
    Buffs: 'Buff-uri',
    Packages: 'Pachete',
    Wings: 'Aripi',
    Costumes: 'Costume',
    Pets: 'Pet-uri',
    Mounts: 'Mount-uri',
  },
};

export function translateMallTab(tab: MallTab, lang: AppLanguage): string {
  if (lang === 'es') return tab;
  return MALL_TAB_LOC[lang][tab] ?? tab;
}

const EXACT_ITEMS_LOC: Record<Exclude<AppLanguage, 'es'>, Record<string, string>> = {
  en: {
    'Poción de Salud Mayor': 'Greater Health Potion',
    'Poción de Maná Mayor': 'Greater Mana Potion',
    'Lapis de Fuerza Lv5': 'Strength Lapis Lv5',
    'Lapis de Ataque Lv5 (Regalo)': 'Attack Lapis Lv5 (Gift)',
    'Lapis de Sabiduría Lv5': 'Wisdom Lapis Lv5',
    'Lapis de Defensa Lv5': 'Defense Lapis Lv5',
    'Lapis Elemental Tierra Lv1': 'Earth Elemental Lapis Lv1',
    'Lapisia de Poder': 'Lapisia of Power',
    'Runa de Resurrección': 'Resurrection Rune',
    'Caja de Regalo del Servidor': 'Server Gift Box',
    'Piedra Invoca Unicornio Sagrado': 'Holy Unicorn Mount Stone',
    'Piedra Invoca Pantera Sombría': 'Shadow Panther Mount Stone',
    'Poción de Salud Rápida x25': 'Quick Health Potion x25',
    'Poción de Maná Rápida x25': 'Quick Mana Potion x25',
    'Poción de Vigor Dual x15': 'Dual Vigor Potion x15',
    'Piedra de Teletransporte': 'Teleport Stone',
    'Bendición de Etain (1h)': "Etain's Blessing (1h)",
    'Amuleto de EXP x2 (1h)': 'EXP Charm x2 (1h)',
    'Saco de Lapis Lv5': 'Lv5 Lapis Pouch',
    'Cofre del Aventurero': "Adventurer's Chest",
    'Pack de Lapisias (+10)': 'Lapisia Pack (+10)',
    'Alas de Fénix Dorado': 'Golden Phoenix Wings',
    'Alas Ángel Oscuro': 'Dark Angel Wings',
    'Alas Celestiales Blancas': 'White Celestial Wings',
    'Alas Demoníacas Carmesí': 'Crimson Demon Wings',
    'Traje Caballero Real': 'Royal Knight Costume',
    'Traje Ceremonial Élfico': 'Elven Ceremonial Costume',
    'Armadura de Sombra Oscura': 'Dark Shadow Armor',
    'Atuendo Dragón Carmesí': 'Crimson Dragon Attire',
    'Hada Guardiana Azul': 'Blue Guardian Fairy',
    'Fénix de Fuego': 'Fire Phoenix',
    'Dragón Carmesí': 'Crimson Dragon',
    'Caballo Blanco Real': 'Royal White Horse',
    'Tigre Blanco Místico': 'Mystic White Tiger',
    'Pantera Nocturna': 'Night Panther',
    'León Dorado de Batalla': 'Golden Battle Lion',
    'Poción de Salud x10': 'Health Potion x10',
    'Poción de Maná x10': 'Mana Potion x10',
    'Runa de Resurrección x3': 'Resurrection Rune x3',
    'Martillo de Reparación': 'Repair Hammer',
    'Lapis de Ataque Lv4': 'Attack Lapis Lv4',
    'Lapis de Sabiduría Lv4': 'Wisdom Lapis Lv4',
    'Lapis de Salud Lv4': 'HP Lapis Lv4',
    'Lapis de Defensa Lv4': 'Defense Lapis Lv4',
    'Lapisia de Mejora +1': 'Upgrade Lapisia +1',
    'Espada Bastarda del Rey': "King's Bastard Sword",
    'Hacha de Guerra Épica': 'Epic Battle Axe',
    'Arco Largo Élfo Real': 'Royal Elven Longbow',
    'Báculo Supremo de Etain': 'Supreme Staff of Etain',
    'Dagas Gemelas de Sombra': 'Twin Shadow Daggers',
    'Escudo de Hierro Antiguo': 'Ancient Iron Shield',
  },
  ro: {
    'Poción de Salud Mayor': 'Poțiune Mare de Viață',
    'Poción de Maná Mayor': 'Poțiune Mare de Mană',
    'Lapis de Fuerza Lv5': 'Lapis de Forță Niv.5',
    'Lapis de Ataque Lv5 (Regalo)': 'Lapis de Atac Niv.5 (Cadou)',
    'Lapis de Sabiduría Lv5': 'Lapis de Înțelepciune Niv.5',
    'Lapis de Defensa Lv5': 'Lapis de Apărare Niv.5',
    'Lapis Elemental Tierra Lv1': 'Lapis Elemental Pământ Niv.1',
    'Lapisia de Poder': 'Lapisia Puterii',
    'Runa de Resurrección': 'Rună de Reînviere',
    'Caja de Regalo del Servidor': 'Cutie Cadou de la Server',
    'Piedra Invoca Unicornio Sagrado': 'Piatră Mount Unicorn Sacru',
    'Piedra Invoca Pantera Sombría': 'Piatră Mount Pantera Umbrei',
    'Poción de Salud Rápida x25': 'Poțiune Rapidă de Viață x25',
    'Poción de Maná Rápida x25': 'Poțiune Rapidă de Mană x25',
    'Poción de Vigor Dual x15': 'Poțiune Dublă de Vigoare x15',
    'Piedra de Teletransporte': 'Piatră de Teleportare',
    'Bendición de Etain (1h)': 'Binecuvântarea lui Etain (1h)',
    'Amuleto de EXP x2 (1h)': 'Amuletă EXP x2 (1h)',
    'Saco de Lapis Lv5': 'Sac de Lapis Niv.5',
    'Cofre del Aventurero': 'Cufărul Aventurierului',
    'Pack de Lapisias (+10)': 'Pachet Lapisia (+10)',
    'Alas de Fénix Dorado': 'Aripi Phoenix Auriu',
    'Alas Ángel Oscuro': 'Aripi Înger Întunecat',
    'Alas Celestiales Blancas': 'Aripi Celeste Albe',
    'Alas Demoníacas Carmesí': 'Aripi Demonice Purpurii',
    'Traje Caballero Real': 'Costum Cavaler Regal',
    'Traje Ceremonial Élfico': 'Costum Ceremonial Elfic',
    'Armadura de Sombra Oscura': 'Armură Umbră Întunecată',
    'Atuendo Dragón Carmesí': 'Veșmânt Dragon Purpuriu',
    'Hada Guardiana Azul': 'Zână Gardian Albastră',
    'Fénix de Fuego': 'Phoenix de Foc',
    'Dragón Carmesí': 'Dragon Purpuriu',
    'Caballo Blanco Real': 'Cal Alb Regal',
    'Tigre Blanco Místico': 'Tigru Alb Mistic',
    'Pantera Nocturna': 'Panteră Nocturnă',
    'León Dorado de Batalla': 'Leu Auriu de Luptă',
    'Poción de Salud x10': 'Poțiune de Viață x10',
    'Poción de Maná x10': 'Poțiune de Mană x10',
    'Runa de Resurrección x3': 'Rună de Reînviere x3',
    'Martillo de Reparación': 'Ciocan de Reparație',
    'Lapis de Ataque Lv4': 'Lapis de Atac Niv.4',
    'Lapis de Sabiduría Lv4': 'Lapis de Înțelepciune Niv.4',
    'Lapis de Salud Lv4': 'Lapis de Viață Niv.4',
    'Lapis de Defensa Lv4': 'Lapis de Apărare Niv.4',
    'Lapisia de Mejora +1': 'Lapisia de Încântare +1',
    'Espada Bastarda del Rey': 'Sabia Bastardă a Regelui',
    'Hacha de Guerra Épica': 'Topor Epic de Război',
    'Arco Largo Élfo Real': 'Arc Lung Elfic Regal',
    'Báculo Supremo de Etain': 'Toiag Suprem al lui Etain',
    'Dagas Gemelas de Sombra': 'Pumnale Gemene ale Umbrei',
    'Escudo de Hierro Antiguo': 'Scut Antic de Fier',
  },
};

export function translateItemName(name: string, lang: AppLanguage): string {
  if (lang === 'es' || !name) return name;
  const exact = EXACT_ITEMS_LOC[lang][name];
  if (exact) return exact;

  // Dynamic patterns for generated starter gear & 342+ Shaiya cosmetics catalog
  if (name.startsWith('Alas ')) {
    const rest = name.slice(5);
    return lang === 'en' ? `${rest} Wings` : `Aripi ${rest}`;
  }
  if (name.startsWith('Ala ')) {
    const rest = name.slice(4);
    return lang === 'en' ? `${rest} Wing` : `Aripă ${rest}`;
  }
  if (name.startsWith('Traje ')) {
    const rest = name.slice(6);
    return lang === 'en' ? `${rest} Costume` : `Costum ${rest}`;
  }
  if (name.startsWith('Atuendo ')) {
    const rest = name.slice(8);
    return lang === 'en' ? `${rest} Attire` : `Veșmânt ${rest}`;
  }
  if (name.startsWith('Armadura de ')) {
    const rest = name.slice('Armadura de '.length);
    return lang === 'en' ? `${rest} Armor` : `Armură de ${rest}`;
  }
  if (name.startsWith('Montura ')) {
    const rest = name.slice(8);
    return lang === 'en' ? `Mount ${rest}` : `Mount ${rest}`;
  }
  if (name.startsWith('Piedra Invoca ')) {
    const rest = name.slice('Piedra Invoca '.length);
    return lang === 'en' ? `Summon Stone: ${rest}` : `Piatră Invocare: ${rest}`;
  }
  if (name.startsWith('Tabla de Snowboard ')) {
    const rest = name.slice('Tabla de Snowboard '.length);
    return lang === 'en' ? `Snowboard ${rest}` : `Snowboard ${rest}`;
  }
  if (name.startsWith('Pet: ')) {
    return name;
  }
  if (name.startsWith('Arma inicial ')) {
    const cls = translateClassName(name.slice('Arma inicial '.length), lang);
    return lang === 'en' ? `Starter ${cls} Weapon` : `Armă de Start (${cls})`;
  }
  if (name.startsWith('Escudo inicial ')) {
    const cls = translateClassName(name.slice('Escudo inicial '.length), lang);
    return lang === 'en' ? `Starter ${cls} Shield` : `Scut de Start (${cls})`;
  }
  if (name.startsWith('Armadura de inicio ')) {
    const cls = translateClassName(name.slice('Armadura de inicio '.length), lang);
    return lang === 'en' ? `Starter ${cls} Armor` : `Armură de Start (${cls})`;
  }

  return name;
}

export function translateItemDescription(desc: string, lang: AppLanguage): string {
  if (lang === 'es' || !desc) return desc;

  if (desc.startsWith('Arma equipada de ')) {
    const cls = translateClassName(desc.slice('Arma equipada de '.length).replace(/\.$/, ''), lang);
    return lang === 'en' ? `Equipped starter weapon for ${cls}.` : `Armă echipată pentru ${cls}.`;
  }
  if (desc.startsWith('Escudo equipado de ')) {
    const cls = translateClassName(desc.slice('Escudo equipado de '.length).replace(/\.$/, ''), lang);
    return lang === 'en' ? `Equipped starter shield for ${cls}.` : `Scut echipat pentru ${cls}.`;
  }
  if (desc.startsWith('Conjunto base de ')) {
    const cls = translateClassName(desc.slice('Conjunto base de '.length).replace(/\.$/, ''), lang);
    return lang === 'en' ? `Base armor set for ${cls}.` : `Set de armură de bază pentru ${cls}.`;
  }
  if (desc.includes('velocidad)')) {
    const pct = /(\+\d+%)/.exec(desc)?.[1] ?? '+65%';
    return lang === 'en'
      ? `3D Mount (${pct} movement speed).`
      : `Mount 3D (${pct} viteză de deplasare).`;
  }
  if (desc.includes('Alas 3D') || desc.includes('espíritu')) {
    return lang === 'en'
      ? 'Equipped 3D Wings attached to your character.'
      : 'Aripi 3D echipabile pe personajul tău.';
  }
  if (desc.includes('Traje') || desc.includes('Set visual')) {
    return lang === 'en'
      ? 'Full 3D visual costume replacing equipped armor appearance.'
      : 'Costum 3D complet ce modifică aspectul personajului.';
  }
  if (desc.includes('Mascota') || desc.includes('acompaña')) {
    return lang === 'en'
      ? '3D companion pet that follows your hero across Teos.'
      : 'Pet însoțitor 3D care te urmărește prin Teos.';
  }
  if (desc.includes('Restaura') && desc.includes('HP')) {
    return lang === 'en'
      ? 'Restores HP instantly during combat.'
      : 'Restabilește instantaneu HP-ul în luptă.';
  }
  if (desc.includes('Restaura') && desc.includes('MP')) {
    return lang === 'en'
      ? 'Restores MP & SP energy.'
      : 'Restabilește energia MP și SP.';
  }
  if (desc.includes('Lapisia')) {
    return lang === 'en'
      ? 'Used at the Blacksmith to enchant weapons & armor up to +20.'
      : 'Folosită la Fierar pentru a încânta arme și armuri până la +20.';
  }
  if (desc.includes('Lapis') || desc.includes('Incrusta')) {
    return lang === 'en'
      ? 'Socket this Lapis stone into gear at the Blacksmith for extra stats.'
      : 'Montează această piatră Lapis la Fierar pentru bonusuri de atribute.';
  }

  return desc;
}

export function translateSlotKind(kind: string, lang: AppLanguage): string {
  const map: Record<string, { es: string; en: string; ro: string }> = {
    weapon: { es: 'ARMA', en: 'WEAPON', ro: 'ARMĂ' },
    shield: { es: 'ESCUDO', en: 'SHIELD', ro: 'SCUT' },
    armor: { es: 'ARMADURA', en: 'ARMOR', ro: 'ARMURĂ' },
    helmet: { es: 'YELMO', en: 'HELMET', ro: 'COIF' },
    ring: { es: 'ANILLO', en: 'RING', ro: 'INEL' },
    necklace: { es: 'COLLAR', en: 'NECKLACE', ro: 'COLIER' },
    bracelet: { es: 'BRAZALETE', en: 'BRACELET', ro: 'BRĂȚARĂ' },
    cloak: { es: 'CAPA', en: 'CLOAK', ro: 'MANTIE' },
    wings: { es: 'ALAS', en: 'WINGS', ro: 'ARIPI' },
    costume: { es: 'TRAJE', en: 'COSTUME', ro: 'COSTUM' },
    pet: { es: 'MASCOTA', en: 'PET', ro: 'PET' },
    mount: { es: 'MONTURA', en: 'MOUNT', ro: 'MOUNT' },
    potion: { es: 'POCIÓN', en: 'POTION', ro: 'POȚIUNE' },
    potion_hp: { es: 'POCIÓN HP', en: 'HP POTION', ro: 'POȚIUNE HP' },
    potion_mp: { es: 'POCIÓN MP', en: 'MP POTION', ro: 'POȚIUNE MP' },
    potion_sp: { es: 'POCIÓN SP', en: 'SP POTION', ro: 'POȚIUNE SP' },
    consumable: { es: 'BREBAJE / CONSUM.', en: 'CONSUMABLE', ro: 'CONSUMABIL' },
    rune: { es: 'RUNA / PERGAMINO', en: 'RUNE / SCROLL', ro: 'RUNĂ / PERGAMENT' },
    hammer: { es: 'MARTILLO', en: 'HAMMER', ro: 'CIOCAN' },
    lapis: { es: 'LAPIS', en: 'LAPIS', ro: 'LAPIS' },
    lapisia: { es: 'LAPISIA', en: 'LAPISIA', ro: 'LAPISIA' },
    utility: { es: 'OBJETO', en: 'ITEM', ro: 'OBIECT' },
  };
  return map[kind]?.[lang] ?? kind.toUpperCase();
}
