import type { NpcDef, PortalDef } from './npcPortalData';

export type ShaiyaFaction = 'light' | 'fury' | 'neutral' | 'dungeon';
export type ShaiyaMapKind = 'field' | 'dungeon';
export type ShaiyaBgmZone = 'light' | 'fury' | 'city' | 'pvp' | 'desert' | 'dungeon' | 'wedding';

export interface ShaiyaMapConfig {
  id: number;
  name: string;
  region: string;
  faction: ShaiyaFaction;
  kind: ShaiyaMapKind;
  levelRange: string;
  mapSize: number;
  hHalf: number;
  fogColor: [number, number, number];
  bgm: ShaiyaBgmZone;
  spawnX: number;
  spawnZ: number;
  wpLight: [number, number] | null;
  wpDark: [number, number] | null;
  hasMinimapPng: boolean;
  portals: PortalDef[];
  npcs: NpcDef[];
}

export const SHAIYA_MAPS: ShaiyaMapConfig[] = [
  {
    "id": 0,
    "name": "D-Water Borderland",
    "region": "Zona PvP Principal · Agua Profunda",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "31 – 60 PvP",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      46,
      74
    ],
    "wpDark": [
      45,
      19
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_0_0_29",
        "name": "Portal a Adeurian",
        "region": "Unión de la Furia · Frontera Norte",
        "levelRange": "30 – 50",
        "x": 977.4,
        "z": -712.9,
        "destMapId": 29,
        "destX": 748.3,
        "destZ": 816.9,
        "description": "Viaje directo hacia Adeurian (Unión de la Furia · Frontera Norte)."
      },
      {
        "id": "p_0_1_28",
        "name": "Portal a Adellia",
        "region": "Reino de la Luz · Frontera Sur",
        "levelRange": "30 – 50",
        "x": -947.4,
        "z": 957.9,
        "destMapId": 28,
        "destX": 629.1,
        "destZ": -834.2,
        "description": "Viaje directo hacia Adellia (Reino de la Luz · Frontera Sur)."
      },
      {
        "id": "p_0_2_4",
        "name": "Portal a Casa de Kalamus 2F",
        "region": "Mazmorra D-Water",
        "levelRange": "35 – 55",
        "x": 301.1,
        "z": -65.2,
        "destMapId": 4,
        "destX": -28.7,
        "destZ": 6.8,
        "description": "Viaje directo hacia Casa de Kalamus 2F (Mazmorra D-Water)."
      },
      {
        "id": "p_0_3_58",
        "name": "Portal a Cámara de Kimuraku",
        "region": "Mazmorra de Jefe · D-Water",
        "levelRange": "50 – 65",
        "x": 296.6,
        "z": 456.3,
        "destMapId": 58,
        "destX": -38.6,
        "destZ": 8.1,
        "description": "Viaje directo hacia Cámara de Kimuraku (Mazmorra de Jefe · D-Water)."
      },
      {
        "id": "p_0_4_4",
        "name": "Portal a Casa de Kalamus 2F",
        "region": "Mazmorra D-Water",
        "levelRange": "35 – 55",
        "x": -495.5,
        "z": 293.0,
        "destMapId": 4,
        "destX": -28.7,
        "destZ": 6.8,
        "description": "Viaje directo hacia Casa de Kalamus 2F (Mazmorra D-Water)."
      },
      {
        "id": "p_0_5_58",
        "name": "Portal a Cámara de Kimuraku",
        "region": "Mazmorra de Jefe · D-Water",
        "levelRange": "50 – 65",
        "x": -253.9,
        "z": 234.2,
        "destMapId": 58,
        "destX": -38.6,
        "destZ": 8.1,
        "description": "Viaje directo hacia Cámara de Kimuraku (Mazmorra de Jefe · D-Water)."
      },
      {
        "id": "p_0_6_45",
        "name": "Portal a Desierto Profundo I",
        "region": "Desierto Neutral · Oeste",
        "levelRange": "45 – 60",
        "x": 917.1,
        "z": -656.7,
        "destMapId": 45,
        "destX": 347.8,
        "destZ": -204.1,
        "description": "Viaje directo hacia Desierto Profundo I (Desierto Neutral · Oeste)."
      },
      {
        "id": "p_0_7_47",
        "name": "Portal a Stable Erde (Selva)",
        "region": "Tierra Antigua Neutral",
        "levelRange": "50 – 65",
        "x": 897.2,
        "z": -692.0,
        "destMapId": 47,
        "destX": -453.7,
        "destZ": -834.5,
        "description": "Viaje directo hacia Stable Erde (Selva) (Tierra Antigua Neutral)."
      },
      {
        "id": "p_0_8_45",
        "name": "Portal a Desierto Profundo I",
        "region": "Desierto Neutral · Oeste",
        "levelRange": "45 – 60",
        "x": -837.0,
        "z": 808.6,
        "destMapId": 45,
        "destX": 412.8,
        "destZ": 354.1,
        "description": "Viaje directo hacia Desierto Profundo I (Desierto Neutral · Oeste)."
      },
      {
        "id": "p_0_9_47",
        "name": "Portal a Stable Erde (Selva)",
        "region": "Tierra Antigua Neutral",
        "levelRange": "50 – 65",
        "x": -800.6,
        "z": 849.3,
        "destMapId": 47,
        "destX": -903.9,
        "destZ": -570.9,
        "description": "Viaje directo hacia Stable Erde (Selva) (Tierra Antigua Neutral)."
      },
      {
        "id": "p_0_10_58",
        "name": "Portal a Cámara de Kimuraku",
        "region": "Mazmorra de Jefe · D-Water",
        "levelRange": "50 – 65",
        "x": -137.4,
        "z": -247.3,
        "destMapId": 58,
        "destX": -38.6,
        "destZ": 8.1,
        "description": "Viaje directo hacia Cámara de Kimuraku (Mazmorra de Jefe · D-Water)."
      }
    ],
    "npcs": [
      {
        "id": "m0_npc_0_66",
        "name": "Piers Brunan",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -693.3,
        "z": 809.7,
        "facing": 6.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_1_28",
        "name": "Cider Gaygen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -800.5,
        "z": 711.5,
        "facing": 3.18,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_2_27",
        "name": "Lie Jenylson",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -792.0,
        "z": 727.8,
        "facing": 3.99,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_3_67",
        "name": "Phdelita Loen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 830.8,
        "z": -667.0,
        "facing": 1.34,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_4_30",
        "name": "Vess Hisuren",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 808.6,
        "z": -653.7,
        "facing": 1.59,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_5_31",
        "name": "Dinet Arién",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 818.3,
        "z": -593.9,
        "facing": 3.5,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_6_32",
        "name": "Linni Visto",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 835.5,
        "z": -600.2,
        "facing": 3.57,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_7_72",
        "name": "Sila Carpenter",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 880.9,
        "z": -667.9,
        "facing": 4.45,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_8_73",
        "name": "Seed Bloodstein",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 849.5,
        "z": -674.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      },
      {
        "id": "m0_npc_9_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -746.2,
        "z": 838.9,
        "facing": 4.86,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de D-Water Borderland."
      }
    ]
  },
  {
    "id": 1,
    "name": "Erina (Bosque Ráfaga)",
    "region": "Reino de la Luz · Inicio",
    "faction": "light",
    "kind": "field",
    "levelRange": "1 – 20",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.3,
      0.46,
      0.62
    ],
    "bgm": "light",
    "spawnX": -191.0,
    "spawnZ": 514.0,
    "wpLight": [
      53,
      31
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_1_0_19",
        "name": "Portal a Willieoseu",
        "region": "Reino de la Luz · Tierras Medias",
        "levelRange": "15 – 35",
        "x": -880.4,
        "z": -864.3,
        "destMapId": 19,
        "destX": 822.6,
        "destZ": 721.9,
        "description": "Viaje directo hacia Willieoseu (Reino de la Luz · Tierras Medias)."
      },
      {
        "id": "p_1_1_83",
        "name": "Portal a Ruinas de Cornwell 2F",
        "region": "Mazmorra Luz · Erina",
        "levelRange": "12 – 24",
        "x": -841.6,
        "z": -400.5,
        "destMapId": 83,
        "destX": -56.1,
        "destZ": -3.2,
        "description": "Viaje directo hacia Ruinas de Cornwell 2F (Mazmorra Luz · Erina)."
      },
      {
        "id": "p_1_2_83",
        "name": "Portal a Ruinas de Cornwell 2F",
        "region": "Mazmorra Luz · Erina",
        "levelRange": "12 – 24",
        "x": 727.5,
        "z": -914.2,
        "destMapId": 83,
        "destX": -56.1,
        "destZ": -3.2,
        "description": "Viaje directo hacia Ruinas de Cornwell 2F (Mazmorra Luz · Erina)."
      },
      {
        "id": "p_1_3_18",
        "name": "Portal a Frontera de Proelium",
        "region": "Zona PvP · Niveles 1–15",
        "levelRange": "Nv. 1 – 15",
        "x": -108.5,
        "z": -243.5,
        "destMapId": 18,
        "destX": -413.0,
        "destZ": -405.0,
        "description": "Viaje directo hacia Frontera de Proelium (Zona PvP · Niveles 1–15)."
      },
      {
        "id": "p_1_4_1",
        "name": "Portal interno (Erina (Bosque Ráfaga))",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "1 – 20",
        "x": 39.9,
        "z": -295.4,
        "destMapId": 1,
        "destX": 467.1,
        "destZ": 747.6,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      },
      {
        "id": "p_1_5_1",
        "name": "Portal interno (Erina (Bosque Ráfaga))",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "1 – 20",
        "x": -7.6,
        "z": -352.5,
        "destMapId": 1,
        "destX": -481.8,
        "destZ": 736.2,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      },
      {
        "id": "p_1_6_35",
        "name": "Portal a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Nv. 1 – 20",
        "x": -96.5,
        "z": -329.5,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": []
  },
  {
    "id": 2,
    "name": "Reikeuseu (Keolloseu)",
    "region": "Unión de la Furia · Inicio",
    "faction": "fury",
    "kind": "field",
    "levelRange": "1 – 20",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.36,
      0.3,
      0.34
    ],
    "bgm": "fury",
    "spawnX": -858.8,
    "spawnZ": -626.1,
    "wpLight": null,
    "wpDark": [
      64,
      51
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_2_0_20",
        "name": "Portal a Keuraijen",
        "region": "Unión de la Furia · Tierras Medias",
        "levelRange": "15 – 35",
        "x": -928.8,
        "z": 922.0,
        "destMapId": 20,
        "destX": -263.2,
        "destZ": -629.6,
        "description": "Viaje directo hacia Keuraijen (Unión de la Furia · Tierras Medias)."
      },
      {
        "id": "p_2_1_85",
        "name": "Portal a Caverna de Argon 2F",
        "region": "Mazmorra Furia · Reikeuseu",
        "levelRange": "Nv. 1 – 0",
        "x": 884.9,
        "z": 907.9,
        "destMapId": 85,
        "destX": -56.1,
        "destZ": -3.2,
        "description": "Viaje directo hacia Caverna de Argon 2F (Mazmorra Furia · Reikeuseu)."
      },
      {
        "id": "p_2_2_85",
        "name": "Portal a Caverna de Argon 2F",
        "region": "Mazmorra Furia · Reikeuseu",
        "levelRange": "12 – 24",
        "x": -176.9,
        "z": 885.7,
        "destMapId": 85,
        "destX": -56.1,
        "destZ": -3.2,
        "description": "Viaje directo hacia Caverna de Argon 2F (Mazmorra Furia · Reikeuseu)."
      },
      {
        "id": "p_2_3_18",
        "name": "Portal a Frontera de Proelium",
        "region": "Zona PvP · Niveles 1–15",
        "levelRange": "Nv. 1 – 15",
        "x": -75.7,
        "z": 111.3,
        "destMapId": 18,
        "destX": 395.0,
        "destZ": 400.0,
        "description": "Viaje directo hacia Frontera de Proelium (Zona PvP · Niveles 1–15)."
      },
      {
        "id": "p_2_4_2",
        "name": "Portal interno (Reikeuseu (Keolloseu))",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": 12.0,
        "z": 117.1,
        "destMapId": 2,
        "destX": 716.5,
        "destZ": -749.8,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      },
      {
        "id": "p_2_5_2",
        "name": "Portal interno (Reikeuseu (Keolloseu))",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": 67.9,
        "z": 94.4,
        "destMapId": 2,
        "destX": -759.2,
        "destZ": -818.6,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      },
      {
        "id": "p_2_6_36",
        "name": "Portal a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Nv. 1 – 20",
        "x": 70.2,
        "z": 12.3,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      }
    ],
    "npcs": [
      {
        "id": "m2_npc_0_13",
        "name": "Parphala Karniel",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -634.1,
        "z": -848.4,
        "facing": 4.23,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_1_50",
        "name": "Netin Kesia",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -720.0,
        "z": -795.7,
        "facing": 4.73,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_2_52",
        "name": "Ide Habita",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -83.9,
        "z": -351.3,
        "facing": 3.7,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_3_55",
        "name": "Nadel",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 37.2,
        "z": 56.0,
        "facing": 4.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_4_23",
        "name": "Sei Dearna",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -75.0,
        "z": 57.3,
        "facing": 1.59,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_5_36",
        "name": "Larry Jerad",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -93.9,
        "z": -21.9,
        "facing": 6.06,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_6_21",
        "name": "Vank Jerad",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -2.3,
        "z": 23.5,
        "facing": 4.83,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_7_61",
        "name": "Rachio Pisum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -625.7,
        "z": 89.7,
        "facing": 2.5,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_8_62",
        "name": "Ahera",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -622.2,
        "z": 66.8,
        "facing": 1.4,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      },
      {
        "id": "m2_npc_9_60",
        "name": "Pel Vikinium",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -598.3,
        "z": 83.2,
        "facing": 5.01,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Reikeuseu (Keolloseu)."
      }
    ]
  },
  {
    "id": 4,
    "name": "Casa de Kalamus 2F",
    "region": "Mazmorra D-Water",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "35 – 55",
    "mapSize": 184,
    "hHalf": 92.0,
    "fogColor": [
      0.11,
      0.11,
      0.15
    ],
    "bgm": "dungeon",
    "spawnX": -28.7,
    "spawnZ": 6.8,
    "wpLight": [
      43,
      74
    ],
    "wpDark": [
      43,
      21
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_4_1_0",
        "name": "Salida a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -28.4,
        "z": -89.2,
        "destMapId": 0,
        "destX": 0,
        "destZ": 0,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      }
    ],
    "npcs": []
  },
  {
    "id": 18,
    "name": "Frontera de Proelium",
    "region": "Zona PvP · Niveles 1–15",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "1 – 15 PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.44,
      0.52
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      48,
      63
    ],
    "wpDark": [
      41,
      14
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_18_0_1",
        "name": "Portal a Erina (Bosque Ráfaga)",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "1 – 20",
        "x": -420.3,
        "z": -408.2,
        "destMapId": 1,
        "destX": -102.0,
        "destZ": -245.0,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      },
      {
        "id": "p_18_1_2",
        "name": "Portal a Reikeuseu (Keolloseu)",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": 401.5,
        "z": 406.3,
        "destMapId": 2,
        "destX": -72.0,
        "destZ": 105.0,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      }
    ],
    "npcs": [
      {
        "id": "m18_npc_0_69",
        "name": "Mins Habita",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 224.3,
        "z": 351.7,
        "facing": 2.18,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Frontera de Proelium."
      },
      {
        "id": "m18_npc_1_68",
        "name": "Chrio Goodman",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -324.7,
        "z": -296.8,
        "facing": 3.17,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Frontera de Proelium."
      },
      {
        "id": "m18_npc_2_192",
        "name": "Melliot Yamin",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 346.6,
        "z": 269.7,
        "facing": 4.75,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Frontera de Proelium."
      },
      {
        "id": "m18_npc_3_10",
        "name": "Dertin",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 234.2,
        "z": 300.3,
        "facing": 2.25,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_4_9",
        "name": "Ru Randolph",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -393.4,
        "z": -287.7,
        "facing": 1.08,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_5_82",
        "name": "Guía #82",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 198.0,
        "z": 250.5,
        "facing": 3.6,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_6_82",
        "name": "Guía #82",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 202.7,
        "z": 232.8,
        "facing": 5.15,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_7_82",
        "name": "Guía #82",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 237.5,
        "z": 259.6,
        "facing": 3.13,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_8_82",
        "name": "Guía #82",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 211.3,
        "z": 264.5,
        "facing": 6.09,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m18_npc_9_82",
        "name": "Guía #82",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 365.0,
        "z": 236.6,
        "facing": 6.12,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Frontera de Proelium, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 19,
    "name": "Willieoseu",
    "region": "Reino de la Luz · Tierras Medias",
    "faction": "light",
    "kind": "field",
    "levelRange": "15 – 35",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.34,
      0.48,
      0.6
    ],
    "bgm": "light",
    "spawnX": 801,
    "spawnZ": 706,
    "wpLight": [
      41,
      45
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_19_0_1",
        "name": "Portal a Erina (Bosque Ráfaga)",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "1 – 20",
        "x": 828.3,
        "z": 728.8,
        "destMapId": 1,
        "destX": -871.0,
        "destZ": -855.0,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      },
      {
        "id": "p_19_1_25",
        "name": "Portal a Arena de Batalla (R1)",
        "region": "Coliseo PvP Clásico",
        "levelRange": "PvP",
        "x": 744.5,
        "z": -561.0,
        "destMapId": 25,
        "destX": 451.6,
        "destZ": 446.5,
        "description": "Viaje directo hacia Arena de Batalla (R1) (Coliseo PvP Clásico)."
      },
      {
        "id": "p_19_2_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 72.2,
        "z": -44.7,
        "destMapId": 0,
        "destX": 0,
        "destZ": 0,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_19_3_4",
        "name": "Portal a Casa de Kalamus 2F",
        "region": "Mazmorra D-Water",
        "levelRange": "35 – 55",
        "x": 72.8,
        "z": -44.3,
        "destMapId": 4,
        "destX": -28.7,
        "destZ": 6.8,
        "description": "Viaje directo hacia Casa de Kalamus 2F (Mazmorra D-Water)."
      },
      {
        "id": "p_19_4_28",
        "name": "Portal a Adellia",
        "region": "Reino de la Luz · Frontera Sur",
        "levelRange": "30 – 50",
        "x": 186.2,
        "z": -937.6,
        "destMapId": 28,
        "destX": 154.8,
        "destZ": 796.2,
        "description": "Viaje directo hacia Adellia (Reino de la Luz · Frontera Sur)."
      },
      {
        "id": "p_19_5_30",
        "name": "Portal a Cantabilian",
        "region": "Zona PvP · Niveles 20–30",
        "levelRange": "Nv. 20 – 30",
        "x": -409.5,
        "z": 841.7,
        "destMapId": 30,
        "destX": -449.3,
        "destZ": -443.4,
        "description": "Viaje directo hacia Cantabilian (Zona PvP · Niveles 20–30)."
      },
      {
        "id": "p_19_6_4",
        "name": "Portal a Casa de Kalamus 2F",
        "region": "Mazmorra D-Water",
        "levelRange": "35 – 55",
        "x": -188.1,
        "z": 848.4,
        "destMapId": 4,
        "destX": -28.7,
        "destZ": 6.8,
        "description": "Viaje directo hacia Casa de Kalamus 2F (Mazmorra D-Water)."
      },
      {
        "id": "p_19_7_35",
        "name": "Portal a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": -492.6,
        "z": 712.2,
        "destMapId": 35,
        "destX": 334.9,
        "destZ": -137.4,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      },
      {
        "id": "p_19_8_42",
        "name": "Portal a Mercado Negro (Trade)",
        "region": "Salón Comercial Subterráneo",
        "levelRange": "Segura",
        "x": -836.5,
        "z": -185.6,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo hacia Mercado Negro (Trade) (Salón Comercial Subterráneo)."
      },
      {
        "id": "p_19_9_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -187.6,
        "z": 851.2,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m19_npc_0_78",
        "name": "Roader",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 369.8,
        "z": -391.3,
        "facing": 1.54,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_1_85",
        "name": "Eh Teeyehn",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -460.1,
        "z": 277.3,
        "facing": 5.79,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_2_87",
        "name": "Carlo Onell",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -474.0,
        "z": 247.3,
        "facing": 0.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_3_89",
        "name": "Jack Nilchis",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -484.2,
        "z": 265.7,
        "facing": 1.31,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_4_77",
        "name": "Rochen Sheldon",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -347.3,
        "z": 838.6,
        "facing": 4.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_5_74",
        "name": "Raver Goodman",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -439.5,
        "z": 805.6,
        "facing": 0.57,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_6_75",
        "name": "Reed Miller",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -416.1,
        "z": 800.9,
        "facing": 0.77,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_7_79",
        "name": "Lumén Dulkies",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 564.1,
        "z": -0.9,
        "facing": 1.29,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_8_108",
        "name": "Goldihen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 213.7,
        "z": -406.7,
        "facing": 6.28,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      },
      {
        "id": "m19_npc_9_81",
        "name": "Larsen Druimos",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 410.0,
        "z": -781.9,
        "facing": 3.97,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Willieoseu."
      }
    ]
  },
  {
    "id": 20,
    "name": "Keuraijen",
    "region": "Unión de la Furia · Tierras Medias",
    "faction": "fury",
    "kind": "field",
    "levelRange": "15 – 35",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.4,
      0.32,
      0.3
    ],
    "bgm": "fury",
    "spawnX": -249,
    "spawnZ": -614,
    "wpLight": null,
    "wpDark": [
      79,
      77
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_20_0_2",
        "name": "Portal a Reikeuseu (Keolloseu)",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": -264.0,
        "z": -636.6,
        "destMapId": 2,
        "destX": -879.0,
        "destZ": 884.0,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      },
      {
        "id": "p_20_1_29",
        "name": "Portal a Adeurian",
        "region": "Unión de la Furia · Frontera Norte",
        "levelRange": "30 – 50",
        "x": -230.8,
        "z": 896.5,
        "destMapId": 29,
        "destX": -11.8,
        "destZ": -917.8,
        "description": "Viaje directo hacia Adeurian (Unión de la Furia · Frontera Norte)."
      },
      {
        "id": "p_20_2_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -59.8,
        "z": -25.7,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      },
      {
        "id": "p_20_3_42",
        "name": "Portal a Mercado Negro (Trade)",
        "region": "Salón Comercial Subterráneo",
        "levelRange": "Segura",
        "x": 792.1,
        "z": -874.1,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo hacia Mercado Negro (Trade) (Salón Comercial Subterráneo)."
      },
      {
        "id": "p_20_4_30",
        "name": "Portal a Cantabilian",
        "region": "Zona PvP · Niveles 20–30",
        "levelRange": "Nv. 20 – 30",
        "x": -478.3,
        "z": -8.2,
        "destMapId": 30,
        "destX": 350.2,
        "destZ": 416.5,
        "description": "Viaje directo hacia Cantabilian (Zona PvP · Niveles 20–30)."
      },
      {
        "id": "p_20_5_4",
        "name": "Portal a Casa de Kalamus 2F",
        "region": "Mazmorra D-Water",
        "levelRange": "35 – 55",
        "x": 133.6,
        "z": -284.8,
        "destMapId": 4,
        "destX": -28.7,
        "destZ": 6.8,
        "description": "Viaje directo hacia Casa de Kalamus 2F (Mazmorra D-Water)."
      },
      {
        "id": "p_20_6_36",
        "name": "Portal a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Ciudad",
        "x": -870.6,
        "z": 103.3,
        "destMapId": 36,
        "destX": -27.1,
        "destZ": -422.4,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      },
      {
        "id": "p_20_7_42",
        "name": "Portal a Mercado Negro (Trade)",
        "region": "Salón Comercial Subterráneo",
        "levelRange": "Segura",
        "x": -891.1,
        "z": -868.1,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo hacia Mercado Negro (Trade) (Salón Comercial Subterráneo)."
      },
      {
        "id": "p_20_8_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": 133.9,
        "z": -287.9,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m20_npc_0_98",
        "name": "Cerasum Visto",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -513.5,
        "z": 73.0,
        "facing": 4.52,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_1_96",
        "name": "Wis Ireka",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -481.8,
        "z": 9.9,
        "facing": 0.83,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_2_97",
        "name": "Filia Hisuren",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -468.3,
        "z": 38.3,
        "facing": 2.88,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_3_99",
        "name": "Daile",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -450.6,
        "z": 14.7,
        "facing": 5.48,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_4_101",
        "name": "Cashya",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -389.6,
        "z": 647.5,
        "facing": 1.95,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_5_100",
        "name": "Slaave",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -387.5,
        "z": 624.3,
        "facing": 0.77,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_6_106",
        "name": "Winkel Orson",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 316.8,
        "z": -738.9,
        "facing": 0.44,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_7_104",
        "name": "Mumuro",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 341.0,
        "z": 663.5,
        "facing": 2.73,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_8_105",
        "name": "Malracia",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 389.0,
        "z": 649.9,
        "facing": 4.04,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      },
      {
        "id": "m20_npc_9_103",
        "name": "Maltimo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 319.2,
        "z": 499.2,
        "facing": 1.71,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Keuraijen."
      }
    ]
  },
  {
    "id": 25,
    "name": "Arena de Batalla (R1)",
    "region": "Coliseo PvP Clásico",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.36,
      0.42,
      0.46
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      38,
      54
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_25_0_19",
        "name": "Portal a Willieoseu",
        "region": "Reino de la Luz · Tierras Medias",
        "levelRange": "15 – 35",
        "x": 456.5,
        "z": 453.3,
        "destMapId": 19,
        "destX": 734.2,
        "destZ": -560.9,
        "description": "Viaje directo hacia Willieoseu (Reino de la Luz · Tierras Medias)."
      }
    ],
    "npcs": []
  },
  {
    "id": 28,
    "name": "Adellia",
    "region": "Reino de la Luz · Frontera Sur",
    "faction": "light",
    "kind": "field",
    "levelRange": "30 – 50",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.32,
      0.44,
      0.52
    ],
    "bgm": "light",
    "spawnX": 161,
    "spawnZ": 786,
    "wpLight": [
      33,
      62
    ],
    "wpDark": [
      31,
      8
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_28_0_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 634.7,
        "z": -840.5,
        "destMapId": 0,
        "destX": -942.0,
        "destZ": 950.0,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_28_1_19",
        "name": "Portal a Willieoseu",
        "region": "Reino de la Luz · Tierras Medias",
        "levelRange": "15 – 35",
        "x": 156.0,
        "z": 809.3,
        "destMapId": 19,
        "destX": 188.1,
        "destZ": -928.3,
        "description": "Viaje directo hacia Willieoseu (Reino de la Luz · Tierras Medias)."
      },
      {
        "id": "p_28_2_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -598.9,
        "z": 680.5,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m28_npc_0_111",
        "name": "Liel Uodia",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -241.7,
        "z": 441.2,
        "facing": 4.26,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_1_109",
        "name": "Ayetee Yehn",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -274.4,
        "z": 424.1,
        "facing": 2.54,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_2_110",
        "name": "Lote Bellone",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -249.2,
        "z": 405.6,
        "facing": 3.49,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_3_117",
        "name": "Henya Kind",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 501.8,
        "z": 736.5,
        "facing": 2.05,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_4_116",
        "name": "Zahun Rake",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 489.8,
        "z": 696.3,
        "facing": 1.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_5_131",
        "name": "Seeya Vash",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 659.3,
        "z": 219.7,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_6_130",
        "name": "Rianda Mccormik",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 693.6,
        "z": 257.3,
        "facing": 4.8,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_7_129",
        "name": "Yena Mccoromik",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 676.4,
        "z": 262.3,
        "facing": 3.18,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_8_121",
        "name": "Gralyn Silverhawk",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 686.3,
        "z": 108.8,
        "facing": 3.16,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      },
      {
        "id": "m28_npc_9_122",
        "name": "Derosel Donovan",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 715.1,
        "z": 44.1,
        "facing": 5.6,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adellia."
      }
    ]
  },
  {
    "id": 29,
    "name": "Adeurian",
    "region": "Unión de la Furia · Frontera Norte",
    "faction": "fury",
    "kind": "field",
    "levelRange": "30 – 50",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.38,
      0.34,
      0.32
    ],
    "bgm": "fury",
    "spawnX": -14,
    "spawnZ": -904,
    "wpLight": [
      61,
      84
    ],
    "wpDark": [
      60,
      31
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_29_0_20",
        "name": "Portal a Keuraijen",
        "region": "Unión de la Furia · Tierras Medias",
        "levelRange": "15 – 35",
        "x": -17.7,
        "z": -923.7,
        "destMapId": 20,
        "destX": -225.6,
        "destZ": 892.1,
        "description": "Viaje directo hacia Keuraijen (Unión de la Furia · Tierras Medias)."
      },
      {
        "id": "p_29_1_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 753.7,
        "z": 823.0,
        "destMapId": 0,
        "destX": 974.0,
        "destZ": -696.0,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_29_2_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": 640.3,
        "z": -321.5,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m29_npc_0_134",
        "name": "Ralpidel",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 253.1,
        "z": -626.4,
        "facing": 4.17,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_1_133",
        "name": "Vuibol",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 132.0,
        "z": -712.3,
        "facing": 0.28,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_2_132",
        "name": "Belpatus",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 97.2,
        "z": -628.3,
        "facing": 1.76,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_3_143",
        "name": "Tsai",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 668.9,
        "z": -3.5,
        "facing": 2.67,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_4_144",
        "name": "Iner",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 716.8,
        "z": -29.8,
        "facing": 5.45,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_5_142",
        "name": "Turma",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 603.7,
        "z": 138.6,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_6_145",
        "name": "Grusya",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 571.9,
        "z": 110.8,
        "facing": 1.59,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_7_137",
        "name": "Yekur Rachio",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -17.5,
        "z": 234.0,
        "facing": 5.29,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_8_135",
        "name": "Jonet Orson",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -4.6,
        "z": 251.5,
        "facing": 5.24,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      },
      {
        "id": "m29_npc_9_136",
        "name": "Aldea Loen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -77.9,
        "z": 211.8,
        "facing": 1.19,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Adeurian."
      }
    ]
  },
  {
    "id": 30,
    "name": "Cantabilian",
    "region": "Zona PvP · Niveles 20–30",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "20 – 30 PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.45,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      50,
      68
    ],
    "wpDark": [
      45,
      16
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_30_0_20",
        "name": "Portal a Keuraijen",
        "region": "Unión de la Furia · Tierras Medias",
        "levelRange": "15 – 35",
        "x": 362.8,
        "z": 427.4,
        "destMapId": 20,
        "destX": -473.2,
        "destZ": -2.1,
        "description": "Viaje directo hacia Keuraijen (Unión de la Furia · Tierras Medias)."
      },
      {
        "id": "p_30_1_19",
        "name": "Portal a Willieoseu",
        "region": "Reino de la Luz · Tierras Medias",
        "levelRange": "15 – 35",
        "x": -462.1,
        "z": -450.8,
        "destMapId": 19,
        "destX": -409.5,
        "destZ": 833.9,
        "description": "Viaje directo hacia Willieoseu (Reino de la Luz · Tierras Medias)."
      },
      {
        "id": "p_30_2_18",
        "name": "Portal a Frontera de Proelium",
        "region": "Zona PvP · Niveles 1–15",
        "levelRange": "Nv. 20 – 30",
        "x": 190.6,
        "z": 393.3,
        "destMapId": 18,
        "destX": 0,
        "destZ": 0,
        "description": "Viaje directo hacia Frontera de Proelium (Zona PvP · Niveles 1–15)."
      },
      {
        "id": "p_30_3_18",
        "name": "Portal a Frontera de Proelium",
        "region": "Zona PvP · Niveles 1–15",
        "levelRange": "Nv. 20 – 30",
        "x": -221.6,
        "z": -315.5,
        "destMapId": 18,
        "destX": 0,
        "destZ": 0,
        "description": "Viaje directo hacia Frontera de Proelium (Zona PvP · Niveles 1–15)."
      }
    ],
    "npcs": [
      {
        "id": "m30_npc_0_146",
        "name": "Nerio Goodman",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -271.9,
        "z": -320.9,
        "facing": 5.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Cantabilian."
      },
      {
        "id": "m30_npc_1_147",
        "name": "Asran Ireka",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 337.9,
        "z": 346.3,
        "facing": 5.96,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Cantabilian."
      },
      {
        "id": "m30_npc_2_194",
        "name": "Derek Clapton",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 218.0,
        "z": 375.5,
        "facing": 4.71,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Cantabilian."
      },
      {
        "id": "m30_npc_3_193",
        "name": "Dotre Rasem",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -191.3,
        "z": -182.8,
        "facing": 4.37,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Cantabilian."
      },
      {
        "id": "m30_npc_4_28",
        "name": "Nor Randolph",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -341.3,
        "z": -272.9,
        "facing": 0.94,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m30_npc_5_29",
        "name": "Hetin",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 241.9,
        "z": 364.2,
        "facing": 3.1,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m30_npc_6_310",
        "name": "Battomon",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 299.1,
        "z": 269.0,
        "facing": 4.94,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m30_npc_7_309",
        "name": "Tabras",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -397.5,
        "z": -167.6,
        "facing": 1.66,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m30_npc_8_434",
        "name": "Suziyah",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 338.0,
        "z": 423.6,
        "facing": 2.28,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m30_npc_9_0",
        "name": "Guía #0",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -319.1,
        "z": -353.0,
        "facing": 5.54,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Cantabilian, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 35,
    "name": "Apulune",
    "region": "Capital de la Alianza de la Luz",
    "faction": "light",
    "kind": "field",
    "levelRange": "Ciudad",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.42,
      0.54,
      0.66
    ],
    "bgm": "city",
    "spawnX": 78,
    "spawnZ": -252,
    "wpLight": [
      28,
      46
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_35_0_19",
        "name": "Portal a Willieoseu",
        "region": "Reino de la Luz · Tierras Medias",
        "levelRange": "15 – 35",
        "x": 310.2,
        "z": -97.5,
        "destMapId": 19,
        "destX": -506.2,
        "destZ": 756.6,
        "description": "Viaje directo hacia Willieoseu (Reino de la Luz · Tierras Medias)."
      },
      {
        "id": "p_35_1_1",
        "name": "Portal a Erina (Bosque Ráfaga)",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "Nv. 1 – 20",
        "x": 79.8,
        "z": -282.8,
        "destMapId": 1,
        "destX": -102.4,
        "destZ": -333.1,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      },
      {
        "id": "p_35_2_51",
        "name": "Portal a Arena Gremial (Luz)",
        "region": "Isla de Entrenamiento Luz",
        "levelRange": "PvP",
        "x": -165.4,
        "z": -298.8,
        "destMapId": 51,
        "destX": -21.1,
        "destZ": -183.9,
        "description": "Viaje directo hacia Arena Gremial (Luz) (Isla de Entrenamiento Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m35_npc_0_159",
        "name": "Mee Cheehara",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 384.6,
        "z": -185.8,
        "facing": 5.1,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_1_160",
        "name": "Matthew Bierhawk",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 36.5,
        "z": -262.4,
        "facing": 4.47,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_2_162",
        "name": "Edith Heron",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -3.6,
        "z": -282.0,
        "facing": 1.59,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_3_164",
        "name": "Entar Druimos",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -50.2,
        "z": -268.1,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_4_166",
        "name": "Heather Brunan",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -124.8,
        "z": -302.1,
        "facing": 5.49,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_5_167",
        "name": "Ezella",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 28.8,
        "z": -304.2,
        "facing": 5.26,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_6_168",
        "name": "Conrad Deian",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -46.6,
        "z": -284.4,
        "facing": 3.24,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_7_173",
        "name": "Rigelt Collern",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 198.6,
        "z": -268.7,
        "facing": 5.29,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_8_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 157.4,
        "z": -252.0,
        "facing": 0.03,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      },
      {
        "id": "m35_npc_9_177",
        "name": "Allen Igla",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 159.8,
        "z": -202.5,
        "facing": 3.14,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Apulune."
      }
    ]
  },
  {
    "id": 36,
    "name": "Iris",
    "region": "Capital de la Unión de la Furia",
    "faction": "fury",
    "kind": "field",
    "levelRange": "Ciudad",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.42,
      0.34,
      0.36
    ],
    "bgm": "city",
    "spawnX": 23,
    "spawnZ": -182,
    "wpLight": null,
    "wpDark": [
      52,
      64
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_36_0_2",
        "name": "Portal a Reikeuseu (Keolloseu)",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "Nv. 1 – 20",
        "x": 41.4,
        "z": -206.7,
        "destMapId": 2,
        "destX": 64.4,
        "destZ": 18.5,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      },
      {
        "id": "p_36_1_20",
        "name": "Portal a Keuraijen",
        "region": "Unión de la Furia · Tierras Medias",
        "levelRange": "15 – 35",
        "x": -27.1,
        "z": -429.8,
        "destMapId": 20,
        "destX": -865.1,
        "destZ": 103.6,
        "description": "Viaje directo hacia Keuraijen (Unión de la Furia · Tierras Medias)."
      },
      {
        "id": "p_36_2_52",
        "name": "Portal a Arena Gremial (Furia)",
        "region": "Isla de Entrenamiento Furia",
        "levelRange": "PvP",
        "x": -129.5,
        "z": -78.5,
        "destMapId": 52,
        "destX": -29.8,
        "destZ": -184.9,
        "description": "Viaje directo hacia Arena Gremial (Furia) (Isla de Entrenamiento Furia)."
      }
    ],
    "npcs": [
      {
        "id": "m36_npc_0_148",
        "name": "Kari Elberry",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 125.4,
        "z": -245.2,
        "facing": 1.44,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_1_151",
        "name": "Rejud Chronion",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 132.4,
        "z": -266.1,
        "facing": 2.5,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_2_153",
        "name": "Pateo Spade",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 123.3,
        "z": -284.1,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_3_155",
        "name": "Semel Windia",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 207.5,
        "z": -225.2,
        "facing": 4.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_4_156",
        "name": "Tocara",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 189.7,
        "z": -205.3,
        "facing": 2.39,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_5_182",
        "name": "Karuso Kuberja",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 194.1,
        "z": -257.5,
        "facing": 4.78,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_6_180",
        "name": "Banquero de la Furia",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 170.3,
        "z": -274.0,
        "facing": 5.45,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_7_13",
        "name": "Vormica Ern",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 22.8,
        "z": -213.7,
        "facing": 4.64,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_8_15",
        "name": "Lebes Hisyuren",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 37.6,
        "z": -188.3,
        "facing": 6.05,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      },
      {
        "id": "m36_npc_9_22",
        "name": "Apis Desitil",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 202.9,
        "z": -243.0,
        "facing": 5.57,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Iris."
      }
    ]
  },
  {
    "id": 39,
    "name": "Arena A4 PvP",
    "region": "Mazmorra de Duelo A4",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "PvP",
    "mapSize": 168,
    "hHalf": 84.0,
    "fogColor": [
      0.12,
      0.12,
      0.18
    ],
    "bgm": "pvp",
    "spawnX": 8.7,
    "spawnZ": -14.6,
    "wpLight": [
      34,
      48
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_39_0_35",
        "name": "Regreso a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -35.0,
        "destMapId": 35,
        "destX": 78,
        "destZ": -252,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m39_npc_0_150",
        "name": "Guía #150",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 46.0,
        "z": -17.8,
        "facing": 0.0,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena A4 PvP, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m39_npc_1_149",
        "name": "Guía #149",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -36.0,
        "z": -17.8,
        "facing": 0.0,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena A4 PvP, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 40,
    "name": "Arena B4 PvP",
    "region": "Mazmorra de Duelo B4",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "PvP",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.16,
      0.1,
      0.12
    ],
    "bgm": "pvp",
    "spawnX": -7.8,
    "spawnZ": -13.4,
    "wpLight": null,
    "wpDark": [
      56,
      60
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_40_0_36",
        "name": "Regreso a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -35.0,
        "destMapId": 36,
        "destX": 23,
        "destZ": -182,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      }
    ],
    "npcs": [
      {
        "id": "m40_npc_0_26",
        "name": "Kama Salav",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -43.2,
        "z": -13.0,
        "facing": 1.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena B4 PvP."
      },
      {
        "id": "m40_npc_1_25",
        "name": "Wal D'oh",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 39.2,
        "z": -13.2,
        "facing": 4.71,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena B4 PvP."
      }
    ]
  },
  {
    "id": 41,
    "name": "Prisión Subterránea",
    "region": "Calabozo Real",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "Especial",
    "mapSize": 96,
    "hHalf": 48.0,
    "fogColor": [
      0.09,
      0.09,
      0.11
    ],
    "bgm": "dungeon",
    "spawnX": -3.8,
    "spawnZ": 4.7,
    "wpLight": [
      24,
      42
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_41_0_35",
        "name": "Salida a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -32.0,
        "destMapId": 35,
        "destX": 78,
        "destZ": -252,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m41_npc_0_149",
        "name": "Guía #149",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -8.1,
        "z": -3.1,
        "facing": 0.0,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Prisión Subterránea, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 42,
    "name": "Mercado Negro (Trade)",
    "region": "Salón Comercial Subterráneo",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "Segura",
    "mapSize": 128,
    "hHalf": 64.0,
    "fogColor": [
      0.16,
      0.14,
      0.12
    ],
    "bgm": "city",
    "spawnX": -22.2,
    "spawnZ": 9.9,
    "wpLight": [
      30,
      48
    ],
    "wpDark": [
      54,
      66
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_42_0_36",
        "name": "Portal a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Ciudad",
        "x": -39.7,
        "z": 51.9,
        "destMapId": 36,
        "destX": 193.7,
        "destZ": -238.8,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      },
      {
        "id": "p_42_1_35",
        "name": "Portal a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": 15.0,
        "z": -54.2,
        "destMapId": 35,
        "destX": 122.4,
        "destZ": -271.9,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m42_npc_0_1",
        "name": "Erina Probicio",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -19.5,
        "z": -20.5,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Mercado Negro (Trade)."
      },
      {
        "id": "m42_npc_1_180",
        "name": "Banquero de la Furia",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -42.5,
        "z": -3.3,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Mercado Negro (Trade)."
      },
      {
        "id": "m42_npc_2_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 23.2,
        "z": -10.6,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Mercado Negro (Trade)."
      },
      {
        "id": "m42_npc_3_288",
        "name": "Lucas Malo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -2.5,
        "z": -20.5,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Mercado Negro (Trade)."
      },
      {
        "id": "m42_npc_4_13",
        "name": "Vormica Ern",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -10.5,
        "z": 8.5,
        "facing": 3.2,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Mercado Negro (Trade)."
      },
      {
        "id": "m42_npc_5_546",
        "name": "Guardián del Gremio de Vault",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 18.2,
        "z": -32.6,
        "facing": 0.0,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Mercado Negro (Trade), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m42_npc_6_566",
        "name": "Guardián del Gremio de Vault",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -37.1,
        "z": 35.9,
        "facing": 4.73,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Mercado Negro (Trade), viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 43,
    "name": "Skulleron",
    "region": "Reino de la Luz · Meseta",
    "faction": "light",
    "kind": "field",
    "levelRange": "45 – 60",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.38,
      0.44,
      0.48
    ],
    "bgm": "light",
    "spawnX": 216,
    "spawnZ": -824,
    "wpLight": [
      46,
      56
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_43_1_68",
        "name": "Paso a Valdemar Regnum",
        "region": "Reino de la Luz · Ep.5",
        "levelRange": "55 – 70",
        "x": 220.5,
        "z": -868.7,
        "destMapId": 68,
        "destX": -782.3,
        "destZ": 752.2,
        "description": "Viaje directo hacia Valdemar Regnum (Reino de la Luz · Ep.5)."
      }
    ],
    "npcs": [
      {
        "id": "m43_npc_0_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 4.1,
        "z": 246.3,
        "facing": 4.83,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Skulleron."
      },
      {
        "id": "m43_npc_1_185",
        "name": "Hyarmen Elnenye",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -83.2,
        "z": 326.1,
        "facing": 2.78,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Skulleron."
      },
      {
        "id": "m43_npc_2_184",
        "name": "Norna Watersaga",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -39.2,
        "z": 331.9,
        "facing": 3.28,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Skulleron."
      },
      {
        "id": "m43_npc_3_241",
        "name": "Mercader del Cofre",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -16.8,
        "z": 294.3,
        "facing": 3.83,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Skulleron."
      },
      {
        "id": "m43_npc_4_27",
        "name": "Antianti Elnenye",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -119.2,
        "z": 170.4,
        "facing": 5.05,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Skulleron."
      },
      {
        "id": "m43_npc_5_25",
        "name": "Keidline Kind",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -15.5,
        "z": 207.2,
        "facing": 5.31,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Skulleron, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m43_npc_6_455",
        "name": "Iskiel Iceblade",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -129.9,
        "z": 202.9,
        "facing": 3.95,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Skulleron, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m43_npc_7_461",
        "name": "Zona de Combate Intocable",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 867.1,
        "z": 817.1,
        "facing": 3.95,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Skulleron, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m43_npc_8_463",
        "name": "Aprendiz Browceun",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -86.5,
        "z": 600.9,
        "facing": 3.1,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Skulleron, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m43_npc_9_128",
        "name": "Guía #128",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -24.5,
        "z": 190.0,
        "facing": 2.46,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Skulleron, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 44,
    "name": "Astenes",
    "region": "Unión de la Furia · Cañón",
    "faction": "fury",
    "kind": "field",
    "levelRange": "45 – 60",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.4,
      0.3,
      0.28
    ],
    "bgm": "fury",
    "spawnX": 146,
    "spawnZ": 761,
    "wpLight": null,
    "wpDark": [
      65,
      84
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_44_1_69",
        "name": "Paso a Palaion Regnum",
        "region": "Unión de la Furia · Ep.5",
        "levelRange": "55 – 70",
        "x": 144.5,
        "z": 797.1,
        "destMapId": 69,
        "destX": 738.1,
        "destZ": -857.2,
        "description": "Viaje directo hacia Palaion Regnum (Unión de la Furia · Ep.5)."
      }
    ],
    "npcs": [
      {
        "id": "m44_npc_0_186",
        "name": "Beimon Windsaga",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 22.4,
        "z": -32.6,
        "facing": 5.31,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Astenes."
      },
      {
        "id": "m44_npc_1_180",
        "name": "Banquero de la Furia",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -13.1,
        "z": -62.3,
        "facing": 5.42,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Astenes."
      },
      {
        "id": "m44_npc_2_187",
        "name": "Zirnm",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -103.6,
        "z": -68.1,
        "facing": 1.44,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Astenes."
      },
      {
        "id": "m44_npc_3_29",
        "name": "Kulelly",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 9.3,
        "z": 25.2,
        "facing": 3.94,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Astenes."
      },
      {
        "id": "m44_npc_4_34",
        "name": "Pollekum",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -81.4,
        "z": 6.3,
        "facing": 2.29,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m44_npc_5_26",
        "name": "Feite Windsaga",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 39.6,
        "z": -26.3,
        "facing": 0.01,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m44_npc_6_459",
        "name": "Mago Brujo Browceun",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -82.6,
        "z": -26.1,
        "facing": 1.52,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m44_npc_7_461",
        "name": "Zona de Combate Intocable",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 585.0,
        "z": -495.7,
        "facing": 4.87,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m44_npc_8_464",
        "name": "Geólogo Marudk",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 459.2,
        "z": 151.6,
        "facing": 1.55,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m44_npc_9_129",
        "name": "Guía #129",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -63.0,
        "z": -109.8,
        "facing": 3.5,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Astenes, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 45,
    "name": "Desierto Profundo I",
    "region": "Desierto Neutral · Oeste",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "45 – 60",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.58,
      0.48,
      0.34
    ],
    "bgm": "desert",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      32,
      84
    ],
    "wpDark": [
      31,
      27
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_45_0_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 418.7,
        "z": 359.4,
        "destMapId": 0,
        "destX": -776.6,
        "destZ": 787.9,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_45_1_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 357.2,
        "z": -204.9,
        "destMapId": 0,
        "destX": 858.6,
        "destZ": -646.3,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_45_2_46",
        "name": "Portal a Desierto Profundo II",
        "region": "Desierto Neutral · Extremo",
        "levelRange": "50 – 65",
        "x": -392.9,
        "z": -118.1,
        "destMapId": 46,
        "destX": 390.2,
        "destZ": -36.6,
        "description": "Viaje directo hacia Desierto Profundo II (Desierto Neutral · Extremo)."
      },
      {
        "id": "p_45_3_46",
        "name": "Portal a Desierto Profundo II",
        "region": "Desierto Neutral · Extremo",
        "levelRange": "50 – 65",
        "x": -367.2,
        "z": -15.3,
        "destMapId": 46,
        "destX": 419.3,
        "destZ": -431.1,
        "description": "Viaje directo hacia Desierto Profundo II (Desierto Neutral · Extremo)."
      }
    ],
    "npcs": [
      {
        "id": "m45_npc_0_189",
        "name": "Janetris",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -363.8,
        "z": -47.5,
        "facing": 0.88,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Desierto Profundo I."
      }
    ]
  },
  {
    "id": 46,
    "name": "Desierto Profundo II",
    "region": "Desierto Neutral · Extremo",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "50 – 65",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.6,
      0.48,
      0.32
    ],
    "bgm": "desert",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      20,
      82
    ],
    "wpDark": [
      20,
      27
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_46_0_45",
        "name": "Portal a Desierto Profundo I",
        "region": "Desierto Neutral · Oeste",
        "levelRange": "45 – 60",
        "x": 399.6,
        "z": -35.0,
        "destMapId": 45,
        "destX": -407.0,
        "destZ": -118.5,
        "description": "Viaje directo hacia Desierto Profundo I (Desierto Neutral · Oeste)."
      },
      {
        "id": "p_46_1_45",
        "name": "Portal a Desierto Profundo I",
        "region": "Desierto Neutral · Oeste",
        "levelRange": "45 – 60",
        "x": 427.1,
        "z": -433.9,
        "destMapId": 45,
        "destX": -368.1,
        "destZ": -4.3,
        "description": "Viaje directo hacia Desierto Profundo I (Desierto Neutral · Oeste)."
      }
    ],
    "npcs": [
      {
        "id": "m46_npc_0_188",
        "name": "Enteris",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -317.8,
        "z": -66.2,
        "facing": 1.56,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Desierto Profundo II."
      }
    ]
  },
  {
    "id": 47,
    "name": "Stable Erde (Selva)",
    "region": "Tierra Antigua Neutral",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "50 – 65",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.28,
      0.44,
      0.36
    ],
    "bgm": "light",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      60,
      74
    ],
    "wpDark": [
      60,
      22
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_47_0_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -910.3,
        "z": -571.8,
        "destMapId": 0,
        "destX": -776.6,
        "destZ": 787.9,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_47_1_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -454.0,
        "z": -841.6,
        "destMapId": 0,
        "destX": 858.6,
        "destZ": -646.3,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_47_2_64",
        "name": "Portal a Oblivion Insula",
        "region": "Santuario de Jefes",
        "levelRange": "Nv. 1 – 60",
        "x": -479.1,
        "z": 506.6,
        "destMapId": 64,
        "destX": 277.8,
        "destZ": 329.9,
        "description": "Viaje directo hacia Oblivion Insula (Santuario de Jefes)."
      },
      {
        "id": "p_47_3_64",
        "name": "Portal a Oblivion Insula",
        "region": "Santuario de Jefes",
        "levelRange": "Nv. 1 – 60",
        "x": 420.0,
        "z": -707.5,
        "destMapId": 64,
        "destX": 277.8,
        "destZ": 329.9,
        "description": "Viaje directo hacia Oblivion Insula (Santuario de Jefes)."
      },
      {
        "id": "p_47_4_64",
        "name": "Portal a Oblivion Insula",
        "region": "Santuario de Jefes",
        "levelRange": "60 – 80",
        "x": 264.1,
        "z": -48.3,
        "destMapId": 64,
        "destX": 277.8,
        "destZ": 329.9,
        "description": "Viaje directo hacia Oblivion Insula (Santuario de Jefes)."
      },
      {
        "id": "p_47_5_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": 195.9,
        "z": 38.4,
        "destMapId": 0,
        "destX": 0,
        "destZ": 0,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_47_6_64",
        "name": "Portal a Oblivion Insula",
        "region": "Santuario de Jefes",
        "levelRange": "60 – 80",
        "x": 130.0,
        "z": 62.3,
        "destMapId": 64,
        "destX": 277.8,
        "destZ": 329.9,
        "description": "Viaje directo hacia Oblivion Insula (Santuario de Jefes)."
      },
      {
        "id": "p_47_7_76",
        "name": "Portal a Theodores",
        "region": "Tierras Oscuras Furia · Ep.6",
        "levelRange": "65 – 80",
        "x": 419.7,
        "z": -724.1,
        "destMapId": 76,
        "destX": 863.1,
        "destZ": -859.6,
        "description": "Viaje directo hacia Theodores (Tierras Oscuras Furia · Ep.6)."
      },
      {
        "id": "p_47_8_75",
        "name": "Portal a Pantanasa",
        "region": "Tierras Sagradas Luz · Ep.6",
        "levelRange": "65 – 80",
        "x": -478.6,
        "z": 489.0,
        "destMapId": 75,
        "destX": 797.5,
        "destZ": 868.5,
        "description": "Viaje directo hacia Pantanasa (Tierras Sagradas Luz · Ep.6)."
      }
    ],
    "npcs": [
      {
        "id": "m47_npc_0_190",
        "name": "Doris",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -798.4,
        "z": -777.8,
        "facing": 0.87,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Stable Erde (Selva)."
      },
      {
        "id": "m47_npc_1_475",
        "name": "Fylgien",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -747.4,
        "z": -735.8,
        "facing": 0.87,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Stable Erde (Selva), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m47_npc_2_588",
        "name": "Astiz",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 94.0,
        "z": 69.5,
        "facing": 4.34,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Stable Erde (Selva), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m47_npc_3_589",
        "name": "Irsian",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 274.6,
        "z": -91.8,
        "facing": 4.66,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Stable Erde (Selva), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m47_npc_4_897",
        "name": "Leona Jenik",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -508.8,
        "z": 492.2,
        "facing": 6.27,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Stable Erde (Selva), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m47_npc_5_898",
        "name": "Pascan Rudbell",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 387.9,
        "z": -719.9,
        "facing": 0.06,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Stable Erde (Selva), viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 50,
    "name": "Isla del Olvido",
    "region": "Arena de Supervivencia",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "1 – 80",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.3,
      0.4,
      0.46
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      14,
      26
    ],
    "wpDark": [
      14,
      71
    ],
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_50_0_50",
        "name": "Portal interno (Isla del Olvido)",
        "region": "Arena de Supervivencia",
        "levelRange": "Nv. 31 – 60",
        "x": 400.9,
        "z": -91.7,
        "destMapId": 50,
        "destX": 304.4,
        "destZ": 193.8,
        "description": "Viaje directo hacia Isla del Olvido (Arena de Supervivencia)."
      },
      {
        "id": "p_50_1_50",
        "name": "Portal interno (Isla del Olvido)",
        "region": "Arena de Supervivencia",
        "levelRange": "Nv. 31 – 60",
        "x": 156.6,
        "z": -10.7,
        "destMapId": 50,
        "destX": -434.3,
        "destZ": 299.2,
        "description": "Viaje directo hacia Isla del Olvido (Arena de Supervivencia)."
      },
      {
        "id": "p_50_2_50",
        "name": "Portal interno (Isla del Olvido)",
        "region": "Arena de Supervivencia",
        "levelRange": "Nv. 31 – 60",
        "x": -438.6,
        "z": 290.9,
        "destMapId": 50,
        "destX": 50.4,
        "destZ": -23.6,
        "description": "Viaje directo hacia Isla del Olvido (Arena de Supervivencia)."
      }
    ],
    "npcs": [
      {
        "id": "m50_npc_0_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -88.2,
        "z": 322.5,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_1_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -32.1,
        "z": 308.2,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_2_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -10.4,
        "z": 378.8,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_3_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 57.7,
        "z": 373.6,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_4_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 27.1,
        "z": 264.2,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_5_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -27.2,
        "z": 235.8,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      },
      {
        "id": "m50_npc_6_219",
        "name": "Silpa Noum",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -79.5,
        "z": 340.3,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Isla del Olvido."
      }
    ]
  },
  {
    "id": 51,
    "name": "Arena Gremial (Luz)",
    "region": "Isla de Entrenamiento Luz",
    "faction": "light",
    "kind": "field",
    "levelRange": "PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.36,
      0.48,
      0.6
    ],
    "bgm": "pvp",
    "spawnX": -22,
    "spawnZ": -172,
    "wpLight": [
      14,
      20
    ],
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_51_0_35",
        "name": "Regreso a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": -22.0,
        "z": -172.0,
        "destMapId": 35,
        "destX": 78,
        "destZ": -252,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m51_npc_0_195",
        "name": "Rosi Teison",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 22.7,
        "z": -162.0,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Luz)."
      },
      {
        "id": "m51_npc_1_203",
        "name": "Bukers Tellium",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -67.3,
        "z": -114.2,
        "facing": 3.16,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Luz)."
      },
      {
        "id": "m51_npc_2_204",
        "name": "Wanner Teikers",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -69.3,
        "z": -137.3,
        "facing": 1.58,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Luz)."
      },
      {
        "id": "m51_npc_3_38",
        "name": "Rein mistic",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -4.0,
        "z": -141.5,
        "facing": 3.14,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Luz)."
      },
      {
        "id": "m51_npc_4_37",
        "name": "Pridion Keiar",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -39.1,
        "z": -142.3,
        "facing": 3.14,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Luz)."
      },
      {
        "id": "m51_npc_5_35",
        "name": "Wein rigal",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 24.2,
        "z": -126.2,
        "facing": 4.73,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena Gremial (Luz), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m51_npc_6_5",
        "name": "Guía #5",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -21.4,
        "z": -85.5,
        "facing": 3.16,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena Gremial (Luz), viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 52,
    "name": "Arena Gremial (Furia)",
    "region": "Isla de Entrenamiento Furia",
    "faction": "fury",
    "kind": "field",
    "levelRange": "PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.28,
      0.28
    ],
    "bgm": "pvp",
    "spawnX": -27,
    "spawnZ": -172,
    "wpLight": null,
    "wpDark": [
      14,
      71
    ],
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_52_0_36",
        "name": "Regreso a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Ciudad",
        "x": -28.0,
        "z": -185.0,
        "destMapId": 36,
        "destX": 23,
        "destZ": -182,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      }
    ],
    "npcs": [
      {
        "id": "m52_npc_0_208",
        "name": "Uria Omenon",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -73.1,
        "z": -148.0,
        "facing": 3.14,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Furia)."
      },
      {
        "id": "m52_npc_1_214",
        "name": "Suizen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 12.0,
        "z": -120.9,
        "facing": 4.75,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Furia)."
      },
      {
        "id": "m52_npc_2_215",
        "name": "Tode Venzamin",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -81.4,
        "z": -117.8,
        "facing": 2.44,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Furia)."
      },
      {
        "id": "m52_npc_3_40",
        "name": "Opina",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -48.9,
        "z": -177.9,
        "facing": 1.19,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Furia)."
      },
      {
        "id": "m52_npc_4_43",
        "name": "Merlina en",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -7.7,
        "z": -177.9,
        "facing": 4.85,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Arena Gremial (Furia)."
      },
      {
        "id": "m52_npc_5_38",
        "name": "Elen Supilia",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 24.2,
        "z": -148.4,
        "facing": 4.73,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena Gremial (Furia), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m52_npc_6_28",
        "name": "Shed jei",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -29.4,
        "z": -81.5,
        "facing": 3.17,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena Gremial (Furia), viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m52_npc_7_6",
        "name": "Guía #6",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -29.5,
        "z": -144.1,
        "facing": 3.2,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Arena Gremial (Furia), viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 54,
    "name": "Antesala de Gremio",
    "region": "Salón Gremial Subterráneo",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "Gremio",
    "mapSize": 112,
    "hHalf": 56.0,
    "fogColor": [
      0.14,
      0.12,
      0.16
    ],
    "bgm": "city",
    "spawnX": 11.6,
    "spawnZ": -17.0,
    "wpLight": [
      16,
      22
    ],
    "wpDark": [
      16,
      68
    ],
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_54_0_2",
        "name": "Portal a Reikeuseu (Keolloseu)",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": 53.6,
        "z": -14.3,
        "destMapId": 2,
        "destX": 73.7,
        "destZ": -47.8,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      },
      {
        "id": "p_54_1_50",
        "name": "Portal a Isla del Olvido",
        "region": "Arena de Supervivencia",
        "levelRange": "1 – 80",
        "x": -0.3,
        "z": -14.0,
        "destMapId": 50,
        "destX": -4.2,
        "destZ": -413.6,
        "description": "Viaje directo hacia Isla del Olvido (Arena de Supervivencia)."
      },
      {
        "id": "p_54_2_52",
        "name": "Portal a Arena Gremial (Furia)",
        "region": "Isla de Entrenamiento Furia",
        "levelRange": "PvP",
        "x": -44.2,
        "z": -14.0,
        "destMapId": 52,
        "destX": -29.5,
        "destZ": -191.0,
        "description": "Viaje directo hacia Arena Gremial (Furia) (Isla de Entrenamiento Furia)."
      }
    ],
    "npcs": [
      {
        "id": "m54_npc_0_218",
        "name": "Zerhark Romeo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 22.2,
        "z": -13.7,
        "facing": 4.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Antesala de Gremio."
      },
      {
        "id": "m54_npc_1_216",
        "name": "Vine Willson",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -19.8,
        "z": -37.2,
        "facing": 1.55,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Antesala de Gremio."
      },
      {
        "id": "m54_npc_2_37",
        "name": "Treber Macerister",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -19.8,
        "z": 9.4,
        "facing": 1.59,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Antesala de Gremio, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 58,
    "name": "Cámara de Kimuraku",
    "region": "Mazmorra de Jefe · D-Water",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "50 – 65",
    "mapSize": 120,
    "hHalf": 60.0,
    "fogColor": [
      0.1,
      0.08,
      0.12
    ],
    "bgm": "dungeon",
    "spawnX": -38.6,
    "spawnZ": 8.1,
    "wpLight": [
      48,
      76
    ],
    "wpDark": [
      48,
      22
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_58_0_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -0.9,
        "z": -19.7,
        "destMapId": 0,
        "destX": 856.6,
        "destZ": -646.6,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_58_1_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -0.6,
        "z": 12.0,
        "destMapId": 0,
        "destX": -7.6,
        "destZ": -321.7,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_58_2_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -55.1,
        "z": -19.7,
        "destMapId": 0,
        "destX": -286.6,
        "destZ": -161.2,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      },
      {
        "id": "p_58_3_0",
        "name": "Portal a D-Water Borderland",
        "region": "Zona PvP Principal · Agua Profunda",
        "levelRange": "31 – 60 PvP",
        "x": -55.1,
        "z": 11.8,
        "destMapId": 0,
        "destX": -802.2,
        "destZ": 814.4,
        "description": "Viaje directo hacia D-Water Borderland (Zona PvP Principal · Agua Profunda)."
      }
    ],
    "npcs": []
  },
  {
    "id": 60,
    "name": "Estadio Mundial 2010",
    "region": "Coliseo de Eventos",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "Evento",
    "mapSize": 376,
    "hHalf": 188.0,
    "fogColor": [
      0.22,
      0.34,
      0.44
    ],
    "bgm": "pvp",
    "spawnX": -9.8,
    "spawnZ": -36.0,
    "wpLight": [
      22,
      52
    ],
    "wpDark": [
      58,
      68
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_60_0_35",
        "name": "Salida a Apulune",
        "region": "Capital de la Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -120.0,
        "destMapId": 35,
        "destX": 78,
        "destZ": -252,
        "description": "Viaje directo hacia Apulune (Capital de la Alianza de la Luz)."
      }
    ],
    "npcs": [
      {
        "id": "m60_npc_0_400",
        "name": "El Rey, William Typhon",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -0.5,
        "z": -103.1,
        "facing": 6.27,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_1_383",
        "name": "Karl",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 9.8,
        "z": -117.5,
        "facing": 0.0,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_2_77",
        "name": "Leon",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -9.3,
        "z": -117.0,
        "facing": 0.0,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_3_60",
        "name": "Cori",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -24.4,
        "z": -101.8,
        "facing": 0.04,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_4_429",
        "name": "Ignifer Greenwood",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 25.5,
        "z": -102.1,
        "facing": 6.28,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_5_511",
        "name": "Melisa selina",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 44.3,
        "z": -99.8,
        "facing": 5.53,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_6_82",
        "name": "Anar",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 61.9,
        "z": -90.6,
        "facing": 5.54,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_7_408",
        "name": "Iwendil",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -47.6,
        "z": -96.2,
        "facing": 0.01,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_8_70",
        "name": "Mónica Benet",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -66.7,
        "z": -85.1,
        "facing": 0.43,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m60_npc_9_349",
        "name": "Laius Bellum",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": -0.9,
        "z": 26.1,
        "facing": 3.14,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Estadio Mundial 2010, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 64,
    "name": "Oblivion Insula",
    "region": "Santuario de Jefes",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 80",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.36,
      0.3,
      0.42
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      68,
      66
    ],
    "wpDark": [
      70,
      20
    ],
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_64_0_47",
        "name": "Regreso a Stable Erde",
        "region": "Tierra Antigua Neutral",
        "levelRange": "50 – 65",
        "x": 280.6,
        "z": 340.8,
        "destMapId": 47,
        "destX": -479.1,
        "destZ": 506.6,
        "description": "Viaje directo hacia Stable Erde (Selva) (Tierra Antigua Neutral)."
      },
      {
        "id": "p_64_1_70",
        "name": "Paso a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "60 – 80 PvP",
        "x": -260.0,
        "z": -280.0,
        "destMapId": 70,
        "destX": -96.1,
        "destZ": 566.9,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      }
    ],
    "npcs": []
  },
  {
    "id": 68,
    "name": "Valdemar Regnum",
    "region": "Reino de la Luz · Ep.5",
    "faction": "light",
    "kind": "field",
    "levelRange": "55 – 70",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.3,
      0.4,
      0.52
    ],
    "bgm": "light",
    "spawnX": -769,
    "spawnZ": 731,
    "wpLight": [
      67,
      25
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_68_0_43",
        "name": "Portal a Skulleron",
        "region": "Reino de la Luz · Meseta",
        "levelRange": "45 – 60",
        "x": -782.3,
        "z": 752.2,
        "destMapId": 43,
        "destX": 219.6,
        "destZ": -847.7,
        "description": "Viaje directo hacia Skulleron (Reino de la Luz · Meseta)."
      },
      {
        "id": "p_68_1_70",
        "name": "Portal a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "Nv. 60 – 80",
        "x": -896.5,
        "z": -317.3,
        "destMapId": 70,
        "destX": 456.7,
        "destZ": -860.4,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      },
      {
        "id": "p_68_2_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": 789.7,
        "z": -842.9,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m68_npc_0_270",
        "name": "Brent Patiño",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -788.4,
        "z": 637.1,
        "facing": 1.51,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_1_271",
        "name": "Zenia Renzo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -745.6,
        "z": 631.1,
        "facing": 4.71,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_2_274",
        "name": "Laurenti",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 669.8,
        "z": -121.0,
        "facing": 4.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_3_275",
        "name": "Zarre",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 598.3,
        "z": 22.5,
        "facing": 4.33,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_4_280",
        "name": "Felipe Perugini",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 150.3,
        "z": 136.2,
        "facing": 5.72,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_5_281",
        "name": "Edrin McClark",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 142.0,
        "z": 155.1,
        "facing": 2.65,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_6_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 260.9,
        "z": 34.1,
        "facing": 4.16,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_7_283",
        "name": "Rod Strolu",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -847.6,
        "z": -362.2,
        "facing": 0.66,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_8_284",
        "name": "Guillermo Wingett",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -818.8,
        "z": -308.9,
        "facing": 1.55,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      },
      {
        "id": "m68_npc_9_278",
        "name": "Raquel Zimbu",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 349.7,
        "z": 629.4,
        "facing": 2.6,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Valdemar Regnum."
      }
    ]
  },
  {
    "id": 69,
    "name": "Palaion Regnum",
    "region": "Unión de la Furia · Ep.5",
    "faction": "fury",
    "kind": "field",
    "levelRange": "55 – 70",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.34,
      0.28,
      0.32
    ],
    "bgm": "fury",
    "spawnX": 721,
    "spawnZ": -839,
    "wpLight": null,
    "wpDark": [
      78,
      52
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_69_0_44",
        "name": "Portal a Astenes",
        "region": "Unión de la Furia · Cañón",
        "levelRange": "45 – 60",
        "x": 738.1,
        "z": -857.2,
        "destMapId": 44,
        "destX": 148.7,
        "destZ": 784.0,
        "description": "Viaje directo hacia Astenes (Unión de la Furia · Cañón)."
      },
      {
        "id": "p_69_1_70",
        "name": "Portal a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "Nv. 60 – 80",
        "x": -715.9,
        "z": 679.8,
        "destMapId": 70,
        "destX": -831.2,
        "destZ": -828.6,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      },
      {
        "id": "p_69_2_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -268.1,
        "z": 848.8,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m69_npc_0_253",
        "name": "Reinero Jubín",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 782.4,
        "z": -816.1,
        "facing": 4.73,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_1_256",
        "name": "Erina Probicio",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 763.0,
        "z": -787.9,
        "facing": 1.54,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_2_257",
        "name": "Katia Tímida",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -267.8,
        "z": -556.7,
        "facing": 5.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_3_258",
        "name": "Kunut Confero",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -216.8,
        "z": -546.6,
        "facing": 5.29,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_4_260",
        "name": "Brigitte Gailo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -281.5,
        "z": -568.4,
        "facing": 1.8,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_5_261",
        "name": "Habita",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -253.7,
        "z": 307.4,
        "facing": 0.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_6_263",
        "name": "Ini Sairén",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -154.2,
        "z": 388.7,
        "facing": 3.55,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_7_180",
        "name": "Banquero de la Furia",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -136.3,
        "z": 324.8,
        "facing": 5.24,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_8_266",
        "name": "Miriam Palaci",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 701.2,
        "z": 479.6,
        "facing": 3.16,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      },
      {
        "id": "m69_npc_9_60",
        "name": "Bianka Irena",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 753.5,
        "z": -841.0,
        "facing": 4.12,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Palaion Regnum."
      }
    ]
  },
  {
    "id": 70,
    "name": "Kanos Illium",
    "region": "Cráter Neutral PvP · Ep.5",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 80 PvP",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.36,
      0.32,
      0.38
    ],
    "bgm": "pvp",
    "spawnX": 0,
    "spawnZ": 0,
    "wpLight": [
      56,
      62
    ],
    "wpDark": [
      56,
      16
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_70_0_68",
        "name": "Portal a Valdemar Regnum",
        "region": "Reino de la Luz · Ep.5",
        "levelRange": "55 – 70",
        "x": 478.8,
        "z": -896.6,
        "destMapId": 68,
        "destX": -886.4,
        "destZ": -317.2,
        "description": "Viaje directo hacia Valdemar Regnum (Reino de la Luz · Ep.5)."
      },
      {
        "id": "p_70_1_69",
        "name": "Portal a Palaion Regnum",
        "region": "Unión de la Furia · Ep.5",
        "levelRange": "55 – 70",
        "x": -926.9,
        "z": -927.0,
        "destMapId": 69,
        "destX": -706.7,
        "destZ": 674.8,
        "description": "Viaje directo hacia Palaion Regnum (Unión de la Furia · Ep.5)."
      },
      {
        "id": "p_70_2_69",
        "name": "Portal a Palaion Regnum",
        "region": "Unión de la Furia · Ep.5",
        "levelRange": "55 – 70",
        "x": 455.7,
        "z": -911.8,
        "destMapId": 69,
        "destX": 866.3,
        "destZ": 795.7,
        "description": "Viaje directo hacia Palaion Regnum (Unión de la Furia · Ep.5)."
      },
      {
        "id": "p_70_3_68",
        "name": "Portal a Valdemar Regnum",
        "region": "Reino de la Luz · Ep.5",
        "levelRange": "55 – 70",
        "x": -909.6,
        "z": -843.7,
        "destMapId": 68,
        "destX": -877.6,
        "destZ": -777.8,
        "description": "Viaje directo hacia Valdemar Regnum (Reino de la Luz · Ep.5)."
      },
      {
        "id": "p_70_4_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -96.1,
        "z": 566.9,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      },
      {
        "id": "p_70_5_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -302.4,
        "z": -715.1,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      }
    ],
    "npcs": [
      {
        "id": "m70_npc_0_179",
        "name": "Banquero de la Luz",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 461.9,
        "z": -843.2,
        "facing": 4.01,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_1_292",
        "name": "Clarencio Druimos",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 422.1,
        "z": -835.6,
        "facing": 3.11,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_2_294",
        "name": "Paul Compton",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 463.3,
        "z": -883.4,
        "facing": 5.74,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_3_288",
        "name": "Lucas Malo",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -834.9,
        "z": -849.1,
        "facing": 5.24,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_4_289",
        "name": "Odelia",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -825.9,
        "z": -871.8,
        "facing": 5.52,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_5_290",
        "name": "Pablo Sion",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -855.8,
        "z": -801.6,
        "facing": 2.56,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Kanos Illium."
      },
      {
        "id": "m70_npc_6_68",
        "name": "PORTAL",
        "title": "[Guía y Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -891.1,
        "z": -900.4,
        "facing": 0.29,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Kanos Illium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m70_npc_7_38",
        "name": "Jud Leopold",
        "title": "[Enlace]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": -850.7,
        "z": -832.5,
        "facing": 1.12,
        "scale": 1.0,
        "role": "guide",
        "greeting": "Bienvenido a Kanos Illium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m70_npc_8_658",
        "name": "Comandante en Jefe Nubión",
        "title": "[Guardia]",
        "modelUrl": "/shaiya/npc_NPC_Cail_001.bin",
        "x": 468.2,
        "z": -862.7,
        "facing": 4.69,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Kanos Illium, viajero. Explora los portales y bestias de esta región."
      },
      {
        "id": "m70_npc_9_662",
        "name": "Arqueólogo Truda",
        "title": "[Misiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_007.bin",
        "x": 436.4,
        "z": -890.1,
        "facing": 6.17,
        "scale": 1.0,
        "role": "quest",
        "greeting": "Bienvenido a Kanos Illium, viajero. Explora los portales y bestias de esta región."
      }
    ]
  },
  {
    "id": 73,
    "name": "Santuario de Jqwust",
    "region": "Mazmorra · Kanos Illium",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 152,
    "hHalf": 76.0,
    "fogColor": [
      0.12,
      0.1,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": -4.9,
    "spawnZ": -20.2,
    "wpLight": [
      58,
      64
    ],
    "wpDark": [
      58,
      18
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_73_0_70",
        "name": "Portal a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "60 – 80 PvP",
        "x": -51.2,
        "z": -17.3,
        "destMapId": 70,
        "destX": 426.4,
        "destZ": -846.8,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      }
    ],
    "npcs": []
  },
  {
    "id": 75,
    "name": "Pantanasa",
    "region": "Tierras Sagradas Luz · Ep.6",
    "faction": "light",
    "kind": "field",
    "levelRange": "65 – 80",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.32,
      0.45,
      0.48
    ],
    "bgm": "light",
    "spawnX": 895,
    "spawnZ": 676,
    "wpLight": [
      18,
      86
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_75_0_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -696.6,
        "z": 813.2,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      },
      {
        "id": "p_75_1_47",
        "name": "Portal a Stable Erde (Selva)",
        "region": "Tierra Antigua Neutral",
        "levelRange": "50 – 65",
        "x": 939.8,
        "z": 766.5,
        "destMapId": 47,
        "destX": -520.7,
        "destZ": 495.1,
        "description": "Viaje directo hacia Stable Erde (Selva) (Tierra Antigua Neutral)."
      },
      {
        "id": "p_75_2_70",
        "name": "Portal a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "60 – 80 PvP",
        "x": 887.6,
        "z": 770.8,
        "destMapId": 70,
        "destX": -96.1,
        "destZ": 566.9,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      },
      {
        "id": "p_75_3_75",
        "name": "Portal interno (Pantanasa)",
        "region": "Tierras Sagradas Luz · Ep.6",
        "levelRange": "65 – 80",
        "x": 932.6,
        "z": 716.4,
        "destMapId": 75,
        "destX": 232.3,
        "destZ": -765.5,
        "description": "Viaje directo hacia Pantanasa (Tierras Sagradas Luz · Ep.6)."
      },
      {
        "id": "p_75_4_75",
        "name": "Portal interno (Pantanasa)",
        "region": "Tierras Sagradas Luz · Ep.6",
        "levelRange": "65 – 80",
        "x": 917.6,
        "z": 682.8,
        "destMapId": 75,
        "destX": 232.3,
        "destZ": -765.5,
        "description": "Viaje directo hacia Pantanasa (Tierras Sagradas Luz · Ep.6)."
      },
      {
        "id": "p_75_5_75",
        "name": "Portal interno (Pantanasa)",
        "region": "Tierras Sagradas Luz · Ep.6",
        "levelRange": "65 – 80",
        "x": 788.1,
        "z": 778.4,
        "destMapId": 75,
        "destX": 232.3,
        "destZ": -765.5,
        "description": "Viaje directo hacia Pantanasa (Tierras Sagradas Luz · Ep.6)."
      },
      {
        "id": "p_75_6_75",
        "name": "Portal interno (Pantanasa)",
        "region": "Tierras Sagradas Luz · Ep.6",
        "levelRange": "65 – 80",
        "x": 826.5,
        "z": 805.4,
        "destMapId": 75,
        "destX": 232.3,
        "destZ": -765.5,
        "description": "Viaje directo hacia Pantanasa (Tierras Sagradas Luz · Ep.6)."
      }
    ],
    "npcs": [
      {
        "id": "m75_npc_0_313",
        "name": "Schierke",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 637.4,
        "z": 777.8,
        "facing": 0.31,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_1_314",
        "name": "Irina",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 838.5,
        "z": 750.2,
        "facing": 3.81,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_2_315",
        "name": "Aranon Gilllert",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 846.7,
        "z": 729.5,
        "facing": 0.64,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_3_316",
        "name": "Adiel",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 878.5,
        "z": 724.5,
        "facing": 5.77,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_4_318",
        "name": "Tara Noel",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -61.4,
        "z": 597.1,
        "facing": 2.81,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_5_319",
        "name": "Orbi Tansen",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -26.3,
        "z": 601.7,
        "facing": 4.68,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_6_323",
        "name": "Aesius",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -879.4,
        "z": 663.7,
        "facing": 2.29,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_7_327",
        "name": "Emyle Alta",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 108.5,
        "z": -54.7,
        "facing": 0.06,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_8_331",
        "name": "Goralt Caff",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 455.2,
        "z": -561.4,
        "facing": 4.59,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      },
      {
        "id": "m75_npc_9_332",
        "name": "Willem Marden",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -192.5,
        "z": -344.8,
        "facing": 1.16,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Pantanasa."
      }
    ]
  },
  {
    "id": 76,
    "name": "Theodores",
    "region": "Tierras Oscuras Furia · Ep.6",
    "faction": "fury",
    "kind": "field",
    "levelRange": "65 – 80",
    "mapSize": 2048,
    "hHalf": 1024.0,
    "fogColor": [
      0.32,
      0.24,
      0.28
    ],
    "bgm": "fury",
    "spawnX": 798,
    "spawnZ": -764,
    "wpLight": null,
    "wpDark": [
      88,
      86
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_76_0_47",
        "name": "Portal a Stable Erde (Selva)",
        "region": "Tierra Antigua Neutral",
        "levelRange": "50 – 65",
        "x": 866.9,
        "z": -860.7,
        "destMapId": 47,
        "destX": 383.9,
        "destZ": -715.0,
        "description": "Viaje directo hacia Stable Erde (Selva) (Tierra Antigua Neutral)."
      },
      {
        "id": "p_76_1_73",
        "name": "Portal a Santuario de Jqwust",
        "region": "Mazmorra · Kanos Illium",
        "levelRange": "65 – 80",
        "x": -12.8,
        "z": 252.0,
        "destMapId": 73,
        "destX": -4.9,
        "destZ": -20.2,
        "description": "Viaje directo hacia Santuario de Jqwust (Mazmorra · Kanos Illium)."
      },
      {
        "id": "p_76_2_70",
        "name": "Portal a Kanos Illium",
        "region": "Cráter Neutral PvP · Ep.5",
        "levelRange": "60 – 80 PvP",
        "x": 859.3,
        "z": -876.7,
        "destMapId": 70,
        "destX": -302.4,
        "destZ": -715.1,
        "description": "Viaje directo hacia Kanos Illium (Cráter Neutral PvP · Ep.5)."
      },
      {
        "id": "p_76_3_76",
        "name": "Portal interno (Theodores)",
        "region": "Tierras Oscuras Furia · Ep.6",
        "levelRange": "65 – 80",
        "x": 259.4,
        "z": 127.8,
        "destMapId": 76,
        "destX": -143.6,
        "destZ": 483.8,
        "description": "Viaje directo hacia Theodores (Tierras Oscuras Furia · Ep.6)."
      },
      {
        "id": "p_76_4_76",
        "name": "Portal interno (Theodores)",
        "region": "Tierras Oscuras Furia · Ep.6",
        "levelRange": "65 – 80",
        "x": 330.0,
        "z": 201.5,
        "destMapId": 76,
        "destX": -143.6,
        "destZ": 483.8,
        "description": "Viaje directo hacia Theodores (Tierras Oscuras Furia · Ep.6)."
      },
      {
        "id": "p_76_5_76",
        "name": "Portal interno (Theodores)",
        "region": "Tierras Oscuras Furia · Ep.6",
        "levelRange": "65 – 80",
        "x": 400.4,
        "z": 126.9,
        "destMapId": 76,
        "destX": -143.6,
        "destZ": 483.8,
        "description": "Viaje directo hacia Theodores (Tierras Oscuras Furia · Ep.6)."
      },
      {
        "id": "p_76_6_76",
        "name": "Portal interno (Theodores)",
        "region": "Tierras Oscuras Furia · Ep.6",
        "levelRange": "65 – 80",
        "x": 329.6,
        "z": 44.1,
        "destMapId": 76,
        "destX": -143.6,
        "destZ": 483.8,
        "description": "Viaje directo hacia Theodores (Tierras Oscuras Furia · Ep.6)."
      }
    ],
    "npcs": [
      {
        "id": "m76_npc_0_336",
        "name": "Koury Zenos",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 834.9,
        "z": -838.4,
        "facing": 0.5,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_1_339",
        "name": "Alizan Vilmos",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 818.9,
        "z": -835.6,
        "facing": 5.86,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_2_340",
        "name": "Trisha Enkeith",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -381.1,
        "z": -503.4,
        "facing": 3.5,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_3_341",
        "name": "Kristiana",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -456.3,
        "z": -508.3,
        "facing": 2.61,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_4_342",
        "name": "Sheryl Meicon",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -426.8,
        "z": -496.2,
        "facing": 2.35,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_5_180",
        "name": "Banquero de la Furia",
        "title": "[Comerciante]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -405.9,
        "z": -546.7,
        "facing": 0.0,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_6_345",
        "name": "Arya Morse",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -297.7,
        "z": 3.8,
        "facing": 4.66,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_7_347",
        "name": "Croesus",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 286.4,
        "z": 113.6,
        "facing": 0.64,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_8_349",
        "name": "Demetri",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": 303.1,
        "z": 97.9,
        "facing": 0.63,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      },
      {
        "id": "m76_npc_9_351",
        "name": "Borgens",
        "title": "[Mercader]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -256.0,
        "z": 696.7,
        "facing": 2.78,
        "scale": 1.0,
        "role": "merchant",
        "greeting": "Suministros, armas y armaduras listas para las batallas de Theodores."
      }
    ]
  },
  {
    "id": 83,
    "name": "Ruinas de Cornwell 2F",
    "region": "Mazmorra Luz · Erina",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "12 – 24",
    "mapSize": 200,
    "hHalf": 100.0,
    "fogColor": [
      0.1,
      0.12,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": -56.1,
    "spawnZ": -3.2,
    "wpLight": [
      26,
      36
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_83_0_1",
        "name": "Portal a Erina (Bosque Ráfaga)",
        "region": "Reino de la Luz · Inicio",
        "levelRange": "1 – 20",
        "x": -57.3,
        "z": -94.9,
        "destMapId": 1,
        "destX": -801.0,
        "destZ": -406.0,
        "description": "Viaje directo hacia Erina (Bosque Ráfaga) (Reino de la Luz · Inicio)."
      }
    ],
    "npcs": []
  },
  {
    "id": 85,
    "name": "Caverna de Argon 2F",
    "region": "Mazmorra Furia · Reikeuseu",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "12 – 24",
    "mapSize": 200,
    "hHalf": 100.0,
    "fogColor": [
      0.12,
      0.09,
      0.14
    ],
    "bgm": "dungeon",
    "spawnX": -56.1,
    "spawnZ": -3.2,
    "wpLight": null,
    "wpDark": [
      68,
      46
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_85_0_2",
        "name": "Portal a Reikeuseu (Keolloseu)",
        "region": "Unión de la Furia · Inicio",
        "levelRange": "1 – 20",
        "x": -57.3,
        "z": -94.9,
        "destMapId": 2,
        "destX": -177.0,
        "destZ": 846.0,
        "description": "Viaje directo hacia Reikeuseu (Keolloseu) (Unión de la Furia · Inicio)."
      }
    ],
    "npcs": []
  },
  {
    "id": 90,
    "name": "Mansión Secreta",
    "region": "Residencia Especial",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "Especial",
    "mapSize": 128,
    "hHalf": 64.0,
    "fogColor": [
      0.14,
      0.11,
      0.14
    ],
    "bgm": "city",
    "spawnX": -52.6,
    "spawnZ": -47.0,
    "wpLight": [
      32,
      50
    ],
    "wpDark": [
      50,
      62
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_90_0_36",
        "name": "Salida a Iris",
        "region": "Capital de la Unión de la Furia",
        "levelRange": "Ciudad",
        "x": -46.6,
        "z": -47.0,
        "destMapId": 36,
        "destX": 23,
        "destZ": -182,
        "description": "Viaje directo hacia Iris (Capital de la Unión de la Furia)."
      }
    ],
    "npcs": []
  }
];

export const SHAIYA_MAPS_BY_ID: Record<number, ShaiyaMapConfig> = Object.fromEntries(
  SHAIYA_MAPS.map((m) => [m.id, m])
);
