// AUTO-GENERATED from authentic ProductList.sql (109 rows) & item.sql + Item.csv
export interface ProductBundleItem {
  itemId: number;
  type: number;
  typeId: number;
  name: string;
  qty: number;
  reqLevel: number;
  spriteSheet: string;
  spriteCell: number;
}

export interface ServerProductEntry {
  index: number;
  code: string;
  name: string;
  price: number;
  tab: 'Popular' | 'Essentials' | 'Buffs' | 'Packages' | 'Costumes' | 'Pets' | 'Wings' | 'Mounts';
  reqLevel: number;
  itemId: number;
  spriteSheet: string;
  spriteCell: number;
  bundleItems: ProductBundleItem[];
}

export const SERVER_PRODUCT_LIST: ServerProductEntry[] = [
  {
    "index": 0,
    "code": "TY1_0003",
    "name": "Píldora Pequeña Removedora",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 15,
    "itemId": 44213,
    "spriteSheet": "icon_somo",
    "spriteCell": 22,
    "bundleItems": [
      {
        "itemId": 44213,
        "type": 44,
        "typeId": 213,
        "name": "Píldora Pequeña Removedora",
        "qty": 255,
        "reqLevel": 15,
        "spriteSheet": "icon_somo",
        "spriteCell": 22
      }
    ]
  },
  {
    "index": 1,
    "code": "TY1_0011",
    "name": "Brebaje Tirofijo",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100010,
    "spriteSheet": "icon_somo2",
    "spriteCell": 37,
    "bundleItems": [
      {
        "itemId": 100010,
        "type": 100,
        "typeId": 10,
        "name": "Brebaje Tirofijo",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 37
      }
    ]
  },
  {
    "index": 2,
    "code": "TY1_0015",
    "name": "Brebaje Defensa XT",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100062,
    "spriteSheet": "icon_somo2",
    "spriteCell": 5,
    "bundleItems": [
      {
        "itemId": 100062,
        "type": 100,
        "typeId": 62,
        "name": "Brebaje de Defensa XT",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 5
      }
    ]
  },
  {
    "index": 3,
    "code": "TY1_0016",
    "name": "Brebaje Golpe Limpio XT",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100061,
    "spriteSheet": "icon_somo2",
    "spriteCell": 4,
    "bundleItems": [
      {
        "itemId": 100061,
        "type": 100,
        "typeId": 61,
        "name": "Brebaje Golpe Limpio XT",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 4
      }
    ]
  },
  {
    "index": 4,
    "code": "TY1_0004",
    "name": "Gran Píldora Removedora EX",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 30,
    "itemId": 44214,
    "spriteSheet": "icon_somo",
    "spriteCell": 23,
    "bundleItems": [
      {
        "itemId": 44214,
        "type": 44,
        "typeId": 214,
        "name": "Gran Píldora Removedora EXP",
        "qty": 255,
        "reqLevel": 30,
        "spriteSheet": "icon_somo",
        "spriteCell": 23
      }
    ]
  },
  {
    "index": 5,
    "code": "TY1_0012",
    "name": "Brebaje de Concentracin",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100013,
    "spriteSheet": "icon_somo2",
    "spriteCell": 34,
    "bundleItems": [
      {
        "itemId": 100013,
        "type": 100,
        "typeId": 13,
        "name": "Brebaje de Concentración",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 34
      }
    ]
  },
  {
    "index": 6,
    "code": "TY1_0009",
    "name": "Brebaje Maestría de Armas",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100009,
    "spriteSheet": "icon_somo2",
    "spriteCell": 33,
    "bundleItems": [
      {
        "itemId": 100009,
        "type": 100,
        "typeId": 9,
        "name": "Brejaje Maestroa de Armas",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 33
      }
    ]
  },
  {
    "index": 7,
    "code": "TY1_0014",
    "name": "Brebaje Hechicería XT",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100063,
    "spriteSheet": "icon_somo2",
    "spriteCell": 6,
    "bundleItems": [
      {
        "itemId": 100063,
        "type": 100,
        "typeId": 63,
        "name": "Brebaje de Hechiceroa XT",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 6
      }
    ]
  },
  {
    "index": 8,
    "code": "TY1_0013",
    "name": "Brebaje Francoatirador",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100011,
    "spriteSheet": "icon_somo2",
    "spriteCell": 35,
    "bundleItems": [
      {
        "itemId": 100011,
        "type": 100,
        "typeId": 11,
        "name": "Brebaje Francotirador",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 35
      }
    ]
  },
  {
    "index": 9,
    "code": "TY1_0010",
    "name": "Brebaje Veloz",
    "price": 0,
    "tab": "Popular",
    "reqLevel": 1,
    "itemId": 100008,
    "spriteSheet": "icon_somo2",
    "spriteCell": 32,
    "bundleItems": [
      {
        "itemId": 100008,
        "type": 100,
        "typeId": 8,
        "name": "Brebaje Veloz",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 32
      }
    ]
  },
  {
    "index": 10,
    "code": "TY1_0006",
    "name": "Martillo GM Enlazador",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100234,
    "spriteSheet": "icon_somo2",
    "spriteCell": 197,
    "bundleItems": [
      {
        "itemId": 100234,
        "type": 100,
        "typeId": 234,
        "name": "Martillo GM Enlazador",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 197
      }
    ]
  },
  {
    "index": 11,
    "code": "TY2_UP_0001",
    "name": "Runa de Recreacin",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 100171,
    "spriteSheet": "icon_somo2",
    "spriteCell": 137,
    "bundleItems": [
      {
        "itemId": 100171,
        "type": 100,
        "typeId": 171,
        "name": "Runa de Recreación",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 137
      }
    ]
  },
  {
    "index": 12,
    "code": "TY2_UP_0002",
    "name": "Lapisia Poderosa",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 95002,
    "spriteSheet": "icon_rapis",
    "spriteCell": 72,
    "bundleItems": [
      {
        "itemId": 95002,
        "type": 95,
        "typeId": 2,
        "name": "Lapisia Poderosa del Syeeric",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 72
      }
    ]
  },
  {
    "index": 13,
    "code": "TY2_UP_0003",
    "name": "Lapisia de Defensa",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 95007,
    "spriteSheet": "icon_rapis",
    "spriteCell": 73,
    "bundleItems": [
      {
        "itemId": 95007,
        "type": 95,
        "typeId": 7,
        "name": "Lapisia de Defensa de Syeeric",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 73
      }
    ]
  },
  {
    "index": 14,
    "code": "TY1_0008",
    "name": "Amuleto de Suerte",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100139,
    "spriteSheet": "icon_somo2",
    "spriteCell": 57,
    "bundleItems": [
      {
        "itemId": 100139,
        "type": 100,
        "typeId": 139,
        "name": "Amuleto de Suerte",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 57
      }
    ]
  },
  {
    "index": 15,
    "code": "TY1_0005",
    "name": "Martillo de Reparacin",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100066,
    "spriteSheet": "icon_somo2",
    "spriteCell": 56,
    "bundleItems": [
      {
        "itemId": 100066,
        "type": 100,
        "typeId": 66,
        "name": "Martillo Reparativo",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 56
      }
    ]
  },
  {
    "index": 16,
    "code": "TY1_0007",
    "name": "Martillo de Extraccin Grande",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100141,
    "spriteSheet": "icon_somo2",
    "spriteCell": 122,
    "bundleItems": [
      {
        "itemId": 100141,
        "type": 100,
        "typeId": 141,
        "name": "Martillo Extracción Grande",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 122
      }
    ]
  },
  {
    "index": 17,
    "code": "TY3_CS_0007",
    "name": "Pcima Etain",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100001,
    "spriteSheet": "icon_somo2",
    "spriteCell": 22,
    "bundleItems": [
      {
        "itemId": 100001,
        "type": 100,
        "typeId": 1,
        "name": "Pócima Etain",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 22
      }
    ]
  },
  {
    "index": 18,
    "code": "TY1_0002",
    "name": "Runa de Resurreccin (NT)",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100244,
    "spriteSheet": "icon_somo2",
    "spriteCell": 9,
    "bundleItems": [
      {
        "itemId": 100244,
        "type": 100,
        "typeId": 244,
        "name": "Runa de Resurreccion NT",
        "qty": 20,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 9
      }
    ]
  },
  {
    "index": 19,
    "code": "TY1_0001",
    "name": "Paquete 30 Días",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100077,
    "spriteSheet": "icon_somo2",
    "spriteCell": 72,
    "bundleItems": [
      {
        "itemId": 100077,
        "type": 100,
        "typeId": 77,
        "name": "Prevencion Drop de Artoculos",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 72
      },
      {
        "itemId": 100053,
        "type": 100,
        "typeId": 53,
        "name": "Prevencion Drop de Artoculo",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 18
      },
      {
        "itemId": 100048,
        "type": 100,
        "typeId": 48,
        "name": "Piedra Renueva Stats",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 13
      },
      {
        "itemId": 100043,
        "type": 100,
        "typeId": 43,
        "name": "Aumento EXP 30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 8
      },
      {
        "itemId": 100074,
        "type": 100,
        "typeId": 74,
        "name": "Amuleto Fonix Rojo",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 57
      },
      {
        "itemId": 100051,
        "type": 100,
        "typeId": 51,
        "name": "Resistente Eterna - 30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 16
      },
      {
        "itemId": 100072,
        "type": 100,
        "typeId": 72,
        "name": "Amuleto Dragón Azul",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 58
      }
    ]
  },
  {
    "index": 20,
    "code": "TY3_CS_0005",
    "name": "Pergamino Cambia Sexo",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100071,
    "spriteSheet": "icon_somo2",
    "spriteCell": 64,
    "bundleItems": [
      {
        "itemId": 100071,
        "type": 100,
        "typeId": 71,
        "name": "Pergamino Cambia Sexo",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 64
      }
    ]
  },
  {
    "index": 21,
    "code": "TY3_CS_0004",
    "name": "Pergamino Cambia Cara",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100070,
    "spriteSheet": "icon_somo2",
    "spriteCell": 63,
    "bundleItems": [
      {
        "itemId": 100070,
        "type": 100,
        "typeId": 70,
        "name": "Pergamino Cambia Apariencia",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 63
      }
    ]
  },
  {
    "index": 22,
    "code": "TY3_CS_0006",
    "name": "Runa Resucitadora de Amigo",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100067,
    "spriteSheet": "icon_somo2",
    "spriteCell": 74,
    "bundleItems": [
      {
        "itemId": 100067,
        "type": 100,
        "typeId": 67,
        "name": "Runa Resurreccion de Blanco",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 74
      }
    ]
  },
  {
    "index": 23,
    "code": "TY3_CS_0002",
    "name": "Runa Movimiento y Bodega",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100046,
    "spriteSheet": "icon_somo2",
    "spriteCell": 11,
    "bundleItems": [
      {
        "itemId": 100046,
        "type": 100,
        "typeId": 46,
        "name": "Runa Movimiento",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 11
      },
      {
        "itemId": 100045,
        "type": 100,
        "typeId": 45,
        "name": "Runa Congregadora de Alianzas",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 10
      },
      {
        "itemId": 100054,
        "type": 100,
        "typeId": 54,
        "name": "Runa de Acceso - Bodega",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 19
      }
    ]
  },
  {
    "index": 24,
    "code": "TY4_LP_0002",
    "name": "Lapis Sónico Nv.2 y flash2",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30107,
    "spriteSheet": "icon_rapis",
    "spriteCell": 19,
    "bundleItems": [
      {
        "itemId": 30107,
        "type": 30,
        "typeId": 107,
        "name": "Lapis Sónico Lv2",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 19
      },
      {
        "itemId": 30066,
        "type": 30,
        "typeId": 66,
        "name": "Lapis Veloz Max",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 9
      }
    ]
  },
  {
    "index": 25,
    "code": "TY4_LP_0004",
    "name": "Lapices acc ,abs ,cascos",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30240,
    "spriteSheet": "icon_rapis",
    "spriteCell": 69,
    "bundleItems": [
      {
        "itemId": 30240,
        "type": 30,
        "typeId": 240,
        "name": "Lapis Absorcion Lv4",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 69
      },
      {
        "itemId": 30241,
        "type": 30,
        "typeId": 241,
        "name": "Lapis Absorcion Lv5",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 69
      },
      {
        "itemId": 30242,
        "type": 30,
        "typeId": 242,
        "name": "Lapis Absorcion Lv6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 69
      },
      {
        "itemId": 30200,
        "type": 30,
        "typeId": 200,
        "name": "Lapis Adio",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 3
      },
      {
        "itemId": 30201,
        "type": 30,
        "typeId": 201,
        "name": "Lapis Roser",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 5
      },
      {
        "itemId": 30202,
        "type": 30,
        "typeId": 202,
        "name": "Lapis Rosers",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 5
      },
      {
        "itemId": 30227,
        "type": 30,
        "typeId": 227,
        "name": "Lapis Casco STR",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 0
      },
      {
        "itemId": 30228,
        "type": 30,
        "typeId": 228,
        "name": "Lapis Casco DEX",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 4
      },
      {
        "itemId": 30229,
        "type": 30,
        "typeId": 229,
        "name": "Lapis Casco REC",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 1
      },
      {
        "itemId": 30230,
        "type": 30,
        "typeId": 230,
        "name": "Lapis Casco INT",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 2
      },
      {
        "itemId": 30231,
        "type": 30,
        "typeId": 231,
        "name": "Lapis Casco WIS",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 3
      },
      {
        "itemId": 30232,
        "type": 30,
        "typeId": 232,
        "name": "Lapis Casco LUC",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 5
      },
      {
        "itemId": 30191,
        "type": 30,
        "typeId": 191,
        "name": "Lapis Rasyo",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 0
      },
      {
        "itemId": 30192,
        "type": 30,
        "typeId": 192,
        "name": "Lapis Rasio",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 0
      },
      {
        "itemId": 30193,
        "type": 30,
        "typeId": 193,
        "name": "Lapis Engalanado",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 4
      },
      {
        "itemId": 30194,
        "type": 30,
        "typeId": 194,
        "name": "Lapis Engalanado",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 4
      },
      {
        "itemId": 30195,
        "type": 30,
        "typeId": 195,
        "name": "Lapis Accion",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 1
      },
      {
        "itemId": 30196,
        "type": 30,
        "typeId": 196,
        "name": "Lapis Loact",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 1
      },
      {
        "itemId": 30197,
        "type": 30,
        "typeId": 197,
        "name": "Lapis Sepultador",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 2
      },
      {
        "itemId": 30198,
        "type": 30,
        "typeId": 198,
        "name": "Lapis Interser",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 2
      },
      {
        "itemId": 30199,
        "type": 30,
        "typeId": 199,
        "name": "Lapis Adi",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 3
      }
    ]
  },
  {
    "index": 26,
    "code": "TY4_LP_0005",
    "name": "Lapis Mistico Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30020,
    "spriteSheet": "icon_rapis",
    "spriteCell": 114,
    "bundleItems": [
      {
        "itemId": 30020,
        "type": 30,
        "typeId": 20,
        "name": "Lapis Mostico LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 114
      }
    ]
  },
  {
    "index": 27,
    "code": "TY4_LP_0006",
    "name": "Lapis Astucia Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30034,
    "spriteSheet": "icon_rapis",
    "spriteCell": 116,
    "bundleItems": [
      {
        "itemId": 30034,
        "type": 30,
        "typeId": 34,
        "name": "Lapis de Astucia LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 116
      }
    ]
  },
  {
    "index": 28,
    "code": "TY4_LP_0007",
    "name": "Lapis Artesanal Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30006,
    "spriteSheet": "icon_rapis",
    "spriteCell": 112,
    "bundleItems": [
      {
        "itemId": 30006,
        "type": 30,
        "typeId": 6,
        "name": "Lapis Artesanal LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 112
      }
    ]
  },
  {
    "index": 29,
    "code": "TY4_LP_0008",
    "name": "Lapis Fortuna Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30041,
    "spriteSheet": "icon_rapis",
    "spriteCell": 117,
    "bundleItems": [
      {
        "itemId": 30041,
        "type": 30,
        "typeId": 41,
        "name": "Lapis de Fortuna LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 117
      }
    ]
  },
  {
    "index": 30,
    "code": "TY4_LP_0009",
    "name": "Lapis Sabio Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30027,
    "spriteSheet": "icon_rapis",
    "spriteCell": 115,
    "bundleItems": [
      {
        "itemId": 30027,
        "type": 30,
        "typeId": 27,
        "name": "Lapis Sabiduroa LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 115
      }
    ]
  },
  {
    "index": 31,
    "code": "TY4_LP_0010",
    "name": "Lapis Seguro Nv.6",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30013,
    "spriteSheet": "icon_rapis",
    "spriteCell": 113,
    "bundleItems": [
      {
        "itemId": 30013,
        "type": 30,
        "typeId": 13,
        "name": "Lapis Seguro LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 113
      }
    ]
  },
  {
    "index": 32,
    "code": "TY4_LP_0011",
    "name": "Lapices hp,mp,sp y raros",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30237,
    "spriteSheet": "icon_rapis",
    "spriteCell": 82,
    "bundleItems": [
      {
        "itemId": 30237,
        "type": 30,
        "typeId": 237,
        "name": "Lapis Estrella",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 82
      },
      {
        "itemId": 30238,
        "type": 30,
        "typeId": 238,
        "name": "Lapis Corazon",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 83
      },
      {
        "itemId": 30239,
        "type": 30,
        "typeId": 239,
        "name": "Lapis Puro",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 84
      },
      {
        "itemId": 30048,
        "type": 30,
        "typeId": 48,
        "name": "Lapis Vida LV6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 6
      },
      {
        "itemId": 30049,
        "type": 30,
        "typeId": 49,
        "name": "Lapis Vida Max",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 6
      },
      {
        "itemId": 30055,
        "type": 30,
        "typeId": 55,
        "name": "Lapis Resistente LV6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 7
      },
      {
        "itemId": 30056,
        "type": 30,
        "typeId": 56,
        "name": "Lapis Resistente Max",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 7
      },
      {
        "itemId": 30062,
        "type": 30,
        "typeId": 62,
        "name": "Lapis Mental LV6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 8
      },
      {
        "itemId": 30076,
        "type": 30,
        "typeId": 76,
        "name": "Lapis Resistente LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 118
      },
      {
        "itemId": 30077,
        "type": 30,
        "typeId": 77,
        "name": "Lapis Resistente Max",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 118
      },
      {
        "itemId": 30081,
        "type": 30,
        "typeId": 81,
        "name": "Lapis de Ataque LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 15
      },
      {
        "itemId": 30082,
        "type": 30,
        "typeId": 82,
        "name": "Lapis de Ataque Max",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 15
      },
      {
        "itemId": 30088,
        "type": 30,
        "typeId": 88,
        "name": "Lapis Engaoo LV6",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 16
      },
      {
        "itemId": 30089,
        "type": 30,
        "typeId": 89,
        "name": "Lapis Engaoo Max",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 16
      },
      {
        "itemId": 30095,
        "type": 30,
        "typeId": 95,
        "name": "Lapis Prohibitivo LV6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 17
      },
      {
        "itemId": 30096,
        "type": 30,
        "typeId": 96,
        "name": "Lapis Prohibitivo Max",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 17
      },
      {
        "itemId": 30104,
        "type": 30,
        "typeId": 104,
        "name": "Lapis Ingenio LV6",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 18
      },
      {
        "itemId": 30105,
        "type": 30,
        "typeId": 105,
        "name": "Lapis Ingenio Max",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 18
      }
    ]
  },
  {
    "index": 33,
    "code": "TY4_LP_0012",
    "name": "lapices lvl 7 no disponibles para el ep",
    "price": 1000000,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30007,
    "spriteSheet": "icon_rapis",
    "spriteCell": 112,
    "bundleItems": [
      {
        "itemId": 30007,
        "type": 30,
        "typeId": 7,
        "name": "Lapis Artesanal LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 112
      },
      {
        "itemId": 30014,
        "type": 30,
        "typeId": 14,
        "name": "Lapis Seguro LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 113
      },
      {
        "itemId": 30021,
        "type": 30,
        "typeId": 21,
        "name": "Lapis Mostico LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 114
      },
      {
        "itemId": 30028,
        "type": 30,
        "typeId": 28,
        "name": "Lapis Sabiduroa LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 115
      },
      {
        "itemId": 30035,
        "type": 30,
        "typeId": 35,
        "name": "Lapis de Astucia LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 116
      },
      {
        "itemId": 30042,
        "type": 30,
        "typeId": 42,
        "name": "Lapis de Fortuna LV7",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 117
      },
      {
        "itemId": 30124,
        "type": 30,
        "typeId": 124,
        "name": "Lapis Artesanal LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 112
      },
      {
        "itemId": 30125,
        "type": 30,
        "typeId": 125,
        "name": "Lapis Seguro LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 113
      },
      {
        "itemId": 30126,
        "type": 30,
        "typeId": 126,
        "name": "Lapis Mostico LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 114
      },
      {
        "itemId": 30127,
        "type": 30,
        "typeId": 127,
        "name": "Lapis Sabiduroa LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 115
      },
      {
        "itemId": 30128,
        "type": 30,
        "typeId": 128,
        "name": "Lapis Astuto LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 116
      },
      {
        "itemId": 30129,
        "type": 30,
        "typeId": 129,
        "name": "Lapis Fortuna LV8",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 117
      },
      {
        "itemId": 30246,
        "type": 30,
        "typeId": 246,
        "name": "Lapis Fuerza Corazon",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 32
      },
      {
        "itemId": 30247,
        "type": 30,
        "typeId": 247,
        "name": "Lapis Fortificado",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 33
      },
      {
        "itemId": 30248,
        "type": 30,
        "typeId": 248,
        "name": "Lapis Fuerza Hechicera",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 34
      }
    ]
  },
  {
    "index": 34,
    "code": "TY4_LP_0013",
    "name": "Lapis Mistico Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30019,
    "spriteSheet": "icon_rapis",
    "spriteCell": 114,
    "bundleItems": [
      {
        "itemId": 30019,
        "type": 30,
        "typeId": 19,
        "name": "Lapis Mostico LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 114
      }
    ]
  },
  {
    "index": 35,
    "code": "TY4_LP_0014",
    "name": "Lapis Astucia Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30033,
    "spriteSheet": "icon_rapis",
    "spriteCell": 116,
    "bundleItems": [
      {
        "itemId": 30033,
        "type": 30,
        "typeId": 33,
        "name": "Lapis de Astucia LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 116
      }
    ]
  },
  {
    "index": 36,
    "code": "TY4_LP_0015",
    "name": "Lapis Artesanal Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30005,
    "spriteSheet": "icon_rapis",
    "spriteCell": 112,
    "bundleItems": [
      {
        "itemId": 30005,
        "type": 30,
        "typeId": 5,
        "name": "Lapis Artesanal LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 112
      }
    ]
  },
  {
    "index": 37,
    "code": "TY4_LP_0016",
    "name": "Lapis Fortuna Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30040,
    "spriteSheet": "icon_rapis",
    "spriteCell": 117,
    "bundleItems": [
      {
        "itemId": 30040,
        "type": 30,
        "typeId": 40,
        "name": "Lapis de Fortuna LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 117
      }
    ]
  },
  {
    "index": 38,
    "code": "TY4_LP_0017",
    "name": "Lapis Sabio Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30026,
    "spriteSheet": "icon_rapis",
    "spriteCell": 115,
    "bundleItems": [
      {
        "itemId": 30026,
        "type": 30,
        "typeId": 26,
        "name": "Lapis Sabiduroa LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 115
      }
    ]
  },
  {
    "index": 39,
    "code": "TY4_LP_0018",
    "name": "Lapis Seguro Nv.5",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30012,
    "spriteSheet": "icon_rapis",
    "spriteCell": 113,
    "bundleItems": [
      {
        "itemId": 30012,
        "type": 30,
        "typeId": 12,
        "name": "Lapis Seguro LV5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 113
      }
    ]
  },
  {
    "index": 40,
    "code": "TY4_LP_0019",
    "name": "Lapis Abrazador",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30181,
    "spriteSheet": "icon_rapis",
    "spriteCell": 64,
    "bundleItems": [
      {
        "itemId": 30181,
        "type": 30,
        "typeId": 181,
        "name": "Lapis Abrasador Lv2",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 64
      }
    ]
  },
  {
    "index": 41,
    "code": "TY4_LP_0020",
    "name": "Lapis Tempestad",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30184,
    "spriteSheet": "icon_rapis",
    "spriteCell": 67,
    "bundleItems": [
      {
        "itemId": 30184,
        "type": 30,
        "typeId": 184,
        "name": "Lapis Tempestad Lv2",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 67
      }
    ]
  },
  {
    "index": 42,
    "code": "TY4_LP_0021",
    "name": "Lapis Temor al Agua",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30182,
    "spriteSheet": "icon_rapis",
    "spriteCell": 65,
    "bundleItems": [
      {
        "itemId": 30182,
        "type": 30,
        "typeId": 182,
        "name": "Lapis Temor al Agua Lv2",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 65
      }
    ]
  },
  {
    "index": 43,
    "code": "TY4_LP_0022",
    "name": "Lapis Terremoto",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30183,
    "spriteSheet": "icon_rapis",
    "spriteCell": 66,
    "bundleItems": [
      {
        "itemId": 30183,
        "type": 30,
        "typeId": 183,
        "name": "Lapis Terremoto Lv2",
        "qty": 255,
        "reqLevel": 1,
        "spriteSheet": "icon_rapis",
        "spriteCell": 66
      }
    ]
  },
  {
    "index": 44,
    "code": "TY4_LP_0023",
    "name": "Lapis Luz Ardiente",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30185,
    "spriteSheet": "icon_rapis",
    "spriteCell": 64,
    "bundleItems": [
      {
        "itemId": 30185,
        "type": 30,
        "typeId": 185,
        "name": "Lapis Luz Ardiente Lv2",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 64
      }
    ]
  },
  {
    "index": 45,
    "code": "TY4_LP_0024",
    "name": "Lapis Luz Acuosa",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30186,
    "spriteSheet": "icon_rapis",
    "spriteCell": 65,
    "bundleItems": [
      {
        "itemId": 30186,
        "type": 30,
        "typeId": 186,
        "name": "Lapis Luz Acuosa Lv2",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 65
      }
    ]
  },
  {
    "index": 46,
    "code": "TY4_LP_0025",
    "name": "Lapis Tormenta",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30188,
    "spriteSheet": "icon_rapis",
    "spriteCell": 67,
    "bundleItems": [
      {
        "itemId": 30188,
        "type": 30,
        "typeId": 188,
        "name": "Lapis Tormenta Lv2",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 67
      }
    ]
  },
  {
    "index": 47,
    "code": "TY4_LP_0026",
    "name": "Lapis Pnico Terrestre",
    "price": 0,
    "tab": "Packages",
    "reqLevel": 1,
    "itemId": 30187,
    "spriteSheet": "icon_rapis",
    "spriteCell": 66,
    "bundleItems": [
      {
        "itemId": 30187,
        "type": 30,
        "typeId": 187,
        "name": "Lapis Ponico Terrestre Lv2",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_rapis",
        "spriteCell": 66
      }
    ]
  },
  {
    "index": 48,
    "code": "TY5_EP_FU15_01",
    "name": "Set Completo Bombardeo Ven",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 31172,
    "spriteSheet": "31",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 31172,
        "type": 31,
        "typeId": 172,
        "name": "Casquete Metron",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "31",
        "spriteCell": 14
      },
      {
        "itemId": 33175,
        "type": 33,
        "typeId": 175,
        "name": "Medias Bombardeo veneracion",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "33",
        "spriteCell": 7
      },
      {
        "itemId": 32175,
        "type": 32,
        "typeId": 175,
        "name": "Protector Bombardeo  veneracion Adamas",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "32",
        "spriteCell": 10
      },
      {
        "itemId": 35175,
        "type": 35,
        "typeId": 175,
        "name": "Guantes Bombardeo veneracion",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "35",
        "spriteCell": 5
      },
      {
        "itemId": 36175,
        "type": 36,
        "typeId": 175,
        "name": "Zapatos Bombardeo veneracion",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "36",
        "spriteCell": 6
      }
    ]
  },
  {
    "index": 49,
    "code": "TY5_EP_FU15_02",
    "name": "Set Completo Brutal Venera",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 31085,
    "spriteSheet": "31",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 31085,
        "type": 31,
        "typeId": 85,
        "name": "Casquete Pellejo",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "31",
        "spriteCell": 14
      },
      {
        "itemId": 33090,
        "type": 33,
        "typeId": 90,
        "name": "Medias Brutal veneracion",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "33",
        "spriteCell": 6
      },
      {
        "itemId": 32090,
        "type": 32,
        "typeId": 90,
        "name": "Protector Brutal veneracion",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "32",
        "spriteCell": 9
      },
      {
        "itemId": 35090,
        "type": 35,
        "typeId": 90,
        "name": "Guantes Brutal veneracion",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "35",
        "spriteCell": 4
      },
      {
        "itemId": 36090,
        "type": 36,
        "typeId": 90,
        "name": "Zapatos Brutal veneracion",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "36",
        "spriteCell": 5
      }
    ]
  },
  {
    "index": 50,
    "code": "TY5_EP_LI15_01",
    "name": "Set Completo Cuero Venerac",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 16085,
    "spriteSheet": "16",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 16085,
        "type": 16,
        "typeId": 85,
        "name": "Casco Cuero Duro",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "16",
        "spriteCell": 14
      },
      {
        "itemId": 21090,
        "type": 21,
        "typeId": 90,
        "name": "Botas Cuero veneracion",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "21",
        "spriteCell": 5
      },
      {
        "itemId": 17090,
        "type": 17,
        "typeId": 90,
        "name": "Armadura Cuero veneracion",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "17",
        "spriteCell": 9
      },
      {
        "itemId": 18090,
        "type": 18,
        "typeId": 90,
        "name": "Pantalon de Cuero veneracion",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "18",
        "spriteCell": 6
      },
      {
        "itemId": 20090,
        "type": 20,
        "typeId": 90,
        "name": "Guantaletes Cuero veneracion",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "20",
        "spriteCell": 4
      }
    ]
  },
  {
    "index": 51,
    "code": "TY5_EP_LI15_02",
    "name": "Set Completo Dendrón Vener",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 16172,
    "spriteSheet": "16",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 16172,
        "type": 16,
        "typeId": 172,
        "name": "Casco Quine",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "16",
        "spriteCell": 14
      },
      {
        "itemId": 21175,
        "type": 21,
        "typeId": 175,
        "name": "Botas Dendrón veneracion",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "21",
        "spriteCell": 6
      },
      {
        "itemId": 17175,
        "type": 17,
        "typeId": 175,
        "name": "Armadura Dendrón veneracion",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "17",
        "spriteCell": 10
      },
      {
        "itemId": 18175,
        "type": 18,
        "typeId": 175,
        "name": "Pantalon Dendrón veneracion",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "18",
        "spriteCell": 7
      },
      {
        "itemId": 20175,
        "type": 20,
        "typeId": 175,
        "name": "Guantaletes Dendrón  veneracion Adamas",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "20",
        "spriteCell": 5
      }
    ]
  },
  {
    "index": 52,
    "code": "TY5_EP_LI15_03",
    "name": "Set Completo Bronze Venera",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 16002,
    "spriteSheet": "16",
    "spriteCell": 15,
    "bundleItems": [
      {
        "itemId": 16002,
        "type": 16,
        "typeId": 2,
        "name": "Casco Metal",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "16",
        "spriteCell": 15
      },
      {
        "itemId": 21005,
        "type": 21,
        "typeId": 5,
        "name": "Botas Bronce veneracion",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "21",
        "spriteCell": 7
      },
      {
        "itemId": 17005,
        "type": 17,
        "typeId": 5,
        "name": "Armadura de Bronce veneracion",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "17",
        "spriteCell": 11
      },
      {
        "itemId": 18005,
        "type": 18,
        "typeId": 5,
        "name": "Pantalon de Bronce veneracion",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "18",
        "spriteCell": 8
      },
      {
        "itemId": 20005,
        "type": 20,
        "typeId": 5,
        "name": "Guantaletes de Bronce  veneracion",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "20",
        "spriteCell": 6
      }
    ]
  },
  {
    "index": 53,
    "code": "TY5_EP_FU15_03",
    "name": "Set Completo Cadena de Ace",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 15,
    "itemId": 31002,
    "spriteSheet": "31",
    "spriteCell": 15,
    "bundleItems": [
      {
        "itemId": 31002,
        "type": 31,
        "typeId": 2,
        "name": "Casquete Escamas",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "31",
        "spriteCell": 15
      },
      {
        "itemId": 33005,
        "type": 33,
        "typeId": 5,
        "name": "Medias Cadena de Acero VeNovato",
        "qty": 1,
        "reqLevel": 10,
        "spriteSheet": "33",
        "spriteCell": 8
      },
      {
        "itemId": 32005,
        "type": 32,
        "typeId": 5,
        "name": "Protector Cadena de Acero",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "32",
        "spriteCell": 11
      },
      {
        "itemId": 35005,
        "type": 35,
        "typeId": 5,
        "name": "Guantes Cadena de Acerovene",
        "qty": 1,
        "reqLevel": 8,
        "spriteSheet": "35",
        "spriteCell": 6
      },
      {
        "itemId": 36005,
        "type": 36,
        "typeId": 5,
        "name": "Zapatos Cadena de Acerovene",
        "qty": 1,
        "reqLevel": 9,
        "spriteSheet": "36",
        "spriteCell": 7
      }
    ]
  },
  {
    "index": 54,
    "code": "TY5_EP_LI30_01",
    "name": "Set Completo Enchapada Leg",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 16020,
    "spriteSheet": "16",
    "spriteCell": 29,
    "bundleItems": [
      {
        "itemId": 16020,
        "type": 16,
        "typeId": 20,
        "name": "Casco Espejismo Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "16",
        "spriteCell": 29
      },
      {
        "itemId": 21015,
        "type": 21,
        "typeId": 15,
        "name": "Botas Enchapadas Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "21",
        "spriteCell": 19
      },
      {
        "itemId": 17015,
        "type": 17,
        "typeId": 15,
        "name": "Armadura Enchapada Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "17",
        "spriteCell": 19
      },
      {
        "itemId": 18015,
        "type": 18,
        "typeId": 15,
        "name": "Pantalon Enchapado Legendario",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "18",
        "spriteCell": 19
      },
      {
        "itemId": 20015,
        "type": 20,
        "typeId": 15,
        "name": "Guantaletes Enchapado Lege",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "20",
        "spriteCell": 9
      }
    ]
  },
  {
    "index": 55,
    "code": "TY5_EP_FU30_01",
    "name": "Set Completo Opaco Legenda",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 31190,
    "spriteSheet": "31",
    "spriteCell": 28,
    "bundleItems": [
      {
        "itemId": 31190,
        "type": 31,
        "typeId": 190,
        "name": "Casquete Morcela Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "31",
        "spriteCell": 28
      },
      {
        "itemId": 33185,
        "type": 33,
        "typeId": 185,
        "name": "Medias Opaco Legendario",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "33",
        "spriteCell": 21
      },
      {
        "itemId": 32185,
        "type": 32,
        "typeId": 185,
        "name": "Protector Opaco Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "32",
        "spriteCell": 21
      },
      {
        "itemId": 35185,
        "type": 35,
        "typeId": 185,
        "name": "Guantes Opaco Legendario",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "35",
        "spriteCell": 21
      },
      {
        "itemId": 36185,
        "type": 36,
        "typeId": 185,
        "name": "Zapatos Opaco Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "36",
        "spriteCell": 21
      }
    ]
  },
  {
    "index": 56,
    "code": "TY5_EP_FU30_02",
    "name": "Set Completo Lusco Legenda",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 31105,
    "spriteSheet": "31",
    "spriteCell": 27,
    "bundleItems": [
      {
        "itemId": 31105,
        "type": 31,
        "typeId": 105,
        "name": "Casquete Terron Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "31",
        "spriteCell": 27
      },
      {
        "itemId": 33100,
        "type": 33,
        "typeId": 100,
        "name": "Medias Lusco Legendario",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "33",
        "spriteCell": 20
      },
      {
        "itemId": 32100,
        "type": 32,
        "typeId": 100,
        "name": "Protector Lusco Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "32",
        "spriteCell": 20
      },
      {
        "itemId": 35100,
        "type": 35,
        "typeId": 100,
        "name": "Guantes Lusco Legendario",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "35",
        "spriteCell": 20
      },
      {
        "itemId": 36100,
        "type": 36,
        "typeId": 100,
        "name": "Zapatos Lusco Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "36",
        "spriteCell": 20
      }
    ]
  },
  {
    "index": 57,
    "code": "TY5_EP_FU30_03",
    "name": "Set Completo Axo Legendari",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 31020,
    "spriteSheet": "31",
    "spriteCell": 29,
    "bundleItems": [
      {
        "itemId": 31020,
        "type": 31,
        "typeId": 20,
        "name": "Casquete Anga Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "31",
        "spriteCell": 29
      },
      {
        "itemId": 33015,
        "type": 33,
        "typeId": 15,
        "name": "Medias Axo Legendario",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "33",
        "spriteCell": 19
      },
      {
        "itemId": 32015,
        "type": 32,
        "typeId": 15,
        "name": "Protector Axo Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "32",
        "spriteCell": 19
      },
      {
        "itemId": 35015,
        "type": 35,
        "typeId": 15,
        "name": "Guantes Axo Legendario",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "35",
        "spriteCell": 19
      },
      {
        "itemId": 36015,
        "type": 36,
        "typeId": 15,
        "name": "Zapatos Axo Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "36",
        "spriteCell": 19
      }
    ]
  },
  {
    "index": 58,
    "code": "TY5_EP_LI30_02",
    "name": "Set CompletoTathar Legenda",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 16190,
    "spriteSheet": "16",
    "spriteCell": 28,
    "bundleItems": [
      {
        "itemId": 16190,
        "type": 16,
        "typeId": 190,
        "name": "Casco Loxe Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "16",
        "spriteCell": 28
      },
      {
        "itemId": 21185,
        "type": 21,
        "typeId": 185,
        "name": "Botas Totara Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "21",
        "spriteCell": 21
      },
      {
        "itemId": 17185,
        "type": 17,
        "typeId": 185,
        "name": "Armadura Totara Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "17",
        "spriteCell": 21
      },
      {
        "itemId": 18185,
        "type": 18,
        "typeId": 185,
        "name": "Pantalon Totara Atroz Lege",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "18",
        "spriteCell": 11
      },
      {
        "itemId": 20185,
        "type": 20,
        "typeId": 185,
        "name": "Guantaletes Totara Legendario",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "20",
        "spriteCell": 21
      }
    ]
  },
  {
    "index": 59,
    "code": "TY5_EP_LI30_03",
    "name": "Set Completo Terra Legenda",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 30,
    "itemId": 16105,
    "spriteSheet": "16",
    "spriteCell": 27,
    "bundleItems": [
      {
        "itemId": 16105,
        "type": 16,
        "typeId": 105,
        "name": "Casco Unicornio Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "16",
        "spriteCell": 27
      },
      {
        "itemId": 21100,
        "type": 21,
        "typeId": 100,
        "name": "Botas Terra Legendario",
        "qty": 1,
        "reqLevel": 23,
        "spriteSheet": "21",
        "spriteCell": 20
      },
      {
        "itemId": 17100,
        "type": 17,
        "typeId": 100,
        "name": "Armadura Terra Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "17",
        "spriteCell": 20
      },
      {
        "itemId": 18100,
        "type": 18,
        "typeId": 100,
        "name": "Pantalon Terra Legendario",
        "qty": 1,
        "reqLevel": 24,
        "spriteSheet": "18",
        "spriteCell": 20
      },
      {
        "itemId": 20100,
        "type": 20,
        "typeId": 100,
        "name": "Guantaletes Terra Legendario",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "20",
        "spriteCell": 20
      }
    ]
  },
  {
    "index": 60,
    "code": "TY5_EP_LI60_01",
    "name": "Set Completo Legendario No",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 16041,
    "spriteSheet": "16",
    "spriteCell": 54,
    "bundleItems": [
      {
        "itemId": 16041,
        "type": 16,
        "typeId": 41,
        "name": "Casco NorteDiurno",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "16",
        "spriteCell": 54
      },
      {
        "itemId": 21041,
        "type": 21,
        "typeId": 41,
        "name": "Botas NorteDiurno",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "21",
        "spriteCell": 38
      },
      {
        "itemId": 17041,
        "type": 17,
        "typeId": 41,
        "name": "Armadura NorteDiurno",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "17",
        "spriteCell": 39
      },
      {
        "itemId": 18041,
        "type": 18,
        "typeId": 41,
        "name": "Pantalon NorteDiurno",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "18",
        "spriteCell": 38
      },
      {
        "itemId": 20041,
        "type": 20,
        "typeId": 41,
        "name": "Guantaletes NorteDiurno",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "20",
        "spriteCell": 38
      }
    ]
  },
  {
    "index": 61,
    "code": "TY5_EP_FU60_01",
    "name": "Set Completo Legendario Tr",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 31211,
    "spriteSheet": "31",
    "spriteCell": 53,
    "bundleItems": [
      {
        "itemId": 31211,
        "type": 31,
        "typeId": 211,
        "name": "Casquete Trefer",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "31",
        "spriteCell": 53
      },
      {
        "itemId": 33211,
        "type": 33,
        "typeId": 211,
        "name": "Medias Trefer",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "33",
        "spriteCell": 37
      },
      {
        "itemId": 32211,
        "type": 32,
        "typeId": 211,
        "name": "Protector Trefer",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "32",
        "spriteCell": 38
      },
      {
        "itemId": 35211,
        "type": 35,
        "typeId": 211,
        "name": "Guantes Trefer",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "35",
        "spriteCell": 37
      },
      {
        "itemId": 36211,
        "type": 36,
        "typeId": 211,
        "name": "Zapatos Trefer",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "36",
        "spriteCell": 37
      }
    ]
  },
  {
    "index": 62,
    "code": "TY5_EP_FU60_02",
    "name": "Set Completo Legendario Og",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 31041,
    "spriteSheet": "31",
    "spriteCell": 54,
    "bundleItems": [
      {
        "itemId": 31041,
        "type": 31,
        "typeId": 41,
        "name": "Casquete Ogerton",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "31",
        "spriteCell": 54
      },
      {
        "itemId": 33041,
        "type": 33,
        "typeId": 41,
        "name": "Medias Ogerton",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "33",
        "spriteCell": 38
      },
      {
        "itemId": 32041,
        "type": 32,
        "typeId": 41,
        "name": "Protector Ogerton",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "32",
        "spriteCell": 39
      },
      {
        "itemId": 35041,
        "type": 35,
        "typeId": 41,
        "name": "Guantes Ogerton",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "35",
        "spriteCell": 38
      },
      {
        "itemId": 36041,
        "type": 36,
        "typeId": 41,
        "name": "Zapatos Ogerton",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "36",
        "spriteCell": 38
      }
    ]
  },
  {
    "index": 63,
    "code": "TY5_EP_FU60_03",
    "name": "Set Completo Legendario Te",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 31126,
    "spriteSheet": "31",
    "spriteCell": 52,
    "bundleItems": [
      {
        "itemId": 31126,
        "type": 31,
        "typeId": 126,
        "name": "Casquete Teneron",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "31",
        "spriteCell": 52
      },
      {
        "itemId": 33126,
        "type": 33,
        "typeId": 126,
        "name": "Medias Teneron",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "33",
        "spriteCell": 36
      },
      {
        "itemId": 32126,
        "type": 32,
        "typeId": 126,
        "name": "Protector Teneron",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "32",
        "spriteCell": 37
      },
      {
        "itemId": 35126,
        "type": 35,
        "typeId": 126,
        "name": "Guantes Teneron",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "35",
        "spriteCell": 36
      },
      {
        "itemId": 36126,
        "type": 36,
        "typeId": 126,
        "name": "Zapatos Teneron",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "36",
        "spriteCell": 36
      }
    ]
  },
  {
    "index": 64,
    "code": "TY5_EP_LI60_02",
    "name": "Set Completo Legendario Ra",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 16127,
    "spriteSheet": "16",
    "spriteCell": 53,
    "bundleItems": [
      {
        "itemId": 16127,
        "type": 16,
        "typeId": 127,
        "name": "Casco Rafinerte",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "16",
        "spriteCell": 53
      },
      {
        "itemId": 21127,
        "type": 21,
        "typeId": 127,
        "name": "Botas Rafinerte",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "21",
        "spriteCell": 37
      },
      {
        "itemId": 17127,
        "type": 17,
        "typeId": 127,
        "name": "Armadura Rafinerte",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "17",
        "spriteCell": 38
      },
      {
        "itemId": 18127,
        "type": 18,
        "typeId": 127,
        "name": "Pantalon Rafinerte",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "18",
        "spriteCell": 37
      },
      {
        "itemId": 20127,
        "type": 20,
        "typeId": 127,
        "name": "Guantaletes Rafinerte",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "20",
        "spriteCell": 37
      }
    ]
  },
  {
    "index": 65,
    "code": "TY5_EP_LI60_03",
    "name": "Set Completo Legendario Of",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 58,
    "itemId": 16211,
    "spriteSheet": "16",
    "spriteCell": 53,
    "bundleItems": [
      {
        "itemId": 16211,
        "type": 16,
        "typeId": 211,
        "name": "Casco Ofiston",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "16",
        "spriteCell": 53
      },
      {
        "itemId": 21211,
        "type": 21,
        "typeId": 211,
        "name": "Botas Ofiston",
        "qty": 1,
        "reqLevel": 56,
        "spriteSheet": "21",
        "spriteCell": 37
      },
      {
        "itemId": 17211,
        "type": 17,
        "typeId": 211,
        "name": "Armadura Ofiston",
        "qty": 1,
        "reqLevel": 58,
        "spriteSheet": "17",
        "spriteCell": 38
      },
      {
        "itemId": 18211,
        "type": 18,
        "typeId": 211,
        "name": "Pantalon Ofiston",
        "qty": 1,
        "reqLevel": 57,
        "spriteSheet": "18",
        "spriteCell": 37
      },
      {
        "itemId": 20211,
        "type": 20,
        "typeId": 211,
        "name": "Guantaletes Ofiston",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "20",
        "spriteCell": 37
      }
    ]
  },
  {
    "index": 66,
    "code": "TY3_CS_0003",
    "name": "MENSAJE SERVER",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100064,
    "spriteSheet": "icon_somo2",
    "spriteCell": 67,
    "bundleItems": [
      {
        "itemId": 100064,
        "type": 100,
        "typeId": 64,
        "name": "Mensaje al Servidor",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 67
      }
    ]
  },
  {
    "index": 67,
    "code": "TY3_CS_0010",
    "name": "Anillo Fénix",
    "price": 5000,
    "tab": "Essentials",
    "reqLevel": 31,
    "itemId": 37072,
    "spriteSheet": "37",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 37072,
        "type": 37,
        "typeId": 72,
        "name": "Anillo fenix",
        "qty": 1,
        "reqLevel": 31,
        "spriteSheet": "37",
        "spriteCell": 14
      }
    ]
  },
  {
    "index": 68,
    "code": "TY5_EP_LI60_04",
    "name": "Trajes  FUTBOL",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 1,
    "itemId": 150106,
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 15,
    "bundleItems": [
      {
        "itemId": 150106,
        "type": 150,
        "typeId": 106,
        "name": "Camiseta Arsenal  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 24
      },
      {
        "itemId": 150109,
        "type": 150,
        "typeId": 109,
        "name": "Camiseta Atlotico  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 21
      },
      {
        "itemId": 150112,
        "type": 150,
        "typeId": 112,
        "name": "Camiseta Juventus  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 17
      },
      {
        "itemId": 150115,
        "type": 150,
        "typeId": 115,
        "name": "Camiseta Sporting  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 18
      },
      {
        "itemId": 150118,
        "type": 150,
        "typeId": 118,
        "name": "Camiseta Brasil  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 19
      },
      {
        "itemId": 150121,
        "type": 150,
        "typeId": 121,
        "name": "Camis. Manchester  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 26
      },
      {
        "itemId": 150124,
        "type": 150,
        "typeId": 124,
        "name": "Camiseta Espaoa  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 16
      },
      {
        "itemId": 150127,
        "type": 150,
        "typeId": 127,
        "name": "Camis. Argentina  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 22
      },
      {
        "itemId": 150130,
        "type": 150,
        "typeId": 130,
        "name": "Cami. Trabzonspor  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 24
      },
      {
        "itemId": 150133,
        "type": 150,
        "typeId": 133,
        "name": "Camiseta Francia  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 23
      },
      {
        "itemId": 150136,
        "type": 150,
        "typeId": 136,
        "name": "Cami. Real Madrid  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 20
      },
      {
        "itemId": 150139,
        "type": 150,
        "typeId": 139,
        "name": "Camis. Liverpool  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 21
      },
      {
        "itemId": 150142,
        "type": 150,
        "typeId": 142,
        "name": "Camiseta Italia  30 ds",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 23
      },
      {
        "itemId": 150145,
        "type": 150,
        "typeId": 145,
        "name": "Camis. Tottenham  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 25
      },
      {
        "itemId": 150148,
        "type": 150,
        "typeId": 148,
        "name": "Camis. Wolfsburg  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 29
      }
    ]
  },
  {
    "index": 69,
    "code": "TY5_EP_LI60_05",
    "name": "TRAJES",
    "price": 0,
    "tab": "Costumes",
    "reqLevel": 1,
    "itemId": 150152,
    "spriteSheet": "icon_DualLayer",
    "spriteCell": 25,
    "bundleItems": [
      {
        "itemId": 150152,
        "type": 150,
        "typeId": 152,
        "name": "Leopard Bikini",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 30
      },
      {
        "itemId": 150154,
        "type": 150,
        "typeId": 154,
        "name": "Tropical Bikini  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 31
      },
      {
        "itemId": 150157,
        "type": 150,
        "typeId": 157,
        "name": "Diving Suit  30 d",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 32
      },
      {
        "itemId": 150161,
        "type": 150,
        "typeId": 161,
        "name": "Firebird",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 40
      },
      {
        "itemId": 150164,
        "type": 150,
        "typeId": 164,
        "name": "Disfraz de Vampiro",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 34
      },
      {
        "itemId": 150167,
        "type": 150,
        "typeId": 167,
        "name": "Disfraz de Pirata  perm",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 35
      },
      {
        "itemId": 150170,
        "type": 150,
        "typeId": 170,
        "name": "Traje Noble",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 33
      },
      {
        "itemId": 150175,
        "type": 150,
        "typeId": 175,
        "name": "Navidad Tropical",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 37
      },
      {
        "itemId": 150179,
        "type": 150,
        "typeId": 179,
        "name": "Aria",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 36
      },
      {
        "itemId": 150182,
        "type": 150,
        "typeId": 182,
        "name": "Edon",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 38
      },
      {
        "itemId": 150185,
        "type": 150,
        "typeId": 185,
        "name": "Crisantemo",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 39
      },
      {
        "itemId": 150188,
        "type": 150,
        "typeId": 188,
        "name": "Traje Masacre",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 41
      },
      {
        "itemId": 150079,
        "type": 150,
        "typeId": 79,
        "name": "Magician Costume  Perm",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 8
      },
      {
        "itemId": 150091,
        "type": 150,
        "typeId": 91,
        "name": "Emperador Dragón  Perm",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 10
      },
      {
        "itemId": 150094,
        "type": 150,
        "typeId": 94,
        "name": "Traje Dragón Oscuro Pe",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 11
      },
      {
        "itemId": 150101,
        "type": 150,
        "typeId": 101,
        "name": "Traje de Detective  Perm",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 4
      },
      {
        "itemId": 150104,
        "type": 150,
        "typeId": 104,
        "name": "Traje de Boda",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 14
      },
      {
        "itemId": 150158,
        "type": 150,
        "typeId": 158,
        "name": "Diving Suit",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 32
      },
      {
        "itemId": 150155,
        "type": 150,
        "typeId": 155,
        "name": "Tropical Bikini",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 31
      },
      {
        "itemId": 150009,
        "type": 150,
        "typeId": 9,
        "name": "Traje de Abeja",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 8
      },
      {
        "itemId": 150012,
        "type": 150,
        "typeId": 12,
        "name": "Disfraz de Gangster",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 11
      },
      {
        "itemId": 150010,
        "type": 150,
        "typeId": 10,
        "name": "Uniforme Escolar",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 9
      },
      {
        "itemId": 150013,
        "type": 150,
        "typeId": 13,
        "name": "Disfraz de Conejo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 12
      },
      {
        "itemId": 150011,
        "type": 150,
        "typeId": 11,
        "name": "Disfraz de Pinguino",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_DualLayer",
        "spriteCell": 10
      }
    ]
  },
  {
    "index": 70,
    "code": "TY6_PET_0004",
    "name": "PETS",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 120124,
    "spriteSheet": "icon_pet",
    "spriteCell": 123,
    "bundleItems": [
      {
        "itemId": 120124,
        "type": 120,
        "typeId": 124,
        "name": "Oveja Negra 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 123
      },
      {
        "itemId": 120125,
        "type": 120,
        "typeId": 125,
        "name": "Oveja Moteada 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 124
      },
      {
        "itemId": 120126,
        "type": 120,
        "typeId": 126,
        "name": "Oveja Blanca 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 125
      },
      {
        "itemId": 120139,
        "type": 120,
        "typeId": 139,
        "name": "Gallina Molesta 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 21
      },
      {
        "itemId": 120147,
        "type": 120,
        "typeId": 147,
        "name": "[SP] Bombon 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 25
      },
      {
        "itemId": 120150,
        "type": 120,
        "typeId": 150,
        "name": "Drogon 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 27
      },
      {
        "itemId": 120153,
        "type": 120,
        "typeId": 153,
        "name": "Viento Gris 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 26
      },
      {
        "itemId": 120159,
        "type": 120,
        "typeId": 159,
        "name": "Perro Loco 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 29
      },
      {
        "itemId": 120167,
        "type": 120,
        "typeId": 167,
        "name": "Perro Loco Rockero   30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 30
      },
      {
        "itemId": 120170,
        "type": 120,
        "typeId": 170,
        "name": "Perro Loco Fashionista 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 31
      },
      {
        "itemId": 120174,
        "type": 120,
        "typeId": 174,
        "name": "Soo el Bravo  30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 17
      },
      {
        "itemId": 120177,
        "type": 120,
        "typeId": 177,
        "name": "Soo el Docil  30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 18
      },
      {
        "itemId": 120060,
        "type": 120,
        "typeId": 60,
        "name": "Espantapojaros Halloween",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 59
      },
      {
        "itemId": 120061,
        "type": 120,
        "typeId": 61,
        "name": "Payaso de Halloween",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 60
      },
      {
        "itemId": 120136,
        "type": 120,
        "typeId": 136,
        "name": "Miniconejito 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 22
      },
      {
        "itemId": 120157,
        "type": 120,
        "typeId": 157,
        "name": "Lobo Fantasmal 30 d",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 28
      },
      {
        "itemId": 120010,
        "type": 120,
        "typeId": 10,
        "name": "Aguila",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 9
      },
      {
        "itemId": 120011,
        "type": 120,
        "typeId": 11,
        "name": "Zorro",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 10
      },
      {
        "itemId": 120012,
        "type": 120,
        "typeId": 12,
        "name": "Buho",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 11
      },
      {
        "itemId": 120013,
        "type": 120,
        "typeId": 13,
        "name": "Lobo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 12
      },
      {
        "itemId": 120014,
        "type": 120,
        "typeId": 14,
        "name": "Raptor Pequeoo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 13
      },
      {
        "itemId": 120021,
        "type": 120,
        "typeId": 21,
        "name": "Comadreja",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 20
      },
      {
        "itemId": 120029,
        "type": 120,
        "typeId": 29,
        "name": "Panda",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 28
      },
      {
        "itemId": 120030,
        "type": 120,
        "typeId": 30,
        "name": "Panda Bebe",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 29
      }
    ]
  },
  {
    "index": 71,
    "code": "TY6_PET_0005",
    "name": "WINGS",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 121001,
    "spriteSheet": "icon_Wing",
    "spriteCell": 0,
    "bundleItems": [
      {
        "itemId": 121001,
        "type": 121,
        "typeId": 1,
        "name": "Alas de Ángeles",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 0
      },
      {
        "itemId": 121002,
        "type": 121,
        "typeId": 2,
        "name": "Alas de Ilusion",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 1
      },
      {
        "itemId": 121003,
        "type": 121,
        "typeId": 3,
        "name": "Alas de Engaoo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 2
      },
      {
        "itemId": 121004,
        "type": 121,
        "typeId": 4,
        "name": "Alas de Demonios",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 3
      },
      {
        "itemId": 121005,
        "type": 121,
        "typeId": 5,
        "name": "Alas de Supervivente",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 4
      }
    ]
  },
  {
    "index": 72,
    "code": "TY2_UP_0004",
    "name": "Recreation Perfecta",
    "price": 20000,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 100202,
    "spriteSheet": "icon_somo2",
    "spriteCell": 208,
    "bundleItems": [
      {
        "itemId": 100202,
        "type": 100,
        "typeId": 202,
        "name": "Recreation Perfecta",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 208
      }
    ]
  },
  {
    "index": 73,
    "code": "TY2_UP_0019",
    "name": "Encantos Set  Diosa Varias",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25204,
    "spriteSheet": "icon_somo",
    "spriteCell": 87,
    "bundleItems": [
      {
        "itemId": 25204,
        "type": 25,
        "typeId": 204,
        "name": "Piedra Gertine",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 87
      },
      {
        "itemId": 41113,
        "type": 41,
        "typeId": 113,
        "name": "Fragmento de Grieta Ancestral",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 209
      },
      {
        "itemId": 41118,
        "type": 41,
        "typeId": 118,
        "name": "El Secreto de la Vida",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 156
      },
      {
        "itemId": 41116,
        "type": 41,
        "typeId": 116,
        "name": "Fragmento de Morse",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 164
      },
      {
        "itemId": 41121,
        "type": 41,
        "typeId": 121,
        "name": "Venda Mogica",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 210
      },
      {
        "itemId": 41112,
        "type": 41,
        "typeId": 112,
        "name": "Esfera de Puerta Dimensional",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 162
      },
      {
        "itemId": 41117,
        "type": 41,
        "typeId": 117,
        "name": "Huella de Tremos",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 103
      },
      {
        "itemId": 41115,
        "type": 41,
        "typeId": 115,
        "name": "Esencia Mostica",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 163
      },
      {
        "itemId": 41120,
        "type": 41,
        "typeId": 120,
        "name": "Alma de Tremos",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 221
      },
      {
        "itemId": 41114,
        "type": 41,
        "typeId": 114,
        "name": "Polvo de Ruptura Misterioso",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 91
      },
      {
        "itemId": 41119,
        "type": 41,
        "typeId": 119,
        "name": "Garra de Quimera",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 227
      },
      {
        "itemId": 25237,
        "type": 25,
        "typeId": 237,
        "name": "Nocleo Angelical",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 162
      }
    ]
  },
  {
    "index": 74,
    "code": "TY2_UP_0020",
    "name": "Encantos Arma  Diosa Varias",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 41093,
    "spriteSheet": "icon_somo",
    "spriteCell": 24,
    "bundleItems": [
      {
        "itemId": 41093,
        "type": 41,
        "typeId": 93,
        "name": "Energoa Ancestral",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 24
      },
      {
        "itemId": 41095,
        "type": 41,
        "typeId": 95,
        "name": "Cristal",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 94
      },
      {
        "itemId": 41094,
        "type": 41,
        "typeId": 94,
        "name": "Antena",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 165
      },
      {
        "itemId": 41096,
        "type": 41,
        "typeId": 96,
        "name": "Fragmento de Cuerno de Tai",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 71
      },
      {
        "itemId": 25200,
        "type": 25,
        "typeId": 200,
        "name": "Polvo Hierro",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 91
      },
      {
        "itemId": 44022,
        "type": 44,
        "typeId": 22,
        "name": "Piedra Dragónita",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 25
      },
      {
        "itemId": 25114,
        "type": 25,
        "typeId": 114,
        "name": "Cuero Duro",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 81
      },
      {
        "itemId": 25113,
        "type": 25,
        "typeId": 113,
        "name": "Carne Animal Gigante",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 78
      },
      {
        "itemId": 25115,
        "type": 25,
        "typeId": 115,
        "name": "Piedra Rand",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 86
      },
      {
        "itemId": 25107,
        "type": 25,
        "typeId": 107,
        "name": "Cuero Salvaje",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 81
      },
      {
        "itemId": 25151,
        "type": 25,
        "typeId": 151,
        "name": "Nocleo Tenebroso",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 95
      },
      {
        "itemId": 25155,
        "type": 25,
        "typeId": 155,
        "name": "Piedra Magia de las Tinieblas",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 94
      },
      {
        "itemId": 38005,
        "type": 38,
        "typeId": 5,
        "name": "Paoo Mogico de Regnum",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "38",
        "spriteCell": 12
      },
      {
        "itemId": 25153,
        "type": 25,
        "typeId": 153,
        "name": "Pedazo Metal Aspero",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 87
      },
      {
        "itemId": 25116,
        "type": 25,
        "typeId": 116,
        "name": "Polvo Aureo",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 91
      },
      {
        "itemId": 25203,
        "type": 25,
        "typeId": 203,
        "name": "Cuero Mogico Maldito",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 81
      }
    ]
  },
  {
    "index": 75,
    "code": "TY2_UP_0008",
    "name": "Armas PVP15",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 14,
    "itemId": 1024,
    "spriteSheet": "01",
    "spriteCell": 3,
    "bundleItems": [
      {
        "itemId": 1024,
        "type": 1,
        "typeId": 24,
        "name": "Espada de Plata Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "01",
        "spriteCell": 3
      },
      {
        "itemId": 2024,
        "type": 2,
        "typeId": 24,
        "name": "Divider Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "02",
        "spriteCell": 3
      },
      {
        "itemId": 4024,
        "type": 4,
        "typeId": 24,
        "name": "Gran Hacha Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "04",
        "spriteCell": 3
      },
      {
        "itemId": 5024,
        "type": 5,
        "typeId": 24,
        "name": "Espada de Plata Doble Heroico",
        "qty": 1,
        "reqLevel": 12,
        "spriteSheet": "05",
        "spriteCell": 7
      },
      {
        "itemId": 5029,
        "type": 5,
        "typeId": 29,
        "name": "Hacha de Plata Doble Heroico",
        "qty": 1,
        "reqLevel": 12,
        "spriteSheet": "05",
        "spriteCell": 9
      },
      {
        "itemId": 6024,
        "type": 6,
        "typeId": 24,
        "name": "Pica Heroico",
        "qty": 1,
        "reqLevel": 14,
        "spriteSheet": "06",
        "spriteCell": 7
      },
      {
        "itemId": 6029,
        "type": 6,
        "typeId": 29,
        "name": "Glaive Heroico",
        "qty": 1,
        "reqLevel": 14,
        "spriteSheet": "06",
        "spriteCell": 9
      },
      {
        "itemId": 7024,
        "type": 7,
        "typeId": 24,
        "name": "Maza de Guerra Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "07",
        "spriteCell": 8
      },
      {
        "itemId": 7029,
        "type": 7,
        "typeId": 29,
        "name": "Garrote Espinado Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "07",
        "spriteCell": 10
      },
      {
        "itemId": 8024,
        "type": 8,
        "typeId": 24,
        "name": "Martillo Pesado Heroico",
        "qty": 1,
        "reqLevel": 12,
        "spriteSheet": "08",
        "spriteCell": 6
      },
      {
        "itemId": 8029,
        "type": 8,
        "typeId": 29,
        "name": "Macana Doble Heroico",
        "qty": 1,
        "reqLevel": 12,
        "spriteSheet": "08",
        "spriteCell": 8
      },
      {
        "itemId": 9024,
        "type": 9,
        "typeId": 24,
        "name": "Cuchilla As Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "09",
        "spriteCell": 5
      },
      {
        "itemId": 10024,
        "type": 10,
        "typeId": 24,
        "name": "Espada Corta Liviana Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "10",
        "spriteCell": 5
      },
      {
        "itemId": 11024,
        "type": 11,
        "typeId": 24,
        "name": "Jabalina Perforadora Heroico",
        "qty": 1,
        "reqLevel": 14,
        "spriteSheet": "11",
        "spriteCell": 4
      },
      {
        "itemId": 12024,
        "type": 12,
        "typeId": 24,
        "name": "Vara Cruciforme Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "12",
        "spriteCell": 9
      },
      {
        "itemId": 12029,
        "type": 12,
        "typeId": 29,
        "name": "Ave Negra Heroico",
        "qty": 1,
        "reqLevel": 11,
        "spriteSheet": "12",
        "spriteCell": 11
      },
      {
        "itemId": 13024,
        "type": 13,
        "typeId": 24,
        "name": "Arco Compuesto Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "13",
        "spriteCell": 7
      },
      {
        "itemId": 13029,
        "type": 13,
        "typeId": 29,
        "name": "Arco de Campo Compuesto Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "13",
        "spriteCell": 9
      },
      {
        "itemId": 14024,
        "type": 14,
        "typeId": 24,
        "name": "Arco Relompago Heroico",
        "qty": 1,
        "reqLevel": 14,
        "spriteSheet": "14",
        "spriteCell": 4
      },
      {
        "itemId": 15024,
        "type": 15,
        "typeId": 24,
        "name": "Garra de Hierro Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "15",
        "spriteCell": 4
      },
      {
        "itemId": 19024,
        "type": 19,
        "typeId": 24,
        "name": "Hoplon Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "19",
        "spriteCell": 3
      },
      {
        "itemId": 34024,
        "type": 34,
        "typeId": 24,
        "name": "Adarga Heroico",
        "qty": 1,
        "reqLevel": 13,
        "spriteSheet": "34",
        "spriteCell": 3
      }
    ]
  },
  {
    "index": 76,
    "code": "TY2_UP_0009",
    "name": "Armas PVP 30",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 30,
    "itemId": 1055,
    "spriteSheet": "01",
    "spriteCell": 8,
    "bundleItems": [
      {
        "itemId": 1055,
        "type": 1,
        "typeId": 55,
        "name": "Espada Damasco Legendaria",
        "qty": 1,
        "reqLevel": 29,
        "spriteSheet": "01",
        "spriteCell": 8
      },
      {
        "itemId": 3055,
        "type": 3,
        "typeId": 55,
        "name": "Destructor Legendario",
        "qty": 1,
        "reqLevel": 29,
        "spriteSheet": "03",
        "spriteCell": 8
      },
      {
        "itemId": 5055,
        "type": 5,
        "typeId": 55,
        "name": "Abismo Doble Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "05",
        "spriteCell": 16
      },
      {
        "itemId": 5060,
        "type": 5,
        "typeId": 60,
        "name": "Hellraiser Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "05",
        "spriteCell": 15
      },
      {
        "itemId": 6045,
        "type": 6,
        "typeId": 45,
        "name": "Partisano Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "06",
        "spriteCell": 16
      },
      {
        "itemId": 6050,
        "type": 6,
        "typeId": 50,
        "name": "Hacha Vara Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "06",
        "spriteCell": 18
      },
      {
        "itemId": 7055,
        "type": 7,
        "typeId": 55,
        "name": "Puerta al Cielo Legendario",
        "qty": 1,
        "reqLevel": 29,
        "spriteSheet": "07",
        "spriteCell": 18
      },
      {
        "itemId": 7060,
        "type": 7,
        "typeId": 60,
        "name": "Martillo Caos Legendario",
        "qty": 1,
        "reqLevel": 29,
        "spriteSheet": "07",
        "spriteCell": 17
      },
      {
        "itemId": 8055,
        "type": 8,
        "typeId": 55,
        "name": "Furia Tormentosa Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "08",
        "spriteCell": 15
      },
      {
        "itemId": 8060,
        "type": 8,
        "typeId": 60,
        "name": "Lete Legendario",
        "qty": 1,
        "reqLevel": 30,
        "spriteSheet": "08",
        "spriteCell": 14
      },
      {
        "itemId": 9045,
        "type": 9,
        "typeId": 45,
        "name": "Cuchilla Unicornio Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "09",
        "spriteCell": 11
      },
      {
        "itemId": 10055,
        "type": 10,
        "typeId": 55,
        "name": "Apsaras Legendario",
        "qty": 1,
        "reqLevel": 29,
        "spriteSheet": "10",
        "spriteCell": 13
      },
      {
        "itemId": 11045,
        "type": 11,
        "typeId": 45,
        "name": "Jabalina Espectro Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "11",
        "spriteCell": 8
      },
      {
        "itemId": 12055,
        "type": 12,
        "typeId": 55,
        "name": "Rosa Zafiro Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "12",
        "spriteCell": 20
      },
      {
        "itemId": 12060,
        "type": 12,
        "typeId": 60,
        "name": "Sangre Congelada Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "12",
        "spriteCell": 19
      },
      {
        "itemId": 13045,
        "type": 13,
        "typeId": 45,
        "name": "Arco de Asedio Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "13",
        "spriteCell": 15
      },
      {
        "itemId": 13050,
        "type": 13,
        "typeId": 50,
        "name": "Arco de Campo Asedio LegeNovato",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "13",
        "spriteCell": 17
      },
      {
        "itemId": 14045,
        "type": 14,
        "typeId": 45,
        "name": "Resvelgro Legendario",
        "qty": 1,
        "reqLevel": 26,
        "spriteSheet": "14",
        "spriteCell": 8
      },
      {
        "itemId": 15040,
        "type": 15,
        "typeId": 40,
        "name": "Shaiya Dragón",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "15",
        "spriteCell": 17
      },
      {
        "itemId": 19045,
        "type": 19,
        "typeId": 45,
        "name": "Eltafon Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "19",
        "spriteCell": 7
      },
      {
        "itemId": 34045,
        "type": 34,
        "typeId": 45,
        "name": "Defensa Alambre de Poas Legendario",
        "qty": 1,
        "reqLevel": 25,
        "spriteSheet": "34",
        "spriteCell": 7
      }
    ]
  },
  {
    "index": 77,
    "code": "TY2_UP_0010",
    "name": "Armas PVP 60",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 55,
    "itemId": 1120,
    "spriteSheet": "01",
    "spriteCell": 14,
    "bundleItems": [
      {
        "itemId": 1120,
        "type": 1,
        "typeId": 120,
        "name": "Falcata Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "01",
        "spriteCell": 14
      },
      {
        "itemId": 2120,
        "type": 2,
        "typeId": 120,
        "name": "Falats Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "02",
        "spriteCell": 15
      },
      {
        "itemId": 3120,
        "type": 3,
        "typeId": 120,
        "name": "Hacha de Vigor Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "03",
        "spriteCell": 14
      },
      {
        "itemId": 4120,
        "type": 4,
        "typeId": 120,
        "name": "Sofos Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "04",
        "spriteCell": 14
      },
      {
        "itemId": 5155,
        "type": 5,
        "typeId": 155,
        "name": "Arupion Diosa",
        "qty": 1,
        "reqLevel": 53,
        "spriteSheet": "05",
        "spriteCell": 31
      },
      {
        "itemId": 5160,
        "type": 5,
        "typeId": 160,
        "name": "Sofos Diosa Karma",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "05",
        "spriteCell": 30
      },
      {
        "itemId": 6155,
        "type": 6,
        "typeId": 155,
        "name": "Espectro Diosa",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "06",
        "spriteCell": 33
      },
      {
        "itemId": 6160,
        "type": 6,
        "typeId": 160,
        "name": "Kistaz Diosa",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "06",
        "spriteCell": 32
      },
      {
        "itemId": 7155,
        "type": 7,
        "typeId": 155,
        "name": "Siderrosa Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "07",
        "spriteCell": 35
      },
      {
        "itemId": 7160,
        "type": 7,
        "typeId": 160,
        "name": "Independencia Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "07",
        "spriteCell": 34
      },
      {
        "itemId": 8155,
        "type": 8,
        "typeId": 155,
        "name": "Plazmo Diosa",
        "qty": 1,
        "reqLevel": 53,
        "spriteSheet": "08",
        "spriteCell": 30
      },
      {
        "itemId": 8160,
        "type": 8,
        "typeId": 160,
        "name": "Guerra Infernal Diosa",
        "qty": 1,
        "reqLevel": 53,
        "spriteSheet": "08",
        "spriteCell": 29
      },
      {
        "itemId": 9150,
        "type": 9,
        "typeId": 150,
        "name": "Karma Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "09",
        "spriteCell": 22
      },
      {
        "itemId": 10150,
        "type": 10,
        "typeId": 150,
        "name": "Aerox Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "10",
        "spriteCell": 24
      },
      {
        "itemId": 11120,
        "type": 11,
        "typeId": 120,
        "name": "Arktis Diosa",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "11",
        "spriteCell": 17
      },
      {
        "itemId": 12165,
        "type": 12,
        "typeId": 165,
        "name": "Tifon Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "12",
        "spriteCell": 36
      },
      {
        "itemId": 12170,
        "type": 12,
        "typeId": 170,
        "name": "Equidna Diosa",
        "qty": 1,
        "reqLevel": 46,
        "spriteSheet": "12",
        "spriteCell": 38
      },
      {
        "itemId": 13155,
        "type": 13,
        "typeId": 155,
        "name": "Fuerza de Merlon Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "13",
        "spriteCell": 31
      },
      {
        "itemId": 13160,
        "type": 13,
        "typeId": 160,
        "name": "Susto de Yucon Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "13",
        "spriteCell": 30
      },
      {
        "itemId": 14120,
        "type": 14,
        "typeId": 120,
        "name": "Tiro Celeste Diosa",
        "qty": 1,
        "reqLevel": 55,
        "spriteSheet": "14",
        "spriteCell": 17
      },
      {
        "itemId": 15150,
        "type": 15,
        "typeId": 150,
        "name": "Diente de Fuma Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "15",
        "spriteCell": 19
      },
      {
        "itemId": 19120,
        "type": 19,
        "typeId": 120,
        "name": "Egida Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "19",
        "spriteCell": 13
      },
      {
        "itemId": 34120,
        "type": 34,
        "typeId": 120,
        "name": "Escudo Rondel Diosa",
        "qty": 1,
        "reqLevel": 54,
        "spriteSheet": "34",
        "spriteCell": 13
      }
    ]
  },
  {
    "index": 78,
    "code": "TY2_UP_0005",
    "name": "ACC15",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 15,
    "itemId": 23248,
    "spriteSheet": "23",
    "spriteCell": 10,
    "bundleItems": [
      {
        "itemId": 23248,
        "type": 23,
        "typeId": 248,
        "name": "Shaiya Dragón",
        "qty": 1,
        "reqLevel": 15,
        "spriteSheet": "23",
        "spriteCell": 31
      },
      {
        "itemId": 40162,
        "type": 40,
        "typeId": 162,
        "name": "Pulsera",
        "qty": 2,
        "reqLevel": 15,
        "spriteSheet": "40",
        "spriteCell": 12
      },
      {
        "itemId": 22253,
        "type": 22,
        "typeId": 253,
        "name": "Anillo",
        "qty": 2,
        "reqLevel": 15,
        "spriteSheet": "22",
        "spriteCell": 13
      }
    ]
  },
  {
    "index": 79,
    "code": "TY2_UP_0006",
    "name": "ACC 30",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 22,
    "itemId": 23155,
    "spriteSheet": "23",
    "spriteCell": 10,
    "bundleItems": [
      {
        "itemId": 23155,
        "type": 23,
        "typeId": 155,
        "name": "Collar Diosa",
        "qty": 1,
        "reqLevel": 22,
        "spriteSheet": "23",
        "spriteCell": 36
      },
      {
        "itemId": 40155,
        "type": 40,
        "typeId": 155,
        "name": "Argolla Diosa",
        "qty": 2,
        "reqLevel": 22,
        "spriteSheet": "40",
        "spriteCell": 49
      },
      {
        "itemId": 22156,
        "type": 22,
        "typeId": 156,
        "name": "Anillo Diosa",
        "qty": 2,
        "reqLevel": 22,
        "spriteSheet": "22",
        "spriteCell": 51
      }
    ]
  },
  {
    "index": 80,
    "code": "TY2_UP_0007",
    "name": "ACC 60",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 60,
    "itemId": 23142,
    "spriteSheet": "23",
    "spriteCell": 35,
    "bundleItems": [
      {
        "itemId": 23142,
        "type": 23,
        "typeId": 142,
        "name": "Collar de Platino",
        "qty": 1,
        "reqLevel": 60,
        "spriteSheet": "23",
        "spriteCell": 35
      },
      {
        "itemId": 22142,
        "type": 22,
        "typeId": 142,
        "name": "Anillo de Platino",
        "qty": 2,
        "reqLevel": 60,
        "spriteSheet": "22",
        "spriteCell": 52
      },
      {
        "itemId": 40142,
        "type": 40,
        "typeId": 142,
        "name": "Brazalete de Platino",
        "qty": 2,
        "reqLevel": 60,
        "spriteSheet": "40",
        "spriteCell": 48
      }
    ]
  },
  {
    "index": 81,
    "code": "TY6_PET_0006",
    "name": "Monturas",
    "price": 0,
    "tab": "Mounts",
    "reqLevel": 1,
    "itemId": 42021,
    "spriteSheet": "icon_somo",
    "spriteCell": 100,
    "bundleItems": [
      {
        "itemId": 42021,
        "type": 42,
        "typeId": 21,
        "name": "Piedra Invoca Unicornio Ar",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 100
      },
      {
        "itemId": 42022,
        "type": 42,
        "typeId": 22,
        "name": "Piedra Invoca Fonix Terrestre",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 100
      },
      {
        "itemId": 42023,
        "type": 42,
        "typeId": 23,
        "name": "Piedra Invoca Basilisco Ar",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 101
      },
      {
        "itemId": 42024,
        "type": 42,
        "typeId": 24,
        "name": "Piedra Invoca Dragón DosCAdamas",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 101
      },
      {
        "itemId": 42051,
        "type": 42,
        "typeId": 51,
        "name": "Ala Negra",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 101
      },
      {
        "itemId": 42052,
        "type": 42,
        "typeId": 52,
        "name": "Servantria",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 98
      },
      {
        "itemId": 42058,
        "type": 42,
        "typeId": 58,
        "name": "Tabla de la Diosa",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42061,
        "type": 42,
        "typeId": 61,
        "name": "Carreta de Halloween",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 101
      },
      {
        "itemId": 42075,
        "type": 42,
        "typeId": 75,
        "name": "[SP] Cabra Navideoa",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42052,
        "type": 42,
        "typeId": 52,
        "name": "Servantria",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 98
      },
      {
        "itemId": 42058,
        "type": 42,
        "typeId": 58,
        "name": "Tabla de la Diosa",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42064,
        "type": 42,
        "typeId": 64,
        "name": "Cabra de Navidad",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42075,
        "type": 42,
        "typeId": 75,
        "name": "[SP] Cabra Navideoa",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42101,
        "type": 42,
        "typeId": 101,
        "name": "[SP] Azulfante Perm",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42111,
        "type": 42,
        "typeId": 111,
        "name": "[SP] Blue Board",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42114,
        "type": 42,
        "typeId": 114,
        "name": "[SP] Black Board",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 99
      },
      {
        "itemId": 42138,
        "type": 42,
        "typeId": 138,
        "name": "Nimbo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 96
      },
      {
        "itemId": 42142,
        "type": 42,
        "typeId": 142,
        "name": "Nube de Tormenta",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 96
      }
    ]
  },
  {
    "index": 82,
    "code": "TY3_CS_0009",
    "name": "Runa Batalla 1 h y 1000 ETINES",
    "price": 1000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100253,
    "spriteSheet": "icon_somo2",
    "spriteCell": 149,
    "bundleItems": [
      {
        "itemId": 100253,
        "type": 100,
        "typeId": 253,
        "name": "Runa Batalla lvl 1",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 149
      },
      {
        "itemId": 43004,
        "type": 43,
        "typeId": 4,
        "name": "[1000]Etin",
        "qty": 10,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 114
      }
    ]
  },
  {
    "index": 83,
    "code": "TY3_CS_0015",
    "name": "Cambia Faction simple",
    "price": 5000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 44127,
    "spriteSheet": "icon_somo",
    "spriteCell": 253,
    "bundleItems": [
      {
        "itemId": 44127,
        "type": 44,
        "typeId": 127,
        "name": "Cambia faction simple",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 253
      },
      {
        "itemId": 43004,
        "type": 43,
        "typeId": 4,
        "name": "[1000]Etin",
        "qty": 10,
        "reqLevel": 1,
        "spriteSheet": "icon_somo",
        "spriteCell": 114
      }
    ]
  },
  {
    "index": 84,
    "code": "TY3_CS_0011",
    "name": "1000  Aps",
    "price": 1000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 102074,
    "spriteSheet": "icon_somo",
    "spriteCell": 28,
    "bundleItems": [
      {
        "itemId": 102074,
        "type": 102,
        "typeId": 74,
        "name": "1000  ShaiyaDragón APs aps",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 28
      }
    ]
  },
  {
    "index": 85,
    "code": "TY3_CS_0012",
    "name": "5000  Aps",
    "price": 5000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 102075,
    "spriteSheet": "icon_somo",
    "spriteCell": 27,
    "bundleItems": [
      {
        "itemId": 102075,
        "type": 102,
        "typeId": 75,
        "name": "5000  ShaiyaDragón APs aps",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 27
      }
    ]
  },
  {
    "index": 86,
    "code": "TY3_CS_0013",
    "name": "10000  Aps",
    "price": 10000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 102093,
    "spriteSheet": "icon_somo",
    "spriteCell": 163,
    "bundleItems": [
      {
        "itemId": 102093,
        "type": 102,
        "typeId": 93,
        "name": "10000  ShaiyaDragón APs aps",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 163
      }
    ]
  },
  {
    "index": 87,
    "code": "TY3_CS_0014",
    "name": "GM Martillo de Extraccin",
    "price": 250,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 44237,
    "spriteSheet": "icon_somo",
    "spriteCell": 62,
    "bundleItems": [
      {
        "itemId": 44237,
        "type": 44,
        "typeId": 237,
        "name": "GM Martillo de Extracción",
        "qty": 1,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 62
      }
    ]
  },
  {
    "index": 88,
    "code": "TY2_UP_0015",
    "name": "Encantos Armas Lv 15",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25127,
    "spriteSheet": "icon_somo",
    "spriteCell": 26,
    "bundleItems": [
      {
        "itemId": 25127,
        "type": 25,
        "typeId": 127,
        "name": "Esencia Esporitu",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 26
      },
      {
        "itemId": 25123,
        "type": 25,
        "typeId": 123,
        "name": "Cristal Mogico",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 94
      }
    ]
  },
  {
    "index": 89,
    "code": "TY3_CS_0001",
    "name": "Paquete  Runas",
    "price": 0,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 100131,
    "spriteSheet": "icon_somo2",
    "spriteCell": 65,
    "bundleItems": [
      {
        "itemId": 100131,
        "type": 100,
        "typeId": 131,
        "name": "Runa Transportadora - La Capital",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 65
      },
      {
        "itemId": 100133,
        "type": 100,
        "typeId": 133,
        "name": "Runa Transportadora - Arena",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 65
      },
      {
        "itemId": 100132,
        "type": 100,
        "typeId": 132,
        "name": "Runa Transportadora - Contrabando",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 65
      },
      {
        "itemId": 100138,
        "type": 100,
        "typeId": 138,
        "name": "Piedra Teleportadora a Gremio",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 65
      },
      {
        "itemId": 100065,
        "type": 100,
        "typeId": 65,
        "name": "Piedra Teleportadora",
        "qty": 255,
        "reqLevel": 0,
        "spriteSheet": "icon_somo2",
        "spriteCell": 65
      }
    ]
  },
  {
    "index": 90,
    "code": "TY2_UP_0016",
    "name": "Encantos  Armas Lv 30",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25157,
    "spriteSheet": "icon_somo",
    "spriteCell": 94,
    "bundleItems": [
      {
        "itemId": 25157,
        "type": 25,
        "typeId": 157,
        "name": "Cristal Fantasma",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 94
      },
      {
        "itemId": 25137,
        "type": 25,
        "typeId": 137,
        "name": "Nocleo Esporitu",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 95
      },
      {
        "itemId": 25161,
        "type": 25,
        "typeId": 161,
        "name": "Nocleo Fantasma",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 93
      }
    ]
  },
  {
    "index": 91,
    "code": "TY2_UP_0017",
    "name": "Encantos Armas Lv 59 Diosa",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25242,
    "spriteSheet": "icon_somo",
    "spriteCell": 167,
    "bundleItems": [
      {
        "itemId": 25242,
        "type": 25,
        "typeId": 242,
        "name": "Paoo Mogico Celestial",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 167
      },
      {
        "itemId": 25241,
        "type": 25,
        "typeId": 241,
        "name": "Alma Sacra",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 166
      }
    ]
  },
  {
    "index": 92,
    "code": "TY2_UP_0011",
    "name": "Encantos sets Lv 15",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25123,
    "spriteSheet": "icon_somo",
    "spriteCell": 94,
    "bundleItems": [
      {
        "itemId": 25123,
        "type": 25,
        "typeId": 123,
        "name": "Cristal Mogico",
        "qty": 50,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 94
      },
      {
        "itemId": 25091,
        "type": 25,
        "typeId": 91,
        "name": "Cuero Aspero",
        "qty": 50,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 80
      }
    ]
  },
  {
    "index": 93,
    "code": "TY2_UP_0012",
    "name": "Encantos sets Lv 30",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 25160,
    "spriteSheet": "icon_somo",
    "spriteCell": 93,
    "bundleItems": [
      {
        "itemId": 25160,
        "type": 25,
        "typeId": 160,
        "name": "Nocleo Anima",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 93
      },
      {
        "itemId": 25132,
        "type": 25,
        "typeId": 132,
        "name": "Esencia Pesadilla",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 26
      },
      {
        "itemId": 25097,
        "type": 25,
        "typeId": 97,
        "name": "Cuero Salvaje Aspero",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 80
      },
      {
        "itemId": 25147,
        "type": 25,
        "typeId": 147,
        "name": "Nocleo Manito",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 95
      },
      {
        "itemId": 25133,
        "type": 25,
        "typeId": 133,
        "name": "Esencia de Bruja",
        "qty": 120,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 26
      }
    ]
  },
  {
    "index": 94,
    "code": "TY2_UP_0013",
    "name": "Encantos sets Lv 55+ Free",
    "price": 0,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 44067,
    "spriteSheet": "icon_somo",
    "spriteCell": 80,
    "bundleItems": [
      {
        "itemId": 44067,
        "type": 44,
        "typeId": 67,
        "name": "Cuero de Animal Desortico",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 80
      },
      {
        "itemId": 44082,
        "type": 44,
        "typeId": 82,
        "name": "Cristal Desortico",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 25
      },
      {
        "itemId": 44069,
        "type": 44,
        "typeId": 69,
        "name": "Piedra Negra EnsangrentadAdamas",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 87
      },
      {
        "itemId": 44076,
        "type": 44,
        "typeId": 76,
        "name": "Esencia Desortica",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 26
      },
      {
        "itemId": 44068,
        "type": 44,
        "typeId": 68,
        "name": "Runa de Mago Negro",
        "qty": 120,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 85
      },
      {
        "itemId": 25240,
        "type": 25,
        "typeId": 240,
        "name": "Pluma de Angel",
        "qty": 30,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 165
      }
    ]
  },
  {
    "index": 95,
    "code": "TY2_UP_0018",
    "name": "Encantos Armas Diosa",
    "price": 50,
    "tab": "Buffs",
    "reqLevel": 1,
    "itemId": 44072,
    "spriteSheet": "icon_somo",
    "spriteCell": 24,
    "bundleItems": [
      {
        "itemId": 44072,
        "type": 44,
        "typeId": 72,
        "name": "Nocleo Establo Erden",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 24
      },
      {
        "itemId": 44058,
        "type": 44,
        "typeId": 58,
        "name": "Esencia de  veneno Mortofero",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 40
      },
      {
        "itemId": 44061,
        "type": 44,
        "typeId": 61,
        "name": "Cuero de Escorpion",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 81
      }
    ]
  },
  {
    "index": 96,
    "code": "TY6_PET_0009",
    "name": "PETS voladores y otros",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 121006,
    "spriteSheet": "icon_Wing",
    "spriteCell": 5,
    "bundleItems": [
      {
        "itemId": 121006,
        "type": 121,
        "typeId": 6,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 5
      },
      {
        "itemId": 121007,
        "type": 121,
        "typeId": 7,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 6
      },
      {
        "itemId": 121008,
        "type": 121,
        "typeId": 8,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 7
      },
      {
        "itemId": 121009,
        "type": 121,
        "typeId": 9,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 8
      },
      {
        "itemId": 121010,
        "type": 121,
        "typeId": 10,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 9
      },
      {
        "itemId": 121011,
        "type": 121,
        "typeId": 11,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 10
      },
      {
        "itemId": 121012,
        "type": 121,
        "typeId": 12,
        "name": "wing bag",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 11
      },
      {
        "itemId": 120048,
        "type": 120,
        "typeId": 48,
        "name": "Cabra",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 47
      },
      {
        "itemId": 120049,
        "type": 120,
        "typeId": 49,
        "name": "perro cruz roja",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 48
      },
      {
        "itemId": 120050,
        "type": 120,
        "typeId": 50,
        "name": "tigre blanco",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 49
      },
      {
        "itemId": 120051,
        "type": 120,
        "typeId": 51,
        "name": "caballo fantasma",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 50
      },
      {
        "itemId": 120052,
        "type": 120,
        "typeId": 52,
        "name": "troll",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 51
      },
      {
        "itemId": 120053,
        "type": 120,
        "typeId": 53,
        "name": "lady roja",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 52
      },
      {
        "itemId": 120054,
        "type": 120,
        "typeId": 54,
        "name": "espadachin",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 53
      },
      {
        "itemId": 120055,
        "type": 120,
        "typeId": 55,
        "name": "gordo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 54
      },
      {
        "itemId": 120056,
        "type": 120,
        "typeId": 56,
        "name": "rata dorada",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 55
      },
      {
        "itemId": 120057,
        "type": 120,
        "typeId": 57,
        "name": "toro",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 56
      },
      {
        "itemId": 120058,
        "type": 120,
        "typeId": 58,
        "name": "franki",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 57
      },
      {
        "itemId": 120059,
        "type": 120,
        "typeId": 59,
        "name": "Lobo Feros",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 58
      },
      {
        "itemId": 120060,
        "type": 120,
        "typeId": 60,
        "name": "Espantapojaros Halloween",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 59
      },
      {
        "itemId": 120061,
        "type": 120,
        "typeId": 61,
        "name": "Payaso de Halloween",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 60
      },
      {
        "itemId": 120062,
        "type": 120,
        "typeId": 62,
        "name": "Fantasma",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 61
      }
    ]
  },
  {
    "index": 97,
    "code": "TY6_PET_0010",
    "name": "Set Adamas Diosa  L/D",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 17046,
    "spriteSheet": "17",
    "spriteCell": 38,
    "bundleItems": [
      {
        "itemId": 17046,
        "type": 17,
        "typeId": 46,
        "name": "Armadura Adamos Dragón",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "17",
        "spriteCell": 38
      },
      {
        "itemId": 18046,
        "type": 18,
        "typeId": 46,
        "name": "Pantalon Adamos Dragón",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "18",
        "spriteCell": 37
      },
      {
        "itemId": 20046,
        "type": 20,
        "typeId": 46,
        "name": "Guantaletes Adamos Dragón",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "20",
        "spriteCell": 32
      },
      {
        "itemId": 21046,
        "type": 21,
        "typeId": 46,
        "name": "Botas Adamos Dragón",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "21",
        "spriteCell": 32
      },
      {
        "itemId": 16046,
        "type": 16,
        "typeId": 46,
        "name": "Casco Adamos Dragón",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "16",
        "spriteCell": 45
      }
    ]
  },
  {
    "index": 98,
    "code": "TY6_PET_0011",
    "name": "Set Pitón Diosa R/A",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 17131,
    "spriteSheet": "17",
    "spriteCell": 39,
    "bundleItems": [
      {
        "itemId": 17131,
        "type": 17,
        "typeId": 131,
        "name": "Armadura Dragón Diosa",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "17",
        "spriteCell": 39
      },
      {
        "itemId": 18131,
        "type": 18,
        "typeId": 131,
        "name": "Pantalon Dragón Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "18",
        "spriteCell": 38
      },
      {
        "itemId": 20131,
        "type": 20,
        "typeId": 131,
        "name": "Guantaletes Dragón Diosa",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "20",
        "spriteCell": 38
      },
      {
        "itemId": 21131,
        "type": 21,
        "typeId": 131,
        "name": "Botas Dragón Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "21",
        "spriteCell": 38
      },
      {
        "itemId": 16131,
        "type": 16,
        "typeId": 131,
        "name": "Casco Dragón Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "16",
        "spriteCell": 54
      }
    ]
  },
  {
    "index": 99,
    "code": "TY6_PET_0012",
    "name": "Set Anor Diosa M/P",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 17216,
    "spriteSheet": "17",
    "spriteCell": 37,
    "bundleItems": [
      {
        "itemId": 17216,
        "type": 17,
        "typeId": 216,
        "name": "Armadura Anor Diosa",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "17",
        "spriteCell": 37
      },
      {
        "itemId": 18216,
        "type": 18,
        "typeId": 216,
        "name": "Pantalon Anor Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "18",
        "spriteCell": 36
      },
      {
        "itemId": 20216,
        "type": 20,
        "typeId": 216,
        "name": "Guantaletes Anor Diosa",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "20",
        "spriteCell": 36
      },
      {
        "itemId": 21216,
        "type": 21,
        "typeId": 216,
        "name": "Botas Anor Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "21",
        "spriteCell": 36
      },
      {
        "itemId": 16216,
        "type": 16,
        "typeId": 216,
        "name": "Casco Anor Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "16",
        "spriteCell": 52
      }
    ]
  },
  {
    "index": 100,
    "code": "TY6_PET_0013",
    "name": "Set Adamas Diosa W/G",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 32046,
    "spriteSheet": "32",
    "spriteCell": 38,
    "bundleItems": [
      {
        "itemId": 32046,
        "type": 32,
        "typeId": 46,
        "name": "Protector Adamos Diosa",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "32",
        "spriteCell": 38
      },
      {
        "itemId": 33046,
        "type": 33,
        "typeId": 46,
        "name": "Medias Adamos Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "33",
        "spriteCell": 37
      },
      {
        "itemId": 35046,
        "type": 35,
        "typeId": 46,
        "name": "Guantes Adamos Diosa",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "35",
        "spriteCell": 37
      },
      {
        "itemId": 36046,
        "type": 36,
        "typeId": 46,
        "name": "Zapatos Adamos Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "36",
        "spriteCell": 37
      },
      {
        "itemId": 31046,
        "type": 31,
        "typeId": 46,
        "name": "Casquete Adamos Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "31",
        "spriteCell": 53
      }
    ]
  },
  {
    "index": 101,
    "code": "TY6_PET_0014",
    "name": "Set Pitón Diosa  H/A",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 32131,
    "spriteSheet": "32",
    "spriteCell": 39,
    "bundleItems": [
      {
        "itemId": 32131,
        "type": 32,
        "typeId": 131,
        "name": "Protector Pitón Diosa",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "32",
        "spriteCell": 39
      },
      {
        "itemId": 33131,
        "type": 33,
        "typeId": 131,
        "name": "Medias Pitón Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "33",
        "spriteCell": 38
      },
      {
        "itemId": 35131,
        "type": 35,
        "typeId": 131,
        "name": "Guantes Pitón Diosa",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "35",
        "spriteCell": 38
      },
      {
        "itemId": 36131,
        "type": 36,
        "typeId": 131,
        "name": "Zapatos Pitón Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "36",
        "spriteCell": 38
      },
      {
        "itemId": 31131,
        "type": 31,
        "typeId": 131,
        "name": "Casquete Pitón Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "31",
        "spriteCell": 54
      }
    ]
  },
  {
    "index": 102,
    "code": "TY6_PET_0015",
    "name": "Set Ermitao Diosa P/O",
    "price": 20000,
    "tab": "Packages",
    "reqLevel": 53,
    "itemId": 32216,
    "spriteSheet": "32",
    "spriteCell": 37,
    "bundleItems": [
      {
        "itemId": 32216,
        "type": 32,
        "typeId": 216,
        "name": "Protector Ermitaoo Diosa",
        "qty": 4,
        "reqLevel": 53,
        "spriteSheet": "32",
        "spriteCell": 37
      },
      {
        "itemId": 33216,
        "type": 33,
        "typeId": 216,
        "name": "Medias Ermitaoo Diosa",
        "qty": 1,
        "reqLevel": 52,
        "spriteSheet": "33",
        "spriteCell": 36
      },
      {
        "itemId": 35216,
        "type": 35,
        "typeId": 216,
        "name": "Guantes Ermitaoo Diosa",
        "qty": 1,
        "reqLevel": 50,
        "spriteSheet": "35",
        "spriteCell": 36
      },
      {
        "itemId": 36216,
        "type": 36,
        "typeId": 216,
        "name": "Zapatos Ermitaoo Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "36",
        "spriteCell": 36
      },
      {
        "itemId": 31216,
        "type": 31,
        "typeId": 216,
        "name": "Casquete Ermitaoo Diosa",
        "qty": 1,
        "reqLevel": 51,
        "spriteSheet": "31",
        "spriteCell": 52
      }
    ]
  },
  {
    "index": 103,
    "code": "TY1_0017",
    "name": "Cuura Perfecta",
    "price": 5000,
    "tab": "Essentials",
    "reqLevel": 1,
    "itemId": 25234,
    "spriteSheet": "icon_somo",
    "spriteCell": 55,
    "bundleItems": [
      {
        "itemId": 25234,
        "type": 25,
        "typeId": 234,
        "name": "Pergamino Cura Perfecta",
        "qty": 100,
        "reqLevel": 0,
        "spriteSheet": "icon_somo",
        "spriteCell": 55
      }
    ]
  },
  {
    "index": 104,
    "code": "TY1_0018",
    "name": "Intocables lvl3",
    "price": 5000,
    "tab": "Essentials",
    "reqLevel": 45,
    "itemId": 44101,
    "spriteSheet": "icon_somo",
    "spriteCell": 24,
    "bundleItems": [
      {
        "itemId": 44101,
        "type": 44,
        "typeId": 101,
        "name": "Pócima Intocable Lv3",
        "qty": 100,
        "reqLevel": 45,
        "spriteSheet": "icon_somo",
        "spriteCell": 24
      }
    ]
  },
  {
    "index": 105,
    "code": "TY6_PET_0016",
    "name": "Nuevos Pets",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 120022,
    "spriteSheet": "icon_pet",
    "spriteCell": 21,
    "bundleItems": [
      {
        "itemId": 120022,
        "type": 120,
        "typeId": 22,
        "name": "MK-1",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 21
      },
      {
        "itemId": 120023,
        "type": 120,
        "typeId": 23,
        "name": "MK2",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 22
      },
      {
        "itemId": 120024,
        "type": 120,
        "typeId": 24,
        "name": "MK3",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 23
      },
      {
        "itemId": 120025,
        "type": 120,
        "typeId": 25,
        "name": "MK4",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 24
      },
      {
        "itemId": 120026,
        "type": 120,
        "typeId": 26,
        "name": "MK5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 25
      },
      {
        "itemId": 120027,
        "type": 120,
        "typeId": 27,
        "name": "MK6",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 26
      },
      {
        "itemId": 120028,
        "type": 120,
        "typeId": 28,
        "name": "MK7",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 27
      },
      {
        "itemId": 120031,
        "type": 120,
        "typeId": 31,
        "name": "MK8",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 30
      },
      {
        "itemId": 120032,
        "type": 120,
        "typeId": 32,
        "name": "MK-9",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 31
      },
      {
        "itemId": 120033,
        "type": 120,
        "typeId": 33,
        "name": "MK-10",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 32
      },
      {
        "itemId": 120034,
        "type": 120,
        "typeId": 34,
        "name": "Draculina",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 33
      },
      {
        "itemId": 120035,
        "type": 120,
        "typeId": 35,
        "name": "Corupta",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 34
      },
      {
        "itemId": 120036,
        "type": 120,
        "typeId": 36,
        "name": "golem verde",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 35
      },
      {
        "itemId": 120037,
        "type": 120,
        "typeId": 37,
        "name": "golem azul",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 36
      },
      {
        "itemId": 120038,
        "type": 120,
        "typeId": 38,
        "name": "golem dorado",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 37
      },
      {
        "itemId": 120039,
        "type": 120,
        "typeId": 39,
        "name": "leon blanco",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 38
      },
      {
        "itemId": 120040,
        "type": 120,
        "typeId": 40,
        "name": "albitro",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 39
      },
      {
        "itemId": 120041,
        "type": 120,
        "typeId": 41,
        "name": "escorpin rojo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 40
      },
      {
        "itemId": 120042,
        "type": 120,
        "typeId": 42,
        "name": "gallo rojo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 41
      },
      {
        "itemId": 120043,
        "type": 120,
        "typeId": 43,
        "name": "rana",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 42
      },
      {
        "itemId": 120044,
        "type": 120,
        "typeId": 44,
        "name": "Lady fantasma",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 43
      },
      {
        "itemId": 120045,
        "type": 120,
        "typeId": 45,
        "name": "conejita  bug",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 44
      },
      {
        "itemId": 120046,
        "type": 120,
        "typeId": 46,
        "name": "pez globo   bug",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 45
      },
      {
        "itemId": 120047,
        "type": 120,
        "typeId": 47,
        "name": "Cerdo pistolero bug",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 46
      }
    ]
  },
  {
    "index": 106,
    "code": "TY6_PET_0017",
    "name": "Nuevas alas",
    "price": 0,
    "tab": "Wings",
    "reqLevel": 1,
    "itemId": 121013,
    "spriteSheet": "icon_Wing",
    "spriteCell": 13,
    "bundleItems": [
      {
        "itemId": 121013,
        "type": 121,
        "typeId": 13,
        "name": "ALAS DRAGON1",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 13
      },
      {
        "itemId": 121014,
        "type": 121,
        "typeId": 14,
        "name": "ALAS DRAGON2",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 13
      },
      {
        "itemId": 121015,
        "type": 121,
        "typeId": 15,
        "name": "ALAS DRAGON3",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 14
      },
      {
        "itemId": 121016,
        "type": 121,
        "typeId": 16,
        "name": "ALAS DRAGON4",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 17
      },
      {
        "itemId": 121017,
        "type": 121,
        "typeId": 17,
        "name": "ALAS DRAGON5",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 16
      },
      {
        "itemId": 121018,
        "type": 121,
        "typeId": 18,
        "name": "ALAS DRAGON6",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 17
      },
      {
        "itemId": 121019,
        "type": 121,
        "typeId": 19,
        "name": "ALAS DRAGON7",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 18
      },
      {
        "itemId": 121020,
        "type": 121,
        "typeId": 20,
        "name": "ALAS DRAGON8",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 19
      },
      {
        "itemId": 121021,
        "type": 121,
        "typeId": 21,
        "name": "ALAS DRAGON9",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 20
      },
      {
        "itemId": 121022,
        "type": 121,
        "typeId": 22,
        "name": "ALAS DRAGON10",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 21
      },
      {
        "itemId": 121023,
        "type": 121,
        "typeId": 23,
        "name": "ALAS DRAGON11",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 22
      },
      {
        "itemId": 121024,
        "type": 121,
        "typeId": 24,
        "name": "ALAS DRAGON12",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 26
      },
      {
        "itemId": 121026,
        "type": 121,
        "typeId": 26,
        "name": "ALAS ROJAS DEMONIACAS",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 25
      },
      {
        "itemId": 121027,
        "type": 121,
        "typeId": 27,
        "name": "ALAS LILA  FANTASIA",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 26
      },
      {
        "itemId": 121029,
        "type": 121,
        "typeId": 29,
        "name": "ALAS DE REALEZA",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 1
      },
      {
        "itemId": 121032,
        "type": 121,
        "typeId": 32,
        "name": "ALAS AZUL MALIGNAS",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 4
      },
      {
        "itemId": 121033,
        "type": 121,
        "typeId": 33,
        "name": "ALAS ALAS HERRA",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 5
      },
      {
        "itemId": 121040,
        "type": 121,
        "typeId": 40,
        "name": "ALAS VERDE FANTASIA",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_Wing",
        "spriteCell": 13
      }
    ]
  },
  {
    "index": 107,
    "code": "TY6_PET_0018",
    "name": "pets 2020",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 120104,
    "spriteSheet": "icon_pet",
    "spriteCell": 103,
    "bundleItems": [
      {
        "itemId": 120104,
        "type": 120,
        "typeId": 104,
        "name": "fruta",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 103
      },
      {
        "itemId": 120114,
        "type": 120,
        "typeId": 114,
        "name": "Oveja Peluche",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 113
      },
      {
        "itemId": 120115,
        "type": 120,
        "typeId": 115,
        "name": "manga",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 114
      },
      {
        "itemId": 120100,
        "type": 120,
        "typeId": 100,
        "name": "AVE",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 99
      },
      {
        "itemId": 120093,
        "type": 120,
        "typeId": 93,
        "name": "Dragón",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 27
      },
      {
        "itemId": 120094,
        "type": 120,
        "typeId": 94,
        "name": "Funko",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 93
      },
      {
        "itemId": 120095,
        "type": 120,
        "typeId": 95,
        "name": "rana",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 94
      },
      {
        "itemId": 120099,
        "type": 120,
        "typeId": 99,
        "name": "ciber rino",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 98
      },
      {
        "itemId": 120101,
        "type": 120,
        "typeId": 101,
        "name": "3 cabesas",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 100
      },
      {
        "itemId": 120097,
        "type": 120,
        "typeId": 97,
        "name": "LEON",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 96
      },
      {
        "itemId": 120098,
        "type": 120,
        "typeId": 98,
        "name": "shandocan",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 97
      }
    ]
  },
  {
    "index": 108,
    "code": "TY6_PET_0019",
    "name": "Pets 2020",
    "price": 0,
    "tab": "Pets",
    "reqLevel": 1,
    "itemId": 120049,
    "spriteSheet": "icon_pet",
    "spriteCell": 48,
    "bundleItems": [
      {
        "itemId": 120049,
        "type": 120,
        "typeId": 49,
        "name": "perro cruz roja",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 48
      },
      {
        "itemId": 120068,
        "type": 120,
        "typeId": 68,
        "name": "jabali oro",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 67
      },
      {
        "itemId": 120069,
        "type": 120,
        "typeId": 69,
        "name": "fox china",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 68
      },
      {
        "itemId": 120070,
        "type": 120,
        "typeId": 70,
        "name": "vampiresa",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 69
      },
      {
        "itemId": 120073,
        "type": 120,
        "typeId": 73,
        "name": "gini",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 72
      },
      {
        "itemId": 120074,
        "type": 120,
        "typeId": 74,
        "name": "gatituu",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 73
      },
      {
        "itemId": 120075,
        "type": 120,
        "typeId": 75,
        "name": "perrituu",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 74
      },
      {
        "itemId": 120076,
        "type": 120,
        "typeId": 76,
        "name": "alien",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 75
      },
      {
        "itemId": 120077,
        "type": 120,
        "typeId": 77,
        "name": "espiritu morado",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 76
      },
      {
        "itemId": 120079,
        "type": 120,
        "typeId": 79,
        "name": "osituu",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 78
      },
      {
        "itemId": 120082,
        "type": 120,
        "typeId": 82,
        "name": "Espiritu Dragón",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 27
      },
      {
        "itemId": 120084,
        "type": 120,
        "typeId": 84,
        "name": "nene",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 83
      },
      {
        "itemId": 120085,
        "type": 120,
        "typeId": 85,
        "name": "luna",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 84
      },
      {
        "itemId": 120086,
        "type": 120,
        "typeId": 86,
        "name": "gato volador",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 85
      },
      {
        "itemId": 120102,
        "type": 120,
        "typeId": 102,
        "name": "Espiritu rojo",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 101
      },
      {
        "itemId": 120155,
        "type": 120,
        "typeId": 155,
        "name": "Tiburon",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 23
      },
      {
        "itemId": 120178,
        "type": 120,
        "typeId": 178,
        "name": "Calabasin",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 46
      },
      {
        "itemId": 120179,
        "type": 120,
        "typeId": 179,
        "name": "Pajaraco",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 47
      },
      {
        "itemId": 120180,
        "type": 120,
        "typeId": 180,
        "name": "bebe rex",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 48
      },
      {
        "itemId": 120181,
        "type": 120,
        "typeId": 181,
        "name": "Champion",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 49
      },
      {
        "itemId": 120182,
        "type": 120,
        "typeId": 182,
        "name": "Ardilita",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 50
      },
      {
        "itemId": 120183,
        "type": 120,
        "typeId": 183,
        "name": "Fantasmita",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 51
      },
      {
        "itemId": 120184,
        "type": 120,
        "typeId": 184,
        "name": "cerdo dark",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 52
      },
      {
        "itemId": 120185,
        "type": 120,
        "typeId": 185,
        "name": "cerdo chino",
        "qty": 1,
        "reqLevel": 1,
        "spriteSheet": "icon_pet",
        "spriteCell": 53
      }
    ]
  }
];

export const SERVER_PRODUCTS_BY_CODE: Record<string, ServerProductEntry> = Object.fromEntries(
  SERVER_PRODUCT_LIST.map((p) => [p.code, p])
);

export interface ShaiyaItemPairMeta {
  id: number;
  name: string;
  reqLevel: number;
  effect: number;
  slot: number;
  buy: number;
  sheet: string;
  cell: number;
}

export const SHAIYA_ITEM_META_BY_PAIR: Record<string, ShaiyaItemPairMeta> = {"1:24": {"id": 1024, "name": "Espada de Plata Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 25200, "sheet": "01", "cell": 3}, "1:55": {"id": 1055, "name": "Espada Damasco Legendaria", "reqLevel": 29, "effect": 0, "slot": 5, "buy": 324700, "sheet": "01", "cell": 8}, "1:120": {"id": 1120, "name": "Falcata Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1371150, "sheet": "01", "cell": 14}, "2:24": {"id": 2024, "name": "Divider Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 41600, "sheet": "02", "cell": 3}, "2:120": {"id": 2120, "name": "Falats Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1666060, "sheet": "02", "cell": 15}, "3:55": {"id": 3055, "name": "Destructor Legendario", "reqLevel": 29, "effect": 0, "slot": 5, "buy": 324700, "sheet": "03", "cell": 8}, "3:120": {"id": 3120, "name": "Hacha de Vigor Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1371150, "sheet": "03", "cell": 14}, "4:24": {"id": 4024, "name": "Gran Hacha Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 41600, "sheet": "04", "cell": 3}, "4:120": {"id": 4120, "name": "Sofos Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1666060, "sheet": "04", "cell": 14}, "5:24": {"id": 5024, "name": "Espada de Plata Doble Heroico", "reqLevel": 12, "effect": 0, "slot": 4, "buy": 33900, "sheet": "05", "cell": 7}, "5:29": {"id": 5029, "name": "Hacha de Plata Doble Heroico", "reqLevel": 12, "effect": 0, "slot": 4, "buy": 33900, "sheet": "05", "cell": 9}, "5:55": {"id": 5055, "name": "Abismo Doble Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 384900, "sheet": "05", "cell": 16}, "5:60": {"id": 5060, "name": "Hellraiser Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 384900, "sheet": "05", "cell": 15}, "5:155": {"id": 5155, "name": "Arupion Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1571680, "sheet": "05", "cell": 31}, "5:160": {"id": 5160, "name": "Sofos Diosa Karma", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1571680, "sheet": "05", "cell": 30}, "6:24": {"id": 6024, "name": "Pica Heroico", "reqLevel": 14, "effect": 0, "slot": 4, "buy": 54500, "sheet": "06", "cell": 7}, "6:29": {"id": 6029, "name": "Glaive Heroico", "reqLevel": 14, "effect": 0, "slot": 4, "buy": 54500, "sheet": "06", "cell": 9}, "6:45": {"id": 6045, "name": "Partisano Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 281900, "sheet": "06", "cell": 16}, "6:50": {"id": 6050, "name": "Hacha Vara Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 281900, "sheet": "06", "cell": 18}, "6:155": {"id": 6155, "name": "Espectro Diosa", "reqLevel": 55, "effect": 0, "slot": 6, "buy": 1911250, "sheet": "06", "cell": 33}, "6:160": {"id": 6160, "name": "Kistaz Diosa", "reqLevel": 55, "effect": 0, "slot": 6, "buy": 1911250, "sheet": "06", "cell": 32}, "7:24": {"id": 7024, "name": "Maza de Guerra Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 25200, "sheet": "07", "cell": 8}, "7:29": {"id": 7029, "name": "Garrote Espinado Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 25200, "sheet": "07", "cell": 10}, "7:55": {"id": 7055, "name": "Puerta al Cielo Legendario", "reqLevel": 29, "effect": 0, "slot": 5, "buy": 324700, "sheet": "07", "cell": 18}, "7:60": {"id": 7060, "name": "Martillo Caos Legendario", "reqLevel": 29, "effect": 0, "slot": 5, "buy": 324700, "sheet": "07", "cell": 17}, "7:155": {"id": 7155, "name": "Siderrosa Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1371150, "sheet": "07", "cell": 35}, "7:160": {"id": 7160, "name": "Independencia Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1371150, "sheet": "07", "cell": 34}, "8:24": {"id": 8024, "name": "Martillo Pesado Heroico", "reqLevel": 12, "effect": 0, "slot": 4, "buy": 36700, "sheet": "08", "cell": 6}, "8:29": {"id": 8029, "name": "Macana Doble Heroico", "reqLevel": 12, "effect": 0, "slot": 4, "buy": 36700, "sheet": "08", "cell": 8}, "8:55": {"id": 8055, "name": "Furia Tormentosa Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 417000, "sheet": "08", "cell": 15}, "8:60": {"id": 8060, "name": "Lete Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 417000, "sheet": "08", "cell": 14}, "8:155": {"id": 8155, "name": "Plazmo Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1702690, "sheet": "08", "cell": 30}, "8:160": {"id": 8160, "name": "Guerra Infernal Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1702690, "sheet": "08", "cell": 29}, "9:24": {"id": 9024, "name": "Cuchilla As Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 38500, "sheet": "09", "cell": 5}, "9:45": {"id": 9045, "name": "Cuchilla Unicornio Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 216600, "sheet": "09", "cell": 11}, "9:150": {"id": 9150, "name": "Karma Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1542640, "sheet": "09", "cell": 22}, "10:24": {"id": 10024, "name": "Espada Corta Liviana Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22400, "sheet": "10", "cell": 5}, "10:55": {"id": 10055, "name": "Apsaras Legendario", "reqLevel": 29, "effect": 0, "slot": 5, "buy": 289000, "sheet": "10", "cell": 13}, "10:150": {"id": 10150, "name": "Aerox Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 1079430, "sheet": "10", "cell": 24}, "11:24": {"id": 11024, "name": "Jabalina Perforadora Heroico", "reqLevel": 14, "effect": 0, "slot": 4, "buy": 54500, "sheet": "11", "cell": 4}, "11:45": {"id": 11045, "name": "Jabalina Espectro Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 281900, "sheet": "11", "cell": 8}, "11:120": {"id": 11120, "name": "Arktis Diosa", "reqLevel": 55, "effect": 0, "slot": 6, "buy": 1911250, "sheet": "11", "cell": 17}, "12:24": {"id": 12024, "name": "Vara Cruciforme Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22400, "sheet": "12", "cell": 9}, "12:29": {"id": 12029, "name": "Ave Negra Heroico", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22400, "sheet": "12", "cell": 11}, "12:55": {"id": 12055, "name": "Rosa Zafiro Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 214400, "sheet": "12", "cell": 20}, "12:60": {"id": 12060, "name": "Sangre Congelada Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 214400, "sheet": "12", "cell": 19}, "12:165": {"id": 12165, "name": "Tifon Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 1290410, "sheet": "12", "cell": 36}, "12:170": {"id": 12170, "name": "Equidna Diosa", "reqLevel": 46, "effect": 0, "slot": 6, "buy": 1290410, "sheet": "12", "cell": 38}, "13:24": {"id": 13024, "name": "Arco Compuesto Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 41600, "sheet": "13", "cell": 7}, "13:29": {"id": 13029, "name": "Arco de Campo Compuesto Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 41600, "sheet": "13", "cell": 9}, "13:45": {"id": 13045, "name": "Arco de Asedio Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 233900, "sheet": "13", "cell": 15}, "13:50": {"id": 13050, "name": "Arco de Campo Asedio LegeNovato", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 233900, "sheet": "13", "cell": 17}, "13:155": {"id": 13155, "name": "Fuerza de Merlon Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1666060, "sheet": "13", "cell": 31}, "13:160": {"id": 13160, "name": "Susto de Yucon Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1666060, "sheet": "13", "cell": 30}, "14:24": {"id": 14024, "name": "Arco Relompago Heroico", "reqLevel": 14, "effect": 0, "slot": 4, "buy": 54500, "sheet": "14", "cell": 4}, "14:45": {"id": 14045, "name": "Resvelgro Legendario", "reqLevel": 26, "effect": 0, "slot": 5, "buy": 281900, "sheet": "14", "cell": 8}, "14:120": {"id": 14120, "name": "Tiro Celeste Diosa", "reqLevel": 55, "effect": 0, "slot": 6, "buy": 1911250, "sheet": "14", "cell": 17}, "15:24": {"id": 15024, "name": "Garra de Hierro Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 38500, "sheet": "15", "cell": 4}, "15:40": {"id": 15040, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "15", "cell": 17}, "15:150": {"id": 15150, "name": "Diente de Fuma Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1542640, "sheet": "15", "cell": 19}, "16:2": {"id": 16002, "name": "Casco Metal", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "16", "cell": 15}, "16:20": {"id": 16020, "name": "Casco Espejismo Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "16", "cell": 29}, "16:41": {"id": 16041, "name": "Casco NorteDiurno", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "16", "cell": 54}, "16:46": {"id": 16046, "name": "Casco Adamos Dragón", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "16", "cell": 45}, "16:85": {"id": 16085, "name": "Casco Cuero Duro", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "16", "cell": 14}, "16:105": {"id": 16105, "name": "Casco Unicornio Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "16", "cell": 27}, "16:127": {"id": 16127, "name": "Casco Rafinerte", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "16", "cell": 53}, "16:131": {"id": 16131, "name": "Casco Dragón Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "16", "cell": 54}, "16:172": {"id": 16172, "name": "Casco Quine", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "16", "cell": 14}, "16:190": {"id": 16190, "name": "Casco Loxe Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "16", "cell": 28}, "16:211": {"id": 16211, "name": "Casco Ofiston", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "16", "cell": 53}, "16:216": {"id": 16216, "name": "Casco Anor Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "16", "cell": 52}, "17:5": {"id": 17005, "name": "Armadura de Bronce veneracion", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "17", "cell": 11}, "17:15": {"id": 17015, "name": "Armadura Enchapada Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "17", "cell": 19}, "17:41": {"id": 17041, "name": "Armadura NorteDiurno", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "17", "cell": 39}, "17:46": {"id": 17046, "name": "Armadura Adamos Dragón", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "17", "cell": 38}, "17:90": {"id": 17090, "name": "Armadura Cuero veneracion", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "17", "cell": 9}, "17:100": {"id": 17100, "name": "Armadura Terra Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "17", "cell": 20}, "17:127": {"id": 17127, "name": "Armadura Rafinerte", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "17", "cell": 38}, "17:131": {"id": 17131, "name": "Armadura Dragón Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "17", "cell": 39}, "17:175": {"id": 17175, "name": "Armadura Dendrón veneracion", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "17", "cell": 10}, "17:185": {"id": 17185, "name": "Armadura Totara Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "17", "cell": 21}, "17:211": {"id": 17211, "name": "Armadura Ofiston", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "17", "cell": 38}, "17:216": {"id": 17216, "name": "Armadura Anor Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "17", "cell": 37}, "18:5": {"id": 18005, "name": "Pantalon de Bronce veneracion", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "18", "cell": 8}, "18:15": {"id": 18015, "name": "Pantalon Enchapado Legendario", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "18", "cell": 19}, "18:41": {"id": 18041, "name": "Pantalon NorteDiurno", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "18", "cell": 38}, "18:46": {"id": 18046, "name": "Pantalon Adamos Dragón", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "18", "cell": 37}, "18:90": {"id": 18090, "name": "Pantalon de Cuero veneracion", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "18", "cell": 6}, "18:100": {"id": 18100, "name": "Pantalon Terra Legendario", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "18", "cell": 20}, "18:127": {"id": 18127, "name": "Pantalon Rafinerte", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "18", "cell": 37}, "18:131": {"id": 18131, "name": "Pantalon Dragón Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "18", "cell": 38}, "18:175": {"id": 18175, "name": "Pantalon Dendrón veneracion", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "18", "cell": 7}, "18:185": {"id": 18185, "name": "Pantalon Totara Atroz Lege", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "18", "cell": 11}, "18:211": {"id": 18211, "name": "Pantalon Ofiston", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "18", "cell": 37}, "18:216": {"id": 18216, "name": "Pantalon Anor Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "18", "cell": 36}, "19:24": {"id": 19024, "name": "Hoplon Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 34200, "sheet": "19", "cell": 3}, "19:45": {"id": 19045, "name": "Eltafon Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 192700, "sheet": "19", "cell": 7}, "19:120": {"id": 19120, "name": "Egida Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1373020, "sheet": "19", "cell": 13}, "20:5": {"id": 20005, "name": "Guantaletes de Bronce  veneracion", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "20", "cell": 6}, "20:15": {"id": 20015, "name": "Guantaletes Enchapado Lege", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "20", "cell": 9}, "20:41": {"id": 20041, "name": "Guantaletes NorteDiurno", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "20", "cell": 38}, "20:46": {"id": 20046, "name": "Guantaletes Adamos Dragón", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "20", "cell": 32}, "20:90": {"id": 20090, "name": "Guantaletes Cuero veneracion", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "20", "cell": 4}, "20:100": {"id": 20100, "name": "Guantaletes Terra Legendario", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "20", "cell": 20}, "20:127": {"id": 20127, "name": "Guantaletes Rafinerte", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "20", "cell": 37}, "20:131": {"id": 20131, "name": "Guantaletes Dragón Diosa", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "20", "cell": 38}, "20:175": {"id": 20175, "name": "Guantaletes Dendrón  veneracion Adamas", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "20", "cell": 5}, "20:185": {"id": 20185, "name": "Guantaletes Totara Legendario", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "20", "cell": 21}, "20:211": {"id": 20211, "name": "Guantaletes Ofiston", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "20", "cell": 37}, "20:216": {"id": 20216, "name": "Guantaletes Anor Diosa", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "20", "cell": 36}, "21:5": {"id": 21005, "name": "Botas Bronce veneracion", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "21", "cell": 7}, "21:15": {"id": 21015, "name": "Botas Enchapadas Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "21", "cell": 19}, "21:41": {"id": 21041, "name": "Botas NorteDiurno", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "21", "cell": 38}, "21:46": {"id": 21046, "name": "Botas Adamos Dragón", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "21", "cell": 32}, "21:90": {"id": 21090, "name": "Botas Cuero veneracion", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "21", "cell": 5}, "21:100": {"id": 21100, "name": "Botas Terra Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "21", "cell": 20}, "21:127": {"id": 21127, "name": "Botas Rafinerte", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "21", "cell": 37}, "21:131": {"id": 21131, "name": "Botas Dragón Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "21", "cell": 38}, "21:175": {"id": 21175, "name": "Botas Dendrón veneracion", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "21", "cell": 6}, "21:185": {"id": 21185, "name": "Botas Totara Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "21", "cell": 21}, "21:211": {"id": 21211, "name": "Botas Ofiston", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "21", "cell": 37}, "21:216": {"id": 21216, "name": "Botas Anor Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "21", "cell": 36}, "22:142": {"id": 22142, "name": "Anillo de Platino", "reqLevel": 60, "effect": 0, "slot": 6, "buy": 0, "sheet": "22", "cell": 52}, "22:156": {"id": 22156, "name": "Anillo Diosa", "reqLevel": 22, "effect": 0, "slot": 6, "buy": 175600, "sheet": "22", "cell": 51}, "22:253": {"id": 22253, "name": "Anillo", "reqLevel": 15, "effect": 0, "slot": 3, "buy": 0, "sheet": "22", "cell": 13}, "23:142": {"id": 23142, "name": "Collar de Platino", "reqLevel": 60, "effect": 0, "slot": 6, "buy": 0, "sheet": "23", "cell": 35}, "23:155": {"id": 23155, "name": "Collar Diosa", "reqLevel": 22, "effect": 0, "slot": 6, "buy": 175600, "sheet": "23", "cell": 36}, "23:248": {"id": 23248, "name": "Shaiya Dragón", "reqLevel": 15, "effect": 0, "slot": 3, "buy": 0, "sheet": "23", "cell": 31}, "25:91": {"id": 25091, "name": "Cuero Aspero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 80}, "25:97": {"id": 25097, "name": "Cuero Salvaje Aspero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 80}, "25:107": {"id": 25107, "name": "Cuero Salvaje", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 81}, "25:113": {"id": 25113, "name": "Carne Animal Gigante", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 78}, "25:114": {"id": 25114, "name": "Cuero Duro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 81}, "25:115": {"id": 25115, "name": "Piedra Rand", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 86}, "25:116": {"id": 25116, "name": "Polvo Aureo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 91}, "25:123": {"id": 25123, "name": "Cristal Mogico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 100000, "sheet": "icon_somo", "cell": 94}, "25:127": {"id": 25127, "name": "Esencia Esporitu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 100000, "sheet": "icon_somo", "cell": 26}, "25:132": {"id": 25132, "name": "Esencia Pesadilla", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 26}, "25:133": {"id": 25133, "name": "Esencia de Bruja", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 26}, "25:137": {"id": 25137, "name": "Nocleo Esporitu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 95}, "25:147": {"id": 25147, "name": "Nocleo Manito", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 95}, "25:151": {"id": 25151, "name": "Nocleo Tenebroso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 95}, "25:153": {"id": 25153, "name": "Pedazo Metal Aspero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 87}, "25:155": {"id": 25155, "name": "Piedra Magia de las Tinieblas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 94}, "25:157": {"id": 25157, "name": "Cristal Fantasma", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 94}, "25:160": {"id": 25160, "name": "Nocleo Anima", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 93}, "25:161": {"id": 25161, "name": "Nocleo Fantasma", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 93}, "25:200": {"id": 25200, "name": "Polvo Hierro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 91}, "25:203": {"id": 25203, "name": "Cuero Mogico Maldito", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 81}, "25:204": {"id": 25204, "name": "Piedra Gertine", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 87}, "25:234": {"id": 25234, "name": "Pergamino Cura Perfecta", "reqLevel": 0, "effect": 26, "slot": 0, "buy": 1120, "sheet": "icon_somo", "cell": 55}, "25:237": {"id": 25237, "name": "Nocleo Angelical", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 162}, "25:240": {"id": 25240, "name": "Pluma de Angel", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 165}, "25:241": {"id": 25241, "name": "Alma Sacra", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 166}, "25:242": {"id": 25242, "name": "Paoo Mogico Celestial", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 167}, "30:1": {"id": 30001, "name": "Lapis Artesanal LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 112}, "30:2": {"id": 30002, "name": "Lapis Artesanal LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 112}, "30:3": {"id": 30003, "name": "Lapis Artesanal LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 112}, "30:4": {"id": 30004, "name": "Lapis Artesanal LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 112}, "30:5": {"id": 30005, "name": "Lapis Artesanal LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 112}, "30:6": {"id": 30006, "name": "Lapis Artesanal LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 112}, "30:7": {"id": 30007, "name": "Lapis Artesanal LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 112}, "30:8": {"id": 30008, "name": "Lapis Seguro LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 113}, "30:9": {"id": 30009, "name": "Lapis Seguro LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 113}, "30:10": {"id": 30010, "name": "Lapis Seguro LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 113}, "30:11": {"id": 30011, "name": "Lapis Seguro LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 113}, "30:12": {"id": 30012, "name": "Lapis Seguro LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 113}, "30:13": {"id": 30013, "name": "Lapis Seguro LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 113}, "30:14": {"id": 30014, "name": "Lapis Seguro LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 113}, "30:15": {"id": 30015, "name": "Lapis Mostico LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 114}, "30:16": {"id": 30016, "name": "Lapis Mostico LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 114}, "30:17": {"id": 30017, "name": "Lapis Mostico LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 114}, "30:18": {"id": 30018, "name": "Lapis Mostico LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 114}, "30:19": {"id": 30019, "name": "Lapis Mostico LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 114}, "30:20": {"id": 30020, "name": "Lapis Mostico LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 114}, "30:21": {"id": 30021, "name": "Lapis Mostico LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 114}, "30:22": {"id": 30022, "name": "Lapis Sabiduroa LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 115}, "30:23": {"id": 30023, "name": "Lapis Sabiduroa LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 115}, "30:24": {"id": 30024, "name": "Lapis Sabiduroa LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 115}, "30:25": {"id": 30025, "name": "Lapis Sabiduroa LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 115}, "30:26": {"id": 30026, "name": "Lapis Sabiduroa LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 115}, "30:27": {"id": 30027, "name": "Lapis Sabiduroa LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 115}, "30:28": {"id": 30028, "name": "Lapis Sabiduroa LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 115}, "30:29": {"id": 30029, "name": "Lapis de Astucia LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 116}, "30:30": {"id": 30030, "name": "Lapis de Astucia LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 116}, "30:31": {"id": 30031, "name": "Lapis de Astucia LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 116}, "30:32": {"id": 30032, "name": "Lapis de Astucia LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 116}, "30:33": {"id": 30033, "name": "Lapis de Astucia LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 116}, "30:34": {"id": 30034, "name": "Lapis de Astucia LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 116}, "30:35": {"id": 30035, "name": "Lapis de Astucia LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 116}, "30:36": {"id": 30036, "name": "Lapis de Fortuna LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 117}, "30:37": {"id": 30037, "name": "Lapis de Fortuna LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 117}, "30:38": {"id": 30038, "name": "Lapis de Fortuna LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 117}, "30:39": {"id": 30039, "name": "Lapis de Fortuna LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 117}, "30:40": {"id": 30040, "name": "Lapis de Fortuna LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 117}, "30:41": {"id": 30041, "name": "Lapis de Fortuna LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 117}, "30:42": {"id": 30042, "name": "Lapis de Fortuna LV7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 117}, "30:43": {"id": 30043, "name": "Lapis Vida LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 6}, "30:44": {"id": 30044, "name": "Lapis Vida LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 6}, "30:45": {"id": 30045, "name": "Lapis Vida LV3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 6}, "30:46": {"id": 30046, "name": "Lapis Vida LV4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 6}, "30:47": {"id": 30047, "name": "Lapis Vida LV5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 6}, "30:48": {"id": 30048, "name": "Lapis Vida LV6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 6}, "30:49": {"id": 30049, "name": "Lapis Vida Max", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 6}, "30:50": {"id": 30050, "name": "Lapis Resistente LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 7}, "30:51": {"id": 30051, "name": "Lapis Resistente LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 7}, "30:52": {"id": 30052, "name": "Lapis Resistente LV3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 7}, "30:53": {"id": 30053, "name": "Lapis Resistente LV4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 7}, "30:54": {"id": 30054, "name": "Lapis Resistente LV5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 7}, "30:55": {"id": 30055, "name": "Lapis Resistente LV6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 7}, "30:56": {"id": 30056, "name": "Lapis Resistente Max", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 7}, "30:57": {"id": 30057, "name": "Lapis Mental LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 8}, "30:58": {"id": 30058, "name": "Lapis Mental LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 8}, "30:59": {"id": 30059, "name": "Lapis Mental LV3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 8}, "30:60": {"id": 30060, "name": "Lapis Mental LV4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 8}, "30:61": {"id": 30061, "name": "Lapis Mental LV5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 8}, "30:62": {"id": 30062, "name": "Lapis Mental LV6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 8}, "30:63": {"id": 30063, "name": "Lapis Mental Max", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 8}, "30:64": {"id": 30064, "name": "Lapis Veloz Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 9}, "30:65": {"id": 30065, "name": "Lapis Veloz Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 9}, "30:66": {"id": 30066, "name": "Lapis Veloz Max", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 9}, "30:67": {"id": 30067, "name": "Lapis Abrazador Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 10}, "30:68": {"id": 30068, "name": "Lapis Temor al Agua Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 11}, "30:69": {"id": 30069, "name": "Lapis Terremoto Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 12}, "30:70": {"id": 30070, "name": "Lapis Tempestad Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 13}, "30:71": {"id": 30071, "name": "Lapis Resistente LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 118}, "30:72": {"id": 30072, "name": "Lapis Resistente LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 118}, "30:73": {"id": 30073, "name": "Lapis Resistente LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 118}, "30:74": {"id": 30074, "name": "Lapis Resistente LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 118}, "30:75": {"id": 30075, "name": "Lapis Resistente LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 118}, "30:76": {"id": 30076, "name": "Lapis Resistente LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 118}, "30:77": {"id": 30077, "name": "Lapis Resistente Max", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 118}, "30:78": {"id": 30078, "name": "Lapis de Ataque LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 15}, "30:79": {"id": 30079, "name": "Lapis de Ataque LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 15}, "30:80": {"id": 30080, "name": "Lapis de Ataque LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 15}, "30:81": {"id": 30081, "name": "Lapis de Ataque LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 15}, "30:82": {"id": 30082, "name": "Lapis de Ataque Max", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 15}, "30:83": {"id": 30083, "name": "Lapis de Ataque LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 15}, "30:84": {"id": 30084, "name": "Lapis de Ataque LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 15}, "30:85": {"id": 30085, "name": "Lapis Engaoo LV3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 16}, "30:86": {"id": 30086, "name": "Lapis Engaoo LV4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 16}, "30:87": {"id": 30087, "name": "Lapis Engaoo LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 16}, "30:88": {"id": 30088, "name": "Lapis Engaoo LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 16}, "30:89": {"id": 30089, "name": "Lapis Engaoo Max", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 16}, "30:90": {"id": 30090, "name": "Lapis Engaoo LV1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 16}, "30:91": {"id": 30091, "name": "Lapis Engaoo LV2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 16}, "30:92": {"id": 30092, "name": "Lapis Prohibitivo LV3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 17}, "30:93": {"id": 30093, "name": "Lapis Prohibitivo LV4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 17}, "30:94": {"id": 30094, "name": "Lapis Prohibitivo LV5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 17}, "30:95": {"id": 30095, "name": "Lapis Prohibitivo LV6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 17}, "30:96": {"id": 30096, "name": "Lapis Prohibitivo Max", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 17}, "30:97": {"id": 30097, "name": "Lapis Prohibitivo LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 17}, "30:98": {"id": 30098, "name": "Lapis Prohibitivo LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 17}, "30:99": {"id": 30099, "name": "Lapis Ingenio LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 51400, "sheet": "icon_rapis", "cell": 18}, "30:100": {"id": 30100, "name": "Lapis Ingenio LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 119980, "sheet": "icon_rapis", "cell": 18}, "30:101": {"id": 30101, "name": "Lapis Ingenio LV3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 217670, "sheet": "icon_rapis", "cell": 18}, "30:102": {"id": 30102, "name": "Lapis Ingenio LV4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 18}, "30:103": {"id": 30103, "name": "Lapis Ingenio LV5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 18}, "30:104": {"id": 30104, "name": "Lapis Ingenio LV6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 18}, "30:105": {"id": 30105, "name": "Lapis Ingenio Max", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 18}, "30:106": {"id": 30106, "name": "Lapis Sónico Lv3", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 19}, "30:107": {"id": 30107, "name": "Lapis Sónico Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 19}, "30:108": {"id": 30108, "name": "Lapis Horizonte Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 20}, "30:109": {"id": 30109, "name": "Lapis Horizonte Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 20}, "30:110": {"id": 30110, "name": "Lapis Sueoo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 21}, "30:111": {"id": 30111, "name": "Lapis Artesanal Doble LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:112": {"id": 30112, "name": "Lapis de Astocia Dobl LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:113": {"id": 30113, "name": "Lapis Seguro Doble LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:114": {"id": 30114, "name": "Lapis Mostico Doble LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:115": {"id": 30115, "name": "Lapis Sabiduria Doble LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:116": {"id": 30116, "name": "Lapis Fortuna Doble LV5", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:117": {"id": 30117, "name": "Lapis Anti-Oscuridad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 22}, "30:118": {"id": 30118, "name": "Lapis Pausa", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 23}, "30:119": {"id": 30119, "name": "Lapis Anti-Pausa", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 20}, "30:120": {"id": 30120, "name": "Lapis Lentitud", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 22}, "30:121": {"id": 30121, "name": "Lapis Anti-Lentitud", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 21}, "30:122": {"id": 30122, "name": "Lapis Condena", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 86}, "30:123": {"id": 30123, "name": "Lapis Seguro Doble LV 6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:124": {"id": 30124, "name": "Lapis Artesanal LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 112}, "30:125": {"id": 30125, "name": "Lapis Seguro LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 113}, "30:126": {"id": 30126, "name": "Lapis Mostico LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 114}, "30:127": {"id": 30127, "name": "Lapis Sabiduroa LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 115}, "30:128": {"id": 30128, "name": "Lapis Astuto LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 116}, "30:129": {"id": 30129, "name": "Lapis Fortuna LV8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 117}, "30:130": {"id": 30130, "name": "Lapis Vida LV8", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 6}, "30:131": {"id": 30131, "name": "Lapis Resistente LV8", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 7}, "30:132": {"id": 30132, "name": "Lapis Mental LV8", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 8}, "30:133": {"id": 30133, "name": "Lapis Artesanal Doble LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:134": {"id": 30134, "name": "Lapis de Astocia Dobl LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:135": {"id": 30135, "name": "Lapis Fortuna Doble LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:136": {"id": 30136, "name": "Lapis Sabiduria Doble LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:137": {"id": 30137, "name": "Lapis Roser Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:138": {"id": 30138, "name": "Lapis Interser LV2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:139": {"id": 30139, "name": "Lapis Interser Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:140": {"id": 30140, "name": "Lapis Perfecto LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:141": {"id": 30141, "name": "Lapis Correo LV1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:142": {"id": 30142, "name": "Lapis Mistico Doble  LV6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:143": {"id": 30143, "name": "???143", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 86}, "30:144": {"id": 30144, "name": "Lapis Arconte", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 19}, "30:145": {"id": 30145, "name": "Lapis Hechizo", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 19}, "30:146": {"id": 30146, "name": "Lapis Luz Ardiente Lv1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 10}, "30:147": {"id": 30147, "name": "Lapis Luz Acuosa Lv1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 11}, "30:148": {"id": 30148, "name": "Lapis Ponico Terrestre Lv1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 12}, "30:149": {"id": 30149, "name": "Lapis Tormenta Lv1", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 13}, "30:150": {"id": 30150, "name": "???150", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 87}, "30:151": {"id": 30151, "name": "Lapis Dolor Lv6", "reqLevel": 1, "effect": 205, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:152": {"id": 30152, "name": "Lapis Helado Lv6", "reqLevel": 1, "effect": 208, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:153": {"id": 30153, "name": "Lapis Vulnerable Lv6", "reqLevel": 1, "effect": 211, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:154": {"id": 30154, "name": "Lapis Silencioso Lv6", "reqLevel": 1, "effect": 214, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:155": {"id": 30155, "name": "Lapis de Gatear Lv6", "reqLevel": 1, "effect": 217, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:156": {"id": 30156, "name": "Lapis Ponico Lv6", "reqLevel": 1, "effect": 220, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:157": {"id": 30157, "name": "Lapis Maldito Lv6", "reqLevel": 1, "effect": 223, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:158": {"id": 30158, "name": "Lapis Lento Lv6", "reqLevel": 1, "effect": 226, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:159": {"id": 30159, "name": "Lapis Toxina Lv6", "reqLevel": 1, "effect": 229, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:160": {"id": 30160, "name": "Lapis Malestar Lv6", "reqLevel": 1, "effect": 232, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:161": {"id": 30161, "name": "Lapis Desorientacion Lv6", "reqLevel": 1, "effect": 235, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:162": {"id": 30162, "name": "Lapis Mal de Ojo Lv6", "reqLevel": 1, "effect": 238, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:163": {"id": 30163, "name": "Lapis Soooliento Lv6", "reqLevel": 1, "effect": 241, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:164": {"id": 30164, "name": "Lapis Dolor Lv7", "reqLevel": 1, "effect": 206, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:165": {"id": 30165, "name": "Lapis Helado Lv7", "reqLevel": 1, "effect": 209, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:166": {"id": 30166, "name": "Lapis Vulnerable Lv7", "reqLevel": 1, "effect": 212, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:167": {"id": 30167, "name": "Lapis Silencioso Lv7", "reqLevel": 1, "effect": 215, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:168": {"id": 30168, "name": "Lapis de Gatear Lv7", "reqLevel": 1, "effect": 218, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:169": {"id": 30169, "name": "Lapis Ponico Lv7", "reqLevel": 1, "effect": 221, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:170": {"id": 30170, "name": "Lapis Maldito Lv7", "reqLevel": 1, "effect": 224, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:171": {"id": 30171, "name": "Lapis Lento Lv7", "reqLevel": 1, "effect": 227, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:172": {"id": 30172, "name": "Lapis Toxina Lv7", "reqLevel": 1, "effect": 230, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:173": {"id": 30173, "name": "Lapis Malestar Lv7", "reqLevel": 1, "effect": 233, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:174": {"id": 30174, "name": "Lapis Desorientacion Lv7", "reqLevel": 1, "effect": 236, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:175": {"id": 30175, "name": "Lapis Mal de Ojo Lv7", "reqLevel": 1, "effect": 239, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:176": {"id": 30176, "name": "Lapis Soooliento Lv7", "reqLevel": 1, "effect": 242, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:177": {"id": 30177, "name": "Fuego del Dragón", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 64}, "30:178": {"id": 30178, "name": "Agua del Dragón", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 65}, "30:179": {"id": 30179, "name": "Tiera del Dragón", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 66}, "30:180": {"id": 30180, "name": "Viento del Dragón", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 67}, "30:181": {"id": 30181, "name": "Lapis Abrasador Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 64}, "30:182": {"id": 30182, "name": "Lapis Temor al Agua Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 65}, "30:183": {"id": 30183, "name": "Lapis Terremoto Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 66}, "30:184": {"id": 30184, "name": "Lapis Tempestad Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 67}, "30:185": {"id": 30185, "name": "Lapis Luz Ardiente Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 64}, "30:186": {"id": 30186, "name": "Lapis Luz Acuosa Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 65}, "30:187": {"id": 30187, "name": "Lapis Ponico Terrestre Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 66}, "30:188": {"id": 30188, "name": "Lapis Tormenta Lv2", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 67}, "30:189": {"id": 30189, "name": "Lapis Prueba 9", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 32}, "30:190": {"id": 30190, "name": "???190", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 88}, "30:191": {"id": 30191, "name": "Lapis Rasyo", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:192": {"id": 30192, "name": "Lapis Rasio", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:193": {"id": 30193, "name": "Lapis Engalanado", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:194": {"id": 30194, "name": "Lapis Engalanado", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:195": {"id": 30195, "name": "Lapis Accion", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:196": {"id": 30196, "name": "Lapis Loact", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:197": {"id": 30197, "name": "Lapis Sepultador", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:198": {"id": 30198, "name": "Lapis Interser", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:199": {"id": 30199, "name": "Lapis Adi", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:200": {"id": 30200, "name": "Lapis Adio", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:201": {"id": 30201, "name": "Lapis Roser", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:202": {"id": 30202, "name": "Lapis Rosers", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:203": {"id": 30203, "name": "Lapis Artesanal Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:204": {"id": 30204, "name": "Lapis Artesanal Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:205": {"id": 30205, "name": "Lapis Artesanal Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:206": {"id": 30206, "name": "Lapis Artesanal Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:207": {"id": 30207, "name": "Lapis de Astucia Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:208": {"id": 30208, "name": "Lapis de Astucia Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:209": {"id": 30209, "name": "Lapis de Astucia Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:210": {"id": 30210, "name": "Lapis de Astucia Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:211": {"id": 30211, "name": "Lapis Seguro Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:212": {"id": 30212, "name": "Lapis Seguro Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:213": {"id": 30213, "name": "Lapis Seguro Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:214": {"id": 30214, "name": "Lapis Seguro Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:215": {"id": 30215, "name": "Lapis Mostico Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:216": {"id": 30216, "name": "Lapis Mostico Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:217": {"id": 30217, "name": "Lapis Mostico Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:218": {"id": 30218, "name": "Lapis Mostico Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:219": {"id": 30219, "name": "Lapis Sabiduroa Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:220": {"id": 30220, "name": "Lapis Sabiduroa Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:221": {"id": 30221, "name": "Lapis Sabiduroa Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:222": {"id": 30222, "name": "Lapis Sabiduroa Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:223": {"id": 30223, "name": "Lapis de Fortuna Doble Lv1", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:224": {"id": 30224, "name": "Lapis de Fortuna Doble Lv2", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:225": {"id": 30225, "name": "Lapis de Fortuna Doble Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:226": {"id": 30226, "name": "Lapis de Fortuna Doble Lv4", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:227": {"id": 30227, "name": "Lapis Casco STR", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 0}, "30:228": {"id": 30228, "name": "Lapis Casco DEX", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 4}, "30:229": {"id": 30229, "name": "Lapis Casco REC", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 1}, "30:230": {"id": 30230, "name": "Lapis Casco INT", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 2}, "30:231": {"id": 30231, "name": "Lapis Casco WIS", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 3}, "30:232": {"id": 30232, "name": "Lapis Casco LUC", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 5}, "30:233": {"id": 30233, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 78}, "30:234": {"id": 30234, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 78}, "30:235": {"id": 30235, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 78}, "30:236": {"id": 30236, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 78}, "30:237": {"id": 30237, "name": "Lapis Estrella", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 82}, "30:238": {"id": 30238, "name": "Lapis Corazon", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 83}, "30:239": {"id": 30239, "name": "Lapis Puro", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 84}, "30:240": {"id": 30240, "name": "Lapis Absorcion Lv4", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:241": {"id": 30241, "name": "Lapis Absorcion Lv5", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:242": {"id": 30242, "name": "Lapis Absorcion Lv6", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:243": {"id": 30243, "name": "Lapis Absorcion Lv7", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:244": {"id": 30244, "name": "Lapis Absorcion Lv8", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:245": {"id": 30245, "name": "Lapis Absorcion Lv9", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 69}, "30:246": {"id": 30246, "name": "Lapis Fuerza Corazon", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 32}, "30:247": {"id": 30247, "name": "Lapis Fortificado", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 33}, "30:248": {"id": 30248, "name": "Lapis Fuerza Hechicera", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 34}, "30:249": {"id": 30249, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 79}, "30:250": {"id": 30250, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 79}, "30:251": {"id": 30251, "name": "Lapis Perfecto Lv3", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 26}, "30:252": {"id": 30252, "name": "Super Fénix  lvl I", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 120, "sheet": "icon_rapis", "cell": 26}, "30:253": {"id": 30253, "name": "Super Fénix LVL  II", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 53}, "30:254": {"id": 30254, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 55}, "30:255": {"id": 30255, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 85}, "31:2": {"id": 31002, "name": "Casquete Escamas", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "31", "cell": 15}, "31:20": {"id": 31020, "name": "Casquete Anga Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "31", "cell": 29}, "31:41": {"id": 31041, "name": "Casquete Ogerton", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "31", "cell": 54}, "31:46": {"id": 31046, "name": "Casquete Adamos Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "31", "cell": 53}, "31:85": {"id": 31085, "name": "Casquete Pellejo", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "31", "cell": 14}, "31:105": {"id": 31105, "name": "Casquete Terron Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "31", "cell": 27}, "31:126": {"id": 31126, "name": "Casquete Teneron", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "31", "cell": 52}, "31:131": {"id": 31131, "name": "Casquete Pitón Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "31", "cell": 54}, "31:172": {"id": 31172, "name": "Casquete Metron", "reqLevel": 15, "effect": 0, "slot": 2, "buy": 80800, "sheet": "31", "cell": 14}, "31:190": {"id": 31190, "name": "Casquete Morcela Legendario", "reqLevel": 30, "effect": 0, "slot": 5, "buy": 213800, "sheet": "31", "cell": 28}, "31:211": {"id": 31211, "name": "Casquete Trefer", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1064910, "sheet": "31", "cell": 53}, "31:216": {"id": 31216, "name": "Casquete Ermitaoo Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "31", "cell": 52}, "32:5": {"id": 32005, "name": "Protector Cadena de Acero", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "32", "cell": 11}, "32:15": {"id": 32015, "name": "Protector Axo Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "32", "cell": 19}, "32:41": {"id": 32041, "name": "Protector Ogerton", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "32", "cell": 39}, "32:46": {"id": 32046, "name": "Protector Adamos Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "32", "cell": 38}, "32:90": {"id": 32090, "name": "Protector Brutal veneracion", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "32", "cell": 9}, "32:100": {"id": 32100, "name": "Protector Lusco Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "32", "cell": 20}, "32:126": {"id": 32126, "name": "Protector Teneron", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "32", "cell": 37}, "32:131": {"id": 32131, "name": "Protector Pitón Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "32", "cell": 39}, "32:175": {"id": 32175, "name": "Protector Bombardeo  veneracion Adamas", "reqLevel": 11, "effect": 0, "slot": 4, "buy": 22600, "sheet": "32", "cell": 10}, "32:185": {"id": 32185, "name": "Protector Opaco Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 194900, "sheet": "32", "cell": 21}, "32:211": {"id": 32211, "name": "Protector Trefer", "reqLevel": 58, "effect": 0, "slot": 5, "buy": 1737630, "sheet": "32", "cell": 38}, "32:216": {"id": 32216, "name": "Protector Ermitaoo Diosa", "reqLevel": 53, "effect": 0, "slot": 6, "buy": 1576800, "sheet": "32", "cell": 37}, "33:5": {"id": 33005, "name": "Medias Cadena de Acero VeNovato", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "33", "cell": 8}, "33:15": {"id": 33015, "name": "Medias Axo Legendario", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "33", "cell": 19}, "33:41": {"id": 33041, "name": "Medias Ogerton", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "33", "cell": 38}, "33:46": {"id": 33046, "name": "Medias Adamos Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "33", "cell": 37}, "33:90": {"id": 33090, "name": "Medias Brutal veneracion", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "33", "cell": 6}, "33:100": {"id": 33100, "name": "Medias Lusco Legendario", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "33", "cell": 20}, "33:126": {"id": 33126, "name": "Medias Teneron", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "33", "cell": 36}, "33:131": {"id": 33131, "name": "Medias Pitón Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "33", "cell": 38}, "33:175": {"id": 33175, "name": "Medias Bombardeo veneracion", "reqLevel": 10, "effect": 0, "slot": 4, "buy": 15800, "sheet": "33", "cell": 7}, "33:185": {"id": 33185, "name": "Medias Opaco Legendario", "reqLevel": 24, "effect": 0, "slot": 5, "buy": 155100, "sheet": "33", "cell": 21}, "33:211": {"id": 33211, "name": "Medias Trefer", "reqLevel": 57, "effect": 0, "slot": 5, "buy": 1467220, "sheet": "33", "cell": 37}, "33:216": {"id": 33216, "name": "Medias Ermitaoo Diosa", "reqLevel": 52, "effect": 0, "slot": 6, "buy": 1327800, "sheet": "33", "cell": 36}, "34:24": {"id": 34024, "name": "Adarga Heroico", "reqLevel": 13, "effect": 0, "slot": 4, "buy": 34200, "sheet": "34", "cell": 3}, "34:45": {"id": 34045, "name": "Defensa Alambre de Poas Legendario", "reqLevel": 25, "effect": 0, "slot": 5, "buy": 192700, "sheet": "34", "cell": 7}, "34:120": {"id": 34120, "name": "Escudo Rondel Diosa", "reqLevel": 54, "effect": 0, "slot": 6, "buy": 1373020, "sheet": "34", "cell": 13}, "35:5": {"id": 35005, "name": "Guantes Cadena de Acerovene", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "35", "cell": 6}, "35:15": {"id": 35015, "name": "Guantes Axo Legendario", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "35", "cell": 19}, "35:41": {"id": 35041, "name": "Guantes Ogerton", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "35", "cell": 38}, "35:46": {"id": 35046, "name": "Guantes Adamos Diosa", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "35", "cell": 37}, "35:90": {"id": 35090, "name": "Guantes Brutal veneracion", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "35", "cell": 4}, "35:100": {"id": 35100, "name": "Guantes Lusco Legendario", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "35", "cell": 20}, "35:126": {"id": 35126, "name": "Guantes Teneron", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "35", "cell": 36}, "35:131": {"id": 35131, "name": "Guantes Pitón Diosa", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "35", "cell": 38}, "35:175": {"id": 35175, "name": "Guantes Bombardeo veneracion", "reqLevel": 8, "effect": 0, "slot": 4, "buy": 5700, "sheet": "35", "cell": 5}, "35:185": {"id": 35185, "name": "Guantes Opaco Legendario", "reqLevel": 22, "effect": 0, "slot": 5, "buy": 76700, "sheet": "35", "cell": 21}, "35:211": {"id": 35211, "name": "Guantes Trefer", "reqLevel": 55, "effect": 0, "slot": 5, "buy": 831710, "sheet": "35", "cell": 37}, "35:216": {"id": 35216, "name": "Guantes Ermitaoo Diosa", "reqLevel": 50, "effect": 0, "slot": 6, "buy": 742500, "sheet": "35", "cell": 36}, "36:5": {"id": 36005, "name": "Zapatos Cadena de Acerovene", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "36", "cell": 7}, "36:15": {"id": 36015, "name": "Zapatos Axo Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "36", "cell": 19}, "36:41": {"id": 36041, "name": "Zapatos Ogerton", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "36", "cell": 38}, "36:46": {"id": 36046, "name": "Zapatos Adamos Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "36", "cell": 37}, "36:90": {"id": 36090, "name": "Zapatos Brutal veneracion", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "36", "cell": 5}, "36:100": {"id": 36100, "name": "Zapatos Lusco Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "36", "cell": 20}, "36:126": {"id": 36126, "name": "Zapatos Teneron", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "36", "cell": 36}, "36:131": {"id": 36131, "name": "Zapatos Pitón Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "36", "cell": 38}, "36:175": {"id": 36175, "name": "Zapatos Bombardeo veneracion", "reqLevel": 9, "effect": 0, "slot": 4, "buy": 9100, "sheet": "36", "cell": 6}, "36:185": {"id": 36185, "name": "Zapatos Opaco Legendario", "reqLevel": 23, "effect": 0, "slot": 5, "buy": 103700, "sheet": "36", "cell": 21}, "36:211": {"id": 36211, "name": "Zapatos Trefer", "reqLevel": 56, "effect": 0, "slot": 5, "buy": 1036640, "sheet": "36", "cell": 37}, "36:216": {"id": 36216, "name": "Zapatos Ermitaoo Diosa", "reqLevel": 51, "effect": 0, "slot": 6, "buy": 942400, "sheet": "36", "cell": 36}, "37:72": {"id": 37072, "name": "Anillo fenix", "reqLevel": 31, "effect": 0, "slot": 6, "buy": 1777500, "sheet": "37", "cell": 14}, "38:5": {"id": 38005, "name": "Paoo Mogico de Regnum", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "38", "cell": 12}, "40:142": {"id": 40142, "name": "Brazalete de Platino", "reqLevel": 60, "effect": 0, "slot": 6, "buy": 0, "sheet": "40", "cell": 48}, "40:155": {"id": 40155, "name": "Argolla Diosa", "reqLevel": 22, "effect": 0, "slot": 6, "buy": 175600, "sheet": "40", "cell": 49}, "40:162": {"id": 40162, "name": "Pulsera", "reqLevel": 15, "effect": 0, "slot": 3, "buy": 0, "sheet": "40", "cell": 12}, "41:93": {"id": 41093, "name": "Energoa Ancestral", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 24}, "41:94": {"id": 41094, "name": "Antena", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 165}, "41:95": {"id": 41095, "name": "Cristal", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 94}, "41:96": {"id": 41096, "name": "Fragmento de Cuerno de Tai", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 71}, "41:112": {"id": 41112, "name": "Esfera de Puerta Dimensional", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 162}, "41:113": {"id": 41113, "name": "Fragmento de Grieta Ancestral", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 209}, "41:114": {"id": 41114, "name": "Polvo de Ruptura Misterioso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 91}, "41:115": {"id": 41115, "name": "Esencia Mostica", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 163}, "41:116": {"id": 41116, "name": "Fragmento de Morse", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 164}, "41:117": {"id": 41117, "name": "Huella de Tremos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "41:118": {"id": 41118, "name": "El Secreto de la Vida", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 156}, "41:119": {"id": 41119, "name": "Garra de Quimera", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 227}, "41:120": {"id": 41120, "name": "Alma de Tremos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 221}, "41:121": {"id": 41121, "name": "Venda Mogica", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 210}, "42:1": {"id": 42001, "name": "Piedra Invoca Caballos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 11000000, "sheet": "icon_somo", "cell": 98}, "42:2": {"id": 42002, "name": "Piedra Invoca Leopardos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 11000000, "sheet": "icon_somo", "cell": 98}, "42:3": {"id": 42003, "name": "Piedra Invoca Basilisco", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 11000000, "sheet": "icon_somo", "cell": 99}, "42:4": {"id": 42004, "name": "Piedra Invoca Leopardo Negro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 11000000, "sheet": "icon_somo", "cell": 99}, "42:5": {"id": 42005, "name": "Piedra Invoca Sunsteed", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 100}, "42:6": {"id": 42006, "name": "Piedra Invoca Leon de Plata", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 100}, "42:7": {"id": 42007, "name": "Piedra Invoca Dragón Rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 101}, "42:8": {"id": 42008, "name": "Piedra Invoca Lobo Sanguoneo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 101}, "42:9": {"id": 42009, "name": "Piedra Invoca Caballo Negro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 15000000, "sheet": "icon_somo", "cell": 98}, "42:10": {"id": 42010, "name": "Piedra Invoca Leopardo Rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 15000000, "sheet": "icon_somo", "cell": 98}, "42:11": {"id": 42011, "name": "Piedra Invoca Basilisco Ro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 15000000, "sheet": "icon_somo", "cell": 99}, "42:12": {"id": 42012, "name": "Piedra Invoca Jaguar", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 15000000, "sheet": "icon_somo", "cell": 99}, "42:13": {"id": 42013, "name": "Piedra Invoca Cuerno de Plata", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000000, "sheet": "icon_somo", "cell": 100}, "42:14": {"id": 42014, "name": "Piedra Invoca Leon Rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000000, "sheet": "icon_somo", "cell": 100}, "42:15": {"id": 42015, "name": "Piedra Invoca Dragón Azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000000, "sheet": "icon_somo", "cell": 101}, "42:16": {"id": 42016, "name": "Piedra Invoca Sombra de Lobo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000000, "sheet": "icon_somo", "cell": 101}, "42:17": {"id": 42017, "name": "Piedra Invoca Caballo Armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 100}, "42:18": {"id": 42018, "name": "Piedra Invoca Tigre Blanco", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 100}, "42:19": {"id": 42019, "name": "Piedra Invoca Rhino Armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 101}, "42:20": {"id": 42020, "name": "Piedra Invoca Caballo Fant", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 75000000, "sheet": "icon_somo", "cell": 101}, "42:21": {"id": 42021, "name": "Piedra Invoca Unicornio Ar", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 100}, "42:22": {"id": 42022, "name": "Piedra Invoca Fonix Terrestre", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 100}, "42:23": {"id": 42023, "name": "Piedra Invoca Basilisco Ar", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 101}, "42:24": {"id": 42024, "name": "Piedra Invoca Dragón DosCAdamas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 101}, "42:25": {"id": 42025, "name": "Tabla de Snowboard Humanos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 98}, "42:26": {"id": 42026, "name": "Tabla de Snowboard Elfos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 98}, "42:27": {"id": 42027, "name": "Tabla de Snowboard Nordeins", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 99}, "42:28": {"id": 42028, "name": "Tabla de Snowboard Vails", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 99}, "42:29": {"id": 42029, "name": "Reno Navideoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 100}, "42:30": {"id": 42030, "name": "Reno Navideoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 100}, "42:31": {"id": 42031, "name": "Reno Navideoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 101}, "42:32": {"id": 42032, "name": "Reno Navideoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 101}, "42:33": {"id": 42033, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 100}, "42:34": {"id": 42034, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 100}, "42:35": {"id": 42035, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 101}, "42:36": {"id": 42036, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 500000000, "sheet": "icon_somo", "cell": 101}, "42:37": {"id": 42037, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 98}, "42:38": {"id": 42038, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 98}, "42:39": {"id": 42039, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 99}, "42:40": {"id": 42040, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 50000, "sheet": "icon_somo", "cell": 99}, "42:41": {"id": 42041, "name": "Tabla de Teos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:42": {"id": 42042, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:43": {"id": 42043, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:44": {"id": 42044, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:45": {"id": 42045, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:46": {"id": 42046, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:47": {"id": 42047, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:48": {"id": 42048, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 99}, "42:49": {"id": 42049, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 101}, "42:50": {"id": 42050, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 101}, "42:51": {"id": 42051, "name": "Ala Negra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 10, "sheet": "icon_somo", "cell": 101}, "42:52": {"id": 42052, "name": "Servantria", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 1, "sheet": "icon_somo", "cell": 98}, "42:53": {"id": 42053, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:54": {"id": 42054, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:55": {"id": 42055, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 100}, "42:56": {"id": 42056, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 100}, "42:57": {"id": 42057, "name": "Ala Negra Especial", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:58": {"id": 42058, "name": "Tabla de la Diosa", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:59": {"id": 42059, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 98}, "42:60": {"id": 42060, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:61": {"id": 42061, "name": "Carreta de Halloween", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 101}, "42:62": {"id": 42062, "name": "Snowboard de Navidad", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 98}, "42:63": {"id": 42063, "name": "Reno de Navidad", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:64": {"id": 42064, "name": "Cabra de Navidad", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:65": {"id": 42065, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 96}, "42:66": {"id": 42066, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 96}, "42:67": {"id": 42067, "name": "[SP] Cuerno Plateado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:68": {"id": 42068, "name": "[SP] Leon Rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:69": {"id": 42069, "name": "[SP] Dragón Azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:70": {"id": 42070, "name": "[SP] Lobo Sombra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:71": {"id": 42071, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 96}, "42:72": {"id": 42072, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 97}, "42:73": {"id": 42073, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:74": {"id": 42074, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:75": {"id": 42075, "name": "[SP] Cabra Navideoa", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:76": {"id": 42076, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:77": {"id": 42077, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 96}, "42:78": {"id": 42078, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:79": {"id": 42079, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 97}, "42:80": {"id": 42080, "name": "Reno Navideoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:81": {"id": 42081, "name": "Snowboard", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:82": {"id": 42082, "name": "Reno Navideoo Veloz", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:83": {"id": 42083, "name": "Snowboard Veloz", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:84": {"id": 42084, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:85": {"id": 42085, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:86": {"id": 42086, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:87": {"id": 42087, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:88": {"id": 42088, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:89": {"id": 42089, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:90": {"id": 42090, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:91": {"id": 42091, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:92": {"id": 42092, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:93": {"id": 42093, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:94": {"id": 42094, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:95": {"id": 42095, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:96": {"id": 42096, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:97": {"id": 42097, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 97}, "42:98": {"id": 42098, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:99": {"id": 42099, "name": "Unicornio", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:100": {"id": 42100, "name": "[SP] Azulfante 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:101": {"id": 42101, "name": "[SP] Azulfante Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:102": {"id": 42102, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 99}, "42:103": {"id": 42103, "name": "[SP] Light Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:104": {"id": 42104, "name": "[SP] Light Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:105": {"id": 42105, "name": "[SP] Light Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:106": {"id": 42106, "name": "[SP] Fury Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:107": {"id": 42107, "name": "[SP] Fury Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:108": {"id": 42108, "name": "[SP] Fury Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:109": {"id": 42109, "name": "[SP] Blue Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:110": {"id": 42110, "name": "[SP] Blue Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:111": {"id": 42111, "name": "[SP] Blue Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:112": {"id": 42112, "name": "[SP] Black Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:113": {"id": 42113, "name": "[SP] Black Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:114": {"id": 42114, "name": "[SP] Black Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:115": {"id": 42115, "name": "[SP] Orange Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:116": {"id": 42116, "name": "[SP] Orange Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:117": {"id": 42117, "name": "[SP] Orange Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:118": {"id": 42118, "name": "[SP] Elegant Board 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:119": {"id": 42119, "name": "[SP] Elegant Board 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:120": {"id": 42120, "name": "[SP] Elegant Board", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 99}, "42:121": {"id": 42121, "name": "[SP] Crazy Boy 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:122": {"id": 42122, "name": "[SP] Crazy Boy 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 98}, "42:123": {"id": 42123, "name": "[SP] Crazy Boy", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:124": {"id": 42124, "name": "[SP] Crazy Girl 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:125": {"id": 42125, "name": "[SP] Crazy Girl 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:126": {"id": 42126, "name": "[SP] Crazy Girl", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:127": {"id": 42127, "name": "estrella blanca", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:128": {"id": 42128, "name": "estrella negra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:129": {"id": 42129, "name": "estrella rosa", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:130": {"id": 42130, "name": "Estrella azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 100}, "42:131": {"id": 42131, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 100}, "42:132": {"id": 42132, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 101}, "42:133": {"id": 42133, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 101}, "42:134": {"id": 42134, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:135": {"id": 42135, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:136": {"id": 42136, "name": "Nimbo 1 dia", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:137": {"id": 42137, "name": "Nimbo 30 dias", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:138": {"id": 42138, "name": "Nimbo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:139": {"id": 42139, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:140": {"id": 42140, "name": "Nube de Tormenta 1 dia", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:141": {"id": 42141, "name": "Nube de Tormenta 30 dia", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:142": {"id": 42142, "name": "Nube de Tormenta", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:143": {"id": 42143, "name": "etrella negra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:144": {"id": 42144, "name": "rana", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:145": {"id": 42145, "name": "funko", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:146": {"id": 42146, "name": "Shaiya Dragón buggg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:147": {"id": 42147, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:148": {"id": 42148, "name": "robot leopardo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:149": {"id": 42149, "name": "SANDOCAN", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:150": {"id": 42150, "name": "rinoceronte", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:151": {"id": 42151, "name": "fenix", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:152": {"id": 42152, "name": "3cabesas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:153": {"id": 42153, "name": "ice", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:154": {"id": 42154, "name": "conejo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:155": {"id": 42155, "name": "China barril", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:156": {"id": 42156, "name": "Barill corta peirnas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:157": {"id": 42157, "name": "ciborg caballo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:158": {"id": 42158, "name": "china cerdo feo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:159": {"id": 42159, "name": "china cerdo guapo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:160": {"id": 42160, "name": "china cerdo jugueton", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:161": {"id": 42161, "name": "china cerdo delgado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:162": {"id": 42162, "name": "china cerdo cochino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:163": {"id": 42163, "name": "cerdo estrellas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:164": {"id": 42164, "name": "torro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:165": {"id": 42165, "name": "esqueleto de Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:166": {"id": 42166, "name": "Shaiya Dragón buggg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:167": {"id": 42167, "name": "caballo verde", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:168": {"id": 42168, "name": "fox", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:169": {"id": 42169, "name": "unicornio tatuado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:170": {"id": 42170, "name": "crustacio", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:171": {"id": 42171, "name": "tigre armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:172": {"id": 42172, "name": "escoba", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:173": {"id": 42173, "name": "leon con alas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:174": {"id": 42174, "name": "ave fenix", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:175": {"id": 42175, "name": "Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:176": {"id": 42176, "name": "reno bug", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:177": {"id": 42177, "name": "reno bug 2", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:178": {"id": 42178, "name": "tiggre", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:179": {"id": 42179, "name": "Tigre 2", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:180": {"id": 42180, "name": "raptor", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:181": {"id": 42181, "name": "lobo armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:182": {"id": 42182, "name": "lobo de fuego", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:183": {"id": 42183, "name": "caballo de fuego", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:184": {"id": 42184, "name": "caballo sombra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:185": {"id": 42185, "name": "3 cabesa azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:186": {"id": 42186, "name": "tigre de rayos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:187": {"id": 42187, "name": "alien flotante", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:188": {"id": 42188, "name": "montura cripto", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:189": {"id": 42189, "name": "montura perrito", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:190": {"id": 42190, "name": "Montura Dragón con rayos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:191": {"id": 42191, "name": "oso azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:192": {"id": 42192, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:193": {"id": 42193, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:194": {"id": 42194, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:195": {"id": 42195, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:196": {"id": 42196, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:197": {"id": 42197, "name": "Dragón rojo chino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:198": {"id": 42198, "name": "Dragón rojo malo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:199": {"id": 42199, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:200": {"id": 42200, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:201": {"id": 42201, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:202": {"id": 42202, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:203": {"id": 42203, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:204": {"id": 42204, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:205": {"id": 42205, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:206": {"id": 42206, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:207": {"id": 42207, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:208": {"id": 42208, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:209": {"id": 42209, "name": "Luna", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:210": {"id": 42210, "name": "Luna 2", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:211": {"id": 42211, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:212": {"id": 42212, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:213": {"id": 42213, "name": "carusel renos", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:214": {"id": 42214, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:215": {"id": 42215, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:216": {"id": 42216, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:217": {"id": 42217, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:218": {"id": 42218, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:219": {"id": 42219, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:220": {"id": 42220, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:221": {"id": 42221, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:222": {"id": 42222, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:223": {"id": 42223, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:224": {"id": 42224, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:225": {"id": 42225, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:226": {"id": 42226, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:227": {"id": 42227, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:228": {"id": 42228, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:229": {"id": 42229, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:230": {"id": 42230, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:231": {"id": 42231, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:232": {"id": 42232, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:233": {"id": 42233, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:234": {"id": 42234, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:235": {"id": 42235, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:236": {"id": 42236, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:237": {"id": 42237, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:238": {"id": 42238, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:239": {"id": 42239, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:240": {"id": 42240, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:241": {"id": 42241, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:242": {"id": 42242, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:243": {"id": 42243, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:244": {"id": 42244, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:245": {"id": 42245, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:246": {"id": 42246, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 96}, "42:247": {"id": 42247, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:248": {"id": 42248, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:249": {"id": 42249, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:250": {"id": 42250, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:251": {"id": 42251, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 97}, "42:252": {"id": 42252, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 101}, "42:253": {"id": 42253, "name": "Shaiya Dragón  bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 150000, "sheet": "icon_somo", "cell": 101}, "43:4": {"id": 43004, "name": "[1000]Etin", "reqLevel": 1, "effect": 55, "slot": 0, "buy": 93720000, "sheet": "icon_somo", "cell": 114}, "44:1": {"id": 44001, "name": "Pluma Maldita", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "44:2": {"id": 44002, "name": "Queso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 104}, "44:3": {"id": 44003, "name": "Cordon Podrido", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 105}, "44:4": {"id": 44004, "name": "Candelabra", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 106}, "44:5": {"id": 44005, "name": "Boton Roto", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 107}, "44:6": {"id": 44006, "name": "Tenedor Alabeado", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 108}, "44:7": {"id": 44007, "name": "Copa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 109}, "44:8": {"id": 44008, "name": "Cinturon Audaz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 102}, "44:9": {"id": 44009, "name": "Pluma Suave", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "44:10": {"id": 44010, "name": "Queso Sabroso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 104}, "44:11": {"id": 44011, "name": "Cordones Aglutinados", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 105}, "44:12": {"id": 44012, "name": "Quality Candleabra", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 106}, "44:13": {"id": 44013, "name": "Boton Viejo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 107}, "44:14": {"id": 44014, "name": "Tenedor de Plata", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 108}, "44:15": {"id": 44015, "name": "Taza Madera", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 109}, "44:16": {"id": 44016, "name": "Cinturon Duradero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 102}, "44:17": {"id": 44017, "name": "Pluma de Calidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "44:18": {"id": 44018, "name": "Queso Dulce", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 104}, "44:19": {"id": 44019, "name": "Cordon de Calidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 105}, "44:20": {"id": 44020, "name": "Candelabro Dorado", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 106}, "44:21": {"id": 44021, "name": "Boton Hierro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 107}, "44:22": {"id": 44022, "name": "Piedra Dragónita", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 25}, "44:23": {"id": 44023, "name": "Copa de Cristal", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 109}, "44:24": {"id": 44024, "name": "Correa de Calidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 102}, "44:25": {"id": 44025, "name": "Pluma Mogica", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "44:26": {"id": 44026, "name": "Queso Eteo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 104}, "44:27": {"id": 44027, "name": "Cordon Mogico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 105}, "44:28": {"id": 44028, "name": "Candelabro Mogico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 106}, "44:29": {"id": 44029, "name": "Boton de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 107}, "44:30": {"id": 44030, "name": "Tenedor de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 108}, "44:31": {"id": 44031, "name": "Copa de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 109}, "44:32": {"id": 44032, "name": "Huevo pvp", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:33": {"id": 44033, "name": "Huevo pascua lvl2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 111}, "44:34": {"id": 44034, "name": "Huevo pascua lvl3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 112}, "44:35": {"id": 44035, "name": "Huevo pascua lvl4", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 113}, "44:36": {"id": 44036, "name": "Huevo pascua lvl5", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 114}, "44:37": {"id": 44037, "name": "Huevo pascua lvl6", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 115}, "44:38": {"id": 44038, "name": "Huevo pascua lvl7", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 116}, "44:39": {"id": 44039, "name": "Huevo pascua lvl8", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 117}, "44:40": {"id": 44040, "name": "Huevo pascua lvl9", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 118}, "44:41": {"id": 44041, "name": "Huevo pascua lvl 10", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 119}, "44:42": {"id": 44042, "name": "Pastel de Arroz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 120}, "44:43": {"id": 44043, "name": "Pastel de Arroz y Costillas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 118}, "44:44": {"id": 44044, "name": "Gran Vino", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 117}, "44:45": {"id": 44045, "name": "Yuyuba", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 116}, "44:46": {"id": 44046, "name": "Castaoa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 115}, "44:47": {"id": 44047, "name": "Arroz sin Gluten", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:48": {"id": 44048, "name": "Ajonjolo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 111}, "44:49": {"id": 44049, "name": "Agujas de Pino", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 112}, "44:50": {"id": 44050, "name": "Frijol", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 113}, "44:51": {"id": 44051, "name": "Hierba Ajenjo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 114}, "44:52": {"id": 44052, "name": "Logrimas de Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 119}, "44:53": {"id": 44053, "name": "Gran Colmillo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 71}, "44:54": {"id": 44054, "name": "Polvo Chispeante", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 91}, "44:55": {"id": 44055, "name": "Gran Cangrejo de Roo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 47}, "44:56": {"id": 44056, "name": "Carne Reptilis", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 77}, "44:57": {"id": 44057, "name": "Reptilia Leather", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 74}, "44:58": {"id": 44058, "name": "Esencia de  veneno Mortofero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 40}, "44:59": {"id": 44059, "name": "Zapatos de Viajero", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 88}, "44:60": {"id": 44060, "name": "Fruta Seca", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 13}, "44:61": {"id": 44061, "name": "Cuero de Escorpion", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 81}, "44:62": {"id": 44062, "name": "Carne de Animal con  venenovato", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 116}, "44:63": {"id": 44063, "name": "Glondula venenosa de Animal", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 119}, "44:64": {"id": 44064, "name": "Grandes Pinzas de Monstruo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 66}, "44:65": {"id": 44065, "name": "Picadura venenosa Monstruosa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 70}, "44:66": {"id": 44066, "name": "Carnes de Animal Desortico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 78}, "44:67": {"id": 44067, "name": "Cuero de Animal Desortico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 80}, "44:68": {"id": 44068, "name": "Runa de Mago Negro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 85}, "44:69": {"id": 44069, "name": "Piedra Negra EnsangrentadAdamas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 87}, "44:70": {"id": 44070, "name": "Alimento de Emergencia", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 90}, "44:71": {"id": 44071, "name": "Paoo Antiguo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 83}, "44:72": {"id": 44072, "name": "Nocleo Establo Erden", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 24}, "44:73": {"id": 44073, "name": "Tiquet de confirmation !!", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 56}, "44:74": {"id": 44074, "name": "Cinturon de Muerto", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 102}, "44:75": {"id": 44075, "name": "Caja Valiosa Snob", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 123}, "44:76": {"id": 44076, "name": "Esencia Desortica", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 26}, "44:77": {"id": 44077, "name": "Nocleo Desortico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 93}, "44:78": {"id": 44078, "name": "Frasco de Agua de Rocoo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 34}, "44:79": {"id": 44079, "name": "Arena Clara", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 92}, "44:80": {"id": 44080, "name": "Cacto Pequeoo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 59}, "44:81": {"id": 44081, "name": "Lona Fuerte", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 82}, "44:82": {"id": 44082, "name": "Cristal Desortico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 25}, "44:83": {"id": 44083, "name": "Restauracion de Obrero Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 12500, "sheet": "icon_somo", "cell": 48}, "44:84": {"id": 44084, "name": "Restauracion de Obrero Lv2", "reqLevel": 21, "effect": 0, "slot": 0, "buy": 18500, "sheet": "icon_somo", "cell": 49}, "44:85": {"id": 44085, "name": "Restauracion de Obrero Lv3", "reqLevel": 41, "effect": 0, "slot": 0, "buy": 24500, "sheet": "icon_somo", "cell": 50}, "44:86": {"id": 44086, "name": "Kilometraje 2000", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 112}, "44:87": {"id": 44087, "name": "Kilometraje 30 d00", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 113}, "44:88": {"id": 44088, "name": "Kilometraje 5000", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 114}, "44:89": {"id": 44089, "name": "Ala de Pardalis", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 103}, "44:90": {"id": 44090, "name": "Corazon de Pardalis", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 27}, "44:91": {"id": 44091, "name": "Garra de Pardalis", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 70}, "44:92": {"id": 44092, "name": "Piedra Preciosa Logrima de", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 86}, "44:93": {"id": 44093, "name": "Collector Luz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 94}, "44:94": {"id": 44094, "name": "Nocleo de Luz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 93}, "44:95": {"id": 44095, "name": "Origen de la Belleza", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 119}, "44:96": {"id": 44096, "name": "Logrima de Tierra", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 25}, "44:97": {"id": 44097, "name": "Pedazo de Poder Mogico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 26}, "44:98": {"id": 44098, "name": "Joya de Kailoom", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:99": {"id": 44099, "name": "Pócima Intocable Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 126000, "sheet": "icon_somo", "cell": 24}, "44:100": {"id": 44100, "name": "Pócima Intocable Lv2", "reqLevel": 20, "effect": 0, "slot": 0, "buy": 504000, "sheet": "icon_somo", "cell": 24}, "44:101": {"id": 44101, "name": "Pócima Intocable Lv3", "reqLevel": 45, "effect": 0, "slot": 0, "buy": 1512000, "sheet": "icon_somo", "cell": 24}, "44:102": {"id": 44102, "name": "Pócima de Sanacion Continu", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 24000, "sheet": "icon_somo", "cell": 28}, "44:103": {"id": 44103, "name": "Pócima de Sanacion Continu", "reqLevel": 20, "effect": 0, "slot": 0, "buy": 48000, "sheet": "icon_somo", "cell": 29}, "44:104": {"id": 44104, "name": "Pócima de Sanacion Continu", "reqLevel": 45, "effect": 0, "slot": 0, "buy": 96000, "sheet": "icon_somo", "cell": 30}, "44:105": {"id": 44105, "name": "Pócima de Vitalidad ContiNovato", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 24000, "sheet": "icon_somo", "cell": 31}, "44:106": {"id": 44106, "name": "Pócima de Vitalidad ContiNovato", "reqLevel": 20, "effect": 0, "slot": 0, "buy": 48000, "sheet": "icon_somo", "cell": 32}, "44:107": {"id": 44107, "name": "Pócima de Vitalidad ContiNovato", "reqLevel": 45, "effect": 0, "slot": 0, "buy": 96000, "sheet": "icon_somo", "cell": 33}, "44:108": {"id": 44108, "name": "Pócima Mano Continua Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 24000, "sheet": "icon_somo", "cell": 34}, "44:109": {"id": 44109, "name": "Pócima Mano Continua Lv2", "reqLevel": 20, "effect": 0, "slot": 0, "buy": 48000, "sheet": "icon_somo", "cell": 35}, "44:110": {"id": 44110, "name": "Pócima Mano Continua Lv3", "reqLevel": 45, "effect": 0, "slot": 0, "buy": 96000, "sheet": "icon_somo", "cell": 36}, "44:111": {"id": 44111, "name": "Cerveza Halcon Plateado", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 19800, "sheet": "icon_somo", "cell": 109}, "44:112": {"id": 44112, "name": "Whisky Especial de Gremio", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 43600, "sheet": "icon_somo", "cell": 109}, "44:113": {"id": 44113, "name": "Rocoo de Fluvius", "reqLevel": 50, "effect": 0, "slot": 0, "buy": 390000, "sheet": "icon_somo", "cell": 109}, "44:114": {"id": 44114, "name": "Champagne Haldeck", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 19800, "sheet": "icon_somo", "cell": 109}, "44:115": {"id": 44115, "name": "Arce Puro", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 43600, "sheet": "icon_somo", "cell": 109}, "44:116": {"id": 44116, "name": "Baya de Montaa Sol", "reqLevel": 50, "effect": 0, "slot": 0, "buy": 390000, "sheet": "icon_somo", "cell": 109}, "44:117": {"id": 44117, "name": "Alma Greendieta", "reqLevel": 50, "effect": 0, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 23}, "44:118": {"id": 44118, "name": "Cofre de Angel", "reqLevel": 50, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 122}, "44:119": {"id": 44119, "name": "Buzon Misterioso", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 122}, "44:120": {"id": 44120, "name": "Caja de Dulces", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 121}, "44:121": {"id": 44121, "name": "Accesorio Misterioso de Bo", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:122": {"id": 44122, "name": "Accesorio Misterioso de Bo", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:123": {"id": 44123, "name": "Caja de Bendiciones", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 123}, "44:124": {"id": 44124, "name": "Corculo Premium de Aplicacion", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 174}, "44:125": {"id": 44125, "name": "Moneda Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 114}, "44:126": {"id": 44126, "name": "Boleto Modo Difocil", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:127": {"id": 44127, "name": "Cambia faction simple", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:128": {"id": 44128, "name": "Cupon Premium Wii", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:129": {"id": 44129, "name": "Certificado de Regalo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:130": {"id": 44130, "name": "Premio: 1 Millon de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:131": {"id": 44131, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 247}, "44:132": {"id": 44132, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 122}, "44:133": {"id": 44133, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:134": {"id": 44134, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 253}, "44:135": {"id": 44135, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 123}, "44:136": {"id": 44136, "name": "S", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 146}, "44:137": {"id": 44137, "name": "H", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 147}, "44:138": {"id": 44138, "name": "A", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 148}, "44:139": {"id": 44139, "name": "I", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 149}, "44:140": {"id": 44140, "name": "Y", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 150}, "44:141": {"id": 44141, "name": "A", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 151}, "44:142": {"id": 44142, "name": "Caja de Regalo Festival de", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 121}, "44:143": {"id": 44143, "name": "Caja Fiesta de la Cosecha", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 122}, "44:144": {"id": 44144, "name": "H?p Quo Trung Thu", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 122}, "44:145": {"id": 44145, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 122}, "44:146": {"id": 44146, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 122}, "44:147": {"id": 44147, "name": "Bola de Nieve", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 156}, "44:148": {"id": 44148, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 122}, "44:149": {"id": 44149, "name": "Caja de Regalo de Navidad", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 154}, "44:150": {"id": 44150, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 252}, "44:151": {"id": 44151, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 252}, "44:152": {"id": 44152, "name": "Parrdalis de Ala", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 252}, "44:153": {"id": 44153, "name": "Parrdalis de Garras", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 157}, "44:154": {"id": 44154, "name": "Parrdalis de Corazon", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 160}, "44:155": {"id": 44155, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 154}, "44:156": {"id": 44156, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:157": {"id": 44157, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 245}, "44:158": {"id": 44158, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:159": {"id": 44159, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:160": {"id": 44160, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:161": {"id": 44161, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:162": {"id": 44162, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:163": {"id": 44163, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:164": {"id": 44164, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 242}, "44:165": {"id": 44165, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 254}, "44:166": {"id": 44166, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 254}, "44:167": {"id": 44167, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 254}, "44:168": {"id": 44168, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 254}, "44:169": {"id": 44169, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:170": {"id": 44170, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:171": {"id": 44171, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:172": {"id": 44172, "name": "Caja de Lapis Regnum", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 204}, "44:173": {"id": 44173, "name": "Pócima Regnum", "reqLevel": 0, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 207}, "44:174": {"id": 44174, "name": "Jabulani", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 216}, "44:175": {"id": 44175, "name": "Silbato del Arbitro", "reqLevel": 0, "effect": 73, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 217}, "44:176": {"id": 44176, "name": "Silbato del Arbitro", "reqLevel": 0, "effect": 73, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 217}, "44:177": {"id": 44177, "name": "Píldora Especial Remueve-E", "reqLevel": 0, "effect": 73, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 22}, "44:178": {"id": 44178, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:179": {"id": 44179, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:180": {"id": 44180, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:181": {"id": 44181, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 0}, "44:182": {"id": 44182, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 138}, "44:183": {"id": 44183, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 134}, "44:184": {"id": 44184, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 134}, "44:185": {"id": 44185, "name": "Caja Accesorio Misterioso", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:186": {"id": 44186, "name": "Caja Misteriosa Excepcional", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 121}, "44:187": {"id": 44187, "name": "Bolsa de Suerte", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 110}, "44:188": {"id": 44188, "name": "Bolsa de Suerte Grande", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 110}, "44:189": {"id": 44189, "name": "Caja de Actualizar Misteriosa", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 121}, "44:190": {"id": 44190, "name": "Bolsa Navideoa Pequeoo", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 1000, "sheet": "icon_somo", "cell": 110}, "44:191": {"id": 44191, "name": "Bolsa Defensa Sangrienta dia", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 110}, "44:192": {"id": 44192, "name": "Bolsa Accesorio Misterioso", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 127}, "44:193": {"id": 44193, "name": "Martillo Enlazador Lv6", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:194": {"id": 44194, "name": "Martillo Enlazador Lv7", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:195": {"id": 44195, "name": "Martillo Enlazador Lv1", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:196": {"id": 44196, "name": "Martillo Enlazador Lv2", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:197": {"id": 44197, "name": "Martillo Enlazador Lv3", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:198": {"id": 44198, "name": "Martillo Enlazador Lv4", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:199": {"id": 44199, "name": "Martillo Enlazador Lv5", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:200": {"id": 44200, "name": "Cofre de Tesoros de Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:201": {"id": 44201, "name": "Cofre de Tesoros de Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 122}, "44:202": {"id": 44202, "name": "Cofre de Tesoros Cerrado", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 123}, "44:203": {"id": 44203, "name": "Cofre de Tesoros Cerrado", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 123}, "44:204": {"id": 44204, "name": "Caja de Regalo Accion de G", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 122}, "44:205": {"id": 44205, "name": "Cofre Lapis Elemental", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:206": {"id": 44206, "name": "Cofre Misterioso Lv1", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:207": {"id": 44207, "name": "Cofre Misterioso Lv2", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:208": {"id": 44208, "name": "Bolsa Clase Artoculo Lv1", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:209": {"id": 44209, "name": "Bolsa Clase Artoculo Lv2", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:210": {"id": 44210, "name": "Lapis Imperfecto Lv1", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:211": {"id": 44211, "name": "Lapis Imperfecto Lv2", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:212": {"id": 44212, "name": "Lapis Imperfecto Lv3", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:213": {"id": 44213, "name": "Píldora Pequeña Removedora", "reqLevel": 15, "effect": 50, "slot": 0, "buy": 9900, "sheet": "icon_somo", "cell": 22}, "44:214": {"id": 44214, "name": "Gran Píldora Removedora EXP", "reqLevel": 30, "effect": 50, "slot": 0, "buy": 19800, "sheet": "icon_somo", "cell": 23}, "44:215": {"id": 44215, "name": "Lapis Caja Fortuna", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:216": {"id": 44216, "name": "Piedrita Mogica de Bolsillo", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:217": {"id": 44217, "name": "Huevo pascua lvl 1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:218": {"id": 44218, "name": "Diosa de Furia Destapada", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:219": {"id": 44219, "name": "Huevo pascua lvl 1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:220": {"id": 44220, "name": "Diosa de Luz Destapada", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 127}, "44:221": {"id": 44221, "name": "Clon Pequeoo Elkid", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:222": {"id": 44222, "name": "Clon Pequeoo Elkid", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:223": {"id": 44223, "name": "Helado de Vainilla", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 100000, "sheet": "icon_somo", "cell": 143}, "44:224": {"id": 44224, "name": "Helado de Melon", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 100000, "sheet": "icon_somo", "cell": 144}, "44:225": {"id": 44225, "name": "Helado de Uva", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 100000, "sheet": "icon_somo", "cell": 145}, "44:226": {"id": 44226, "name": "Caja de Helado Misterioso", "reqLevel": 1, "effect": 42, "slot": 0, "buy": 10000, "sheet": "icon_somo", "cell": 154}, "44:227": {"id": 44227, "name": "Pieza de Piedra Contaminada", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 154}, "44:228": {"id": 44228, "name": "Cuero de Alta Calidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 193}, "44:229": {"id": 44229, "name": "Tenedor Dorado", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 320, "sheet": "icon_somo", "cell": 194}, "44:230": {"id": 44230, "name": "Cinturon Andrajoso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 320, "sheet": "icon_somo", "cell": 102}, "44:231": {"id": 44231, "name": "Veneno Rilan", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 9}, "44:232": {"id": 44232, "name": "Pieza de Metal Oxidada", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 66}, "44:233": {"id": 44233, "name": "Poderoso Martillo de Piedra", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 195}, "44:234": {"id": 44234, "name": "Dura Pieza de Madera", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 74}, "44:235": {"id": 44235, "name": "Huevo de pascua lvl 11", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:236": {"id": 44236, "name": "Huevo de pascua lvl 12", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:237": {"id": 44237, "name": "GM Martillo de Extracción", "reqLevel": 0, "effect": 58, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 62}, "44:238": {"id": 44238, "name": "Huevo pascua lvl 13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:239": {"id": 44239, "name": "Huevo pascua lvl 14", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:240": {"id": 44240, "name": "Huevo pascua lvl 15", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:241": {"id": 44241, "name": "Huevo pascua lvl 16", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:242": {"id": 44242, "name": "Huevo pascua lvl 17", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 121}, "44:243": {"id": 44243, "name": "Esencia de Esporitu ContaManos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 138}, "44:244": {"id": 44244, "name": "Polvo Misterioso", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 360, "sheet": "icon_somo", "cell": 138}, "44:245": {"id": 44245, "name": "organo de Insecto Desarrol", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 138}, "44:246": {"id": 44246, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 0}, "44:247": {"id": 44247, "name": "Flor Akabes", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 198}, "44:248": {"id": 44248, "name": "Pequeña Estatua", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 360, "sheet": "icon_somo", "cell": 199}, "44:249": {"id": 44249, "name": "Pieza de Paoo Regnum", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 200}, "44:250": {"id": 44250, "name": "Flor Trompeta", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 189}, "44:251": {"id": 44251, "name": "Loquido de Insecto", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 201}, "44:252": {"id": 44252, "name": "Costilla de Bestia Feroz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 202}, "44:253": {"id": 44253, "name": "Nocleo Regnum", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 203}, "44:254": {"id": 44254, "name": "Garra Filosa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 340, "sheet": "icon_somo", "cell": 71}, "44:255": {"id": 44255, "name": "Huevo pascua lvl18", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 27}, "95:1": {"id": 95001, "name": "Arma Lapisia", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 70}, "95:2": {"id": 95002, "name": "Lapisia Poderosa del Syeeric", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:3": {"id": 95003, "name": "GM", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:4": {"id": 95004, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:5": {"id": 95005, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:6": {"id": 95006, "name": "Armadura Lapisia", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 71}, "95:7": {"id": 95007, "name": "Lapisia de Defensa de Syeeric", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 73}, "95:8": {"id": 95008, "name": "GM", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 73}, "95:9": {"id": 95009, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:10": {"id": 95010, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:11": {"id": 95011, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 79}, "95:12": {"id": 95012, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 78}, "95:13": {"id": 95013, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:14": {"id": 95014, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:15": {"id": 95015, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 76, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 74}, "95:16": {"id": 95016, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 77, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 75}, "95:17": {"id": 95017, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 78, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 76}, "95:18": {"id": 95018, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:19": {"id": 95019, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:20": {"id": 95020, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:21": {"id": 95021, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:22": {"id": 95022, "name": "Lapisia Perfecta de Armas Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:23": {"id": 95023, "name": "Lapisia Perfecta de Armas Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:24": {"id": 95024, "name": "Lapisia Perfecta de Armas Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:25": {"id": 95025, "name": "Lapisia Perfecta de Armas Lv4", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:26": {"id": 95026, "name": "Lapisia Perfecta de Armas Lv5", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:27": {"id": 95027, "name": "Lapisia Perfecta de Armas Lv6", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:28": {"id": 95028, "name": "Lapisia Perfecta de Armas Lv7", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:29": {"id": 95029, "name": "Lapisia Perfecta de Armas Lv8", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:30": {"id": 95030, "name": "Lapisia Perfecta de Armas Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:31": {"id": 95031, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:32": {"id": 95032, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:33": {"id": 95033, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:34": {"id": 95034, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:35": {"id": 95035, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:36": {"id": 95036, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:37": {"id": 95037, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:38": {"id": 95038, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:39": {"id": 95039, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:40": {"id": 95040, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:41": {"id": 95041, "name": "Lapisia Perfecta de Armas", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 80}, "95:42": {"id": 95042, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:43": {"id": 95043, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:44": {"id": 95044, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:45": {"id": 95045, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:46": {"id": 95046, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:47": {"id": 95047, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:48": {"id": 95048, "name": "Lapisia Perf. Arm. Lv7", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:49": {"id": 95049, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:50": {"id": 95050, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:51": {"id": 95051, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:52": {"id": 95052, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:53": {"id": 95053, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:54": {"id": 95054, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:55": {"id": 95055, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:56": {"id": 95056, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:57": {"id": 95057, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:58": {"id": 95058, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:59": {"id": 95059, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:60": {"id": 95060, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:61": {"id": 95061, "name": "Lapisia Perfecta de Armadu", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 81}, "95:62": {"id": 95062, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:63": {"id": 95063, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_rapis", "cell": 72}, "95:64": {"id": 95064, "name": "Lapisia de Arma de Suminis", "reqLevel": 1, "effect": 76, "slot": 1, "buy": 0, "sheet": "icon_rapis", "cell": 74}, "95:65": {"id": 95065, "name": "Craft Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 112}, "95:66": {"id": 95066, "name": "Safe Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 113}, "95:67": {"id": 95067, "name": "Mystic Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 114}, "95:68": {"id": 95068, "name": "Wise Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 115}, "95:69": {"id": 95069, "name": "Shwerd Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 116}, "95:70": {"id": 95070, "name": "Fortune Lapis Lv9", "reqLevel": 1, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 117}, "95:71": {"id": 95071, "name": "Life Lapis Lv9", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 6}, "95:72": {"id": 95072, "name": "Vigor Lapis Lv9", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 7}, "95:73": {"id": 95073, "name": "Mental Lapis Lv9", "reqLevel": 0, "effect": 0, "slot": 1, "buy": 270, "sheet": "icon_rapis", "cell": 8}, "100:1": {"id": 100001, "name": "Pócima Etain", "reqLevel": 0, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 22}, "100:2": {"id": 100002, "name": "Remedio Vitalidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 2}, "100:3": {"id": 100003, "name": "Remedio Resistente", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 1}, "100:4": {"id": 100004, "name": "Remedio Mano", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 3}, "100:5": {"id": 100005, "name": "Brebaje Golpe Limpio", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 4}, "100:6": {"id": 100006, "name": "Brebaje de Defensa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 5}, "100:7": {"id": 100007, "name": "Brebaje de Hechiceroa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 6}, "100:8": {"id": 100008, "name": "Brebaje Veloz", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 32}, "100:9": {"id": 100009, "name": "Brejaje Maestroa de Armas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 33}, "100:10": {"id": 100010, "name": "Brebaje Tirofijo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 37}, "100:11": {"id": 100011, "name": "Brebaje Francotirador", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 35}, "100:12": {"id": 100012, "name": "Brebaje Arte Negro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 36}, "100:13": {"id": 100013, "name": "Brebaje de Concentración", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 34}, "100:14": {"id": 100014, "name": "Remedio Resistente Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 26}, "100:15": {"id": 100015, "name": "Remedio Resistente Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 27}, "100:16": {"id": 100016, "name": "Remedio Resistente Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 28}, "100:17": {"id": 100017, "name": "Remedio Vitalidad Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 23}, "100:18": {"id": 100018, "name": "Remedio Vitalidad Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 24}, "100:19": {"id": 100019, "name": "Remedio Vitalidad Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 25}, "100:20": {"id": 100020, "name": "Remedio Mano Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 29}, "100:21": {"id": 100021, "name": "Remedio Mano Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 30}, "100:22": {"id": 100022, "name": "Remedio Mano Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 31}, "100:23": {"id": 100023, "name": "Remedio Resistente Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 38}, "100:24": {"id": 100024, "name": "Remedio Resistente Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 39}, "100:25": {"id": 100025, "name": "Remedio Resistente Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 40}, "100:26": {"id": 100026, "name": "Remedio Reaccion Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 41}, "100:27": {"id": 100027, "name": "Remedio Reaccion Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 42}, "100:28": {"id": 100028, "name": "Remedio Reaccion Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 43}, "100:29": {"id": 100029, "name": "Remedio Agilidad Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 44}, "100:30": {"id": 100030, "name": "Remedio Agilidad Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 45}, "100:31": {"id": 100031, "name": "Remedio Agilidad Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 46}, "100:32": {"id": 100032, "name": "Remedio Buena Suerte Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 47}, "100:33": {"id": 100033, "name": "Remedio Buena Suerte Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 48}, "100:34": {"id": 100034, "name": "Remedio Buena Suerte Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 49}, "100:35": {"id": 100035, "name": "Remedio Inteligencia Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 53}, "100:36": {"id": 100036, "name": "Remedio Inteligencia Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 54}, "100:37": {"id": 100037, "name": "Remedio Inteligencia Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 55}, "100:38": {"id": 100038, "name": "Remedio Sabiduroa Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 50}, "100:39": {"id": 100039, "name": "Remedio Sabiduroa Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 51}, "100:40": {"id": 100040, "name": "Remedio Sabiduroa Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 52}, "100:41": {"id": 100041, "name": "Bendicion Diosa", "reqLevel": 0, "effect": 30, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:42": {"id": 100042, "name": "Aumento EXP 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 7}, "100:43": {"id": 100043, "name": "Aumento EXP 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 8}, "100:44": {"id": 100044, "name": "Runa Resurreccion", "reqLevel": 0, "effect": 37, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:45": {"id": 100045, "name": "Runa Congregadora de Alianzas", "reqLevel": 0, "effect": 31, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 10}, "100:46": {"id": 100046, "name": "Runa Movimiento", "reqLevel": 0, "effect": 32, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 11}, "100:47": {"id": 100047, "name": "Piedra Reanudadora de Skill", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 12}, "100:48": {"id": 100048, "name": "Piedra Renueva Stats", "reqLevel": 0, "effect": 34, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 13}, "100:49": {"id": 100049, "name": "Martillo Enlazador", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:50": {"id": 100050, "name": "Resistente Eterna - 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 15}, "100:51": {"id": 100051, "name": "Resistente Eterna - 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 16}, "100:52": {"id": 100052, "name": "Prevencion Drop de Artoculo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 17}, "100:53": {"id": 100053, "name": "Prevencion Drop de Artoculo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 18}, "100:54": {"id": 100054, "name": "Runa de Acceso - Bodega", "reqLevel": 0, "effect": 35, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 19}, "100:55": {"id": 100055, "name": "Prevencion de EXP Drop - 1h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 20}, "100:56": {"id": 100056, "name": "Prevencion de EXP Drop - 3h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 21}, "100:57": {"id": 100057, "name": "Prevencion de EXP Drop - 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 76}, "100:58": {"id": 100058, "name": "Remedio Vitalidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 2}, "100:59": {"id": 100059, "name": "Remedio Resistente", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 1}, "100:60": {"id": 100060, "name": "Remedio Mano", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 3}, "100:61": {"id": 100061, "name": "Brebaje Golpe Limpio XT", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 4}, "100:62": {"id": 100062, "name": "Brebaje de Defensa XT", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 5}, "100:63": {"id": 100063, "name": "Brebaje de Hechiceroa XT", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 6}, "100:64": {"id": 100064, "name": "Mensaje al Servidor", "reqLevel": 0, "effect": 38, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 67}, "100:65": {"id": 100065, "name": "Piedra Teleportadora", "reqLevel": 0, "effect": 39, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 65}, "100:66": {"id": 100066, "name": "Martillo Reparativo", "reqLevel": 0, "effect": 40, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 56}, "100:67": {"id": 100067, "name": "Runa Resurreccion de Blanco", "reqLevel": 0, "effect": 41, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 74}, "100:68": {"id": 100068, "name": "Bolsa Lapis Misterioso", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 75}, "100:69": {"id": 100069, "name": "Aumento de Fama", "reqLevel": 0, "effect": 43, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 66}, "100:70": {"id": 100070, "name": "Pergamino Cambia Apariencia", "reqLevel": 0, "effect": 44, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 63}, "100:71": {"id": 100071, "name": "Pergamino Cambia Sexo", "reqLevel": 0, "effect": 45, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 64}, "100:72": {"id": 100072, "name": "Amuleto Dragón Azul", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 58}, "100:73": {"id": 100073, "name": "Amuleto Tigre Blanco", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 59}, "100:74": {"id": 100074, "name": "Amuleto Fonix Rojo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 57}, "100:75": {"id": 100075, "name": "Bodega Doble", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 73}, "100:76": {"id": 100076, "name": "Aumenta Drop de Oro - 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 68}, "100:77": {"id": 100077, "name": "Prevencion Drop de Artoculos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 72}, "100:78": {"id": 100078, "name": "Bolsa Artoculo Normal", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 60}, "100:79": {"id": 100079, "name": "Bolsa Artoculo Difocil", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 61}, "100:80": {"id": 100080, "name": "Bolsa Artoculo Moximo", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 62}, "100:81": {"id": 100081, "name": "Runa Resurreccion Breve", "reqLevel": 0, "effect": 37, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 81}, "100:82": {"id": 100082, "name": "Exclusivo para el Operador", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 174}, "100:83": {"id": 100083, "name": "Aumento Drop de Oro - 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 82}, "100:84": {"id": 100084, "name": "Remedio Energoa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 26}, "100:85": {"id": 100085, "name": "Remedio Vital", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 23}, "100:86": {"id": 100086, "name": "Remedio Esporitu", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 29}, "100:87": {"id": 100087, "name": "Prevencion Leve Drop de EXP", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 7}, "100:88": {"id": 100088, "name": "Aumento Leve Drop de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 82}, "100:89": {"id": 100089, "name": "Piedra Reanudadora de Skill", "reqLevel": 0, "effect": 33, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 12}, "100:90": {"id": 100090, "name": "Piedra Renueva Stats", "reqLevel": 0, "effect": 34, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 13}, "100:91": {"id": 100091, "name": "Pócima Etain", "reqLevel": 0, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 22}, "100:92": {"id": 100092, "name": "Remedio Resistente Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 26}, "100:93": {"id": 100093, "name": "Remedio Resistente Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 27}, "100:94": {"id": 100094, "name": "Remedio Resistente Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 28}, "100:95": {"id": 100095, "name": "Remedio Vitalidad Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 23}, "100:96": {"id": 100096, "name": "Remedio Vitalidad Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 24}, "100:97": {"id": 100097, "name": "Remedio Vitalidad Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 25}, "100:98": {"id": 100098, "name": "Remedio Mano Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 29}, "100:99": {"id": 100099, "name": "Remedio Mano Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 30}, "100:100": {"id": 100100, "name": "Remedio Mano Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 31}, "100:101": {"id": 100101, "name": "Brebaje de Golpe Limpio Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 4}, "100:102": {"id": 100102, "name": "Brebaje de Golpe Limpio Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 4}, "100:103": {"id": 100103, "name": "Brebaje de Golpe Limpio Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 4}, "100:104": {"id": 100104, "name": "Brebaje de Defensa Lv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 5}, "100:105": {"id": 100105, "name": "Brebaje de Defensa Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 5}, "100:106": {"id": 100106, "name": "Brebaje de Defensa Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 5}, "100:107": {"id": 100107, "name": "Remedio Velocidad", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 32}, "100:108": {"id": 100108, "name": "Piedra Sol EXP de 1h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 7}, "100:109": {"id": 100109, "name": "Piedra Sol EXP de 12 h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 7}, "100:110": {"id": 100110, "name": "Prevencion de EXP Drop", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 20}, "100:111": {"id": 100111, "name": "Resistente Eterna - 1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 15}, "100:112": {"id": 100112, "name": "Prevencion Drop de Artoculos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 17}, "100:113": {"id": 100113, "name": "Amuleto Misterioso", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 107}, "100:114": {"id": 100114, "name": "Aumento Monimo de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 82}, "100:115": {"id": 100115, "name": "Petardo Victoria", "reqLevel": 0, "effect": 46, "slot": 0, "buy": 1000, "sheet": "icon_somo2", "cell": 118}, "100:116": {"id": 100116, "name": "Petardo Amor", "reqLevel": 0, "effect": 46, "slot": 0, "buy": 1000, "sheet": "icon_somo2", "cell": 119}, "100:117": {"id": 100117, "name": "Petardo Conquista", "reqLevel": 0, "effect": 46, "slot": 0, "buy": 1000, "sheet": "icon_somo2", "cell": 117}, "100:118": {"id": 100118, "name": "Poder de Riter Lv1", "reqLevel": 21, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 38}, "100:119": {"id": 100119, "name": "Poder de Riter Lv2", "reqLevel": 36, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 39}, "100:120": {"id": 100120, "name": "Poder de Riter Lv3", "reqLevel": 51, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 40}, "100:121": {"id": 100121, "name": "Competencia de Heliy Lv1", "reqLevel": 21, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 47}, "100:122": {"id": 100122, "name": "Competencia de Heliy Lv2", "reqLevel": 36, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 48}, "100:123": {"id": 100123, "name": "Competencia de Heliy Lv3", "reqLevel": 51, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 49}, "100:124": {"id": 100124, "name": "Habilidad de Apostel Lv1", "reqLevel": 21, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 50}, "100:125": {"id": 100125, "name": "Habilidad de Apostel Lv2", "reqLevel": 36, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 51}, "100:126": {"id": 100126, "name": "Habilidad Modo Apostel Lv3", "reqLevel": 51, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 52}, "100:127": {"id": 100127, "name": "Prevencion Leve Drop de Articulos", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 17}, "100:128": {"id": 100128, "name": "Petardo Mariposa", "reqLevel": 0, "effect": 46, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 118}, "100:129": {"id": 100129, "name": "Runa Resucitadora de 3 h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 120}, "100:130": {"id": 100130, "name": "Runa Resucitadora de 6 ho", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 120}, "100:131": {"id": 100131, "name": "Runa Transportadora - La Capital", "reqLevel": 0, "effect": 47, "slot": 0, "buy": 16800, "sheet": "icon_somo2", "cell": 65}, "100:132": {"id": 100132, "name": "Runa Transportadora - Contrabando", "reqLevel": 0, "effect": 48, "slot": 0, "buy": 23700, "sheet": "icon_somo2", "cell": 65}, "100:133": {"id": 100133, "name": "Runa Transportadora - Arena", "reqLevel": 0, "effect": 49, "slot": 0, "buy": 23700, "sheet": "icon_somo2", "cell": 65}, "100:134": {"id": 100134, "name": "Aumento Drop de Oro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 68}, "100:135": {"id": 100135, "name": "Piedra Sol EXP", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 7}, "100:136": {"id": 100136, "name": "Piedra Cambia Nombre", "reqLevel": 0, "effect": 51, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 67}, "100:137": {"id": 100137, "name": "Bolsa Lapis Casco", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 17}, "100:138": {"id": 100138, "name": "Piedra Teleportadora a Gremio", "reqLevel": 0, "effect": 56, "slot": 0, "buy": 13270, "sheet": "icon_somo2", "cell": 65}, "100:139": {"id": 100139, "name": "Amuleto de Suerte", "reqLevel": 0, "effect": 57, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 57}, "100:140": {"id": 100140, "name": "Martillo Extracción Pequeo", "reqLevel": 0, "effect": 58, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 122}, "100:141": {"id": 100141, "name": "Martillo Extracción Grande", "reqLevel": 0, "effect": 58, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 122}, "100:142": {"id": 100142, "name": "Mini Caja Misteriosa", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 75}, "100:143": {"id": 100143, "name": "Caja Misteriosa Jumbo", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 62}, "100:144": {"id": 100144, "name": "Caja de la Llave", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 70}, "100:145": {"id": 100145, "name": "Remedio Resistente Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 38}, "100:146": {"id": 100146, "name": "Remedio Resistente Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 39}, "100:147": {"id": 100147, "name": "Remedio Resistente Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 40}, "100:148": {"id": 100148, "name": "Remedio Reaccion Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 41}, "100:149": {"id": 100149, "name": "Remedio Reaccion Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 42}, "100:150": {"id": 100150, "name": "Remedio Reaccion Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 43}, "100:151": {"id": 100151, "name": "Remedio Agilidad Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 44}, "100:152": {"id": 100152, "name": "Remedio Agilidad Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 45}, "100:153": {"id": 100153, "name": "Remedio Agilidad Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 46}, "100:154": {"id": 100154, "name": "Remedio Buena Suerte Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 47}, "100:155": {"id": 100155, "name": "Remedio Buena Suerte Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 48}, "100:156": {"id": 100156, "name": "Remedio Buena Suerte Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 49}, "100:157": {"id": 100157, "name": "Remedio Inteligencia Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 53}, "100:158": {"id": 100158, "name": "Remedio Inteligencia Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 54}, "100:159": {"id": 100159, "name": "Remedio Inteligencia Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 55}, "100:160": {"id": 100160, "name": "Remedio Sabiduroa Lv1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 50}, "100:161": {"id": 100161, "name": "Remedio Sabiduroa Lv2", "reqLevel": 16, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 51}, "100:162": {"id": 100162, "name": "Remedio Sabiduroa Lv3", "reqLevel": 31, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 52}, "100:163": {"id": 100163, "name": "Runa Resucitadora 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:164": {"id": 100164, "name": "Runa Resucitadora 15 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:165": {"id": 100165, "name": "Runa Resucitadora 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:166": {"id": 100166, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 39, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 122}, "100:167": {"id": 100167, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 39, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 33}, "100:168": {"id": 100168, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 39, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 121}, "100:169": {"id": 100169, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 59, "slot": 0, "buy": 16800, "sheet": "icon_somo2", "cell": 65}, "100:170": {"id": 100170, "name": "Runa de Acceso a Subasta", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 137}, "100:171": {"id": 100171, "name": "Runa de Recreación", "reqLevel": 0, "effect": 62, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 137}, "100:172": {"id": 100172, "name": "Aumento EXP 30 doas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 8}, "100:173": {"id": 100173, "name": "Prevencion EXP Drop 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 21}, "100:174": {"id": 100174, "name": "Duplica slots Bodega 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 73}, "100:175": {"id": 100175, "name": "Aumento Drop de Oro 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 68}, "100:176": {"id": 100176, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 70}, "100:177": {"id": 100177, "name": "Piedra de Muerte Doble 24h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 148}, "100:178": {"id": 100178, "name": "Piedra de Muerte Doble 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 185}, "100:179": {"id": 100179, "name": "Piedra de Muerte Doble 15 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 181}, "100:180": {"id": 100180, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 181}, "100:181": {"id": 100181, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:182": {"id": 100182, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:183": {"id": 100183, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:184": {"id": 100184, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:185": {"id": 100185, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:186": {"id": 100186, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:187": {"id": 100187, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:188": {"id": 100188, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 75}, "100:189": {"id": 100189, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 174}, "100:190": {"id": 100190, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 222}, "100:191": {"id": 100191, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 154}, "100:192": {"id": 100192, "name": "Martillo Enlazador Perfecto", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:193": {"id": 100193, "name": "Martillo Enlazador Lv6", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:194": {"id": 100194, "name": "Martillo Enlazador Lv7", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:195": {"id": 100195, "name": "Martillo Enlazador Lv1", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:196": {"id": 100196, "name": "Martillo Enlazador Lv2", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:197": {"id": 100197, "name": "Martillo Enlazador Lv3", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:198": {"id": 100198, "name": "Martillo Enlazador Lv4", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:199": {"id": 100199, "name": "Martillo Enlazador Lv5", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:200": {"id": 100200, "name": "??? GM??", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 223}, "100:201": {"id": 100201, "name": "?? GM??", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 236}, "100:202": {"id": 100202, "name": "Recreation Perfecta", "reqLevel": 0, "effect": 62, "slot": 1, "buy": 0, "sheet": "icon_somo2", "cell": 208}, "100:203": {"id": 100203, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 238}, "100:204": {"id": 100204, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 58, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 239}, "100:205": {"id": 100205, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 240}, "100:206": {"id": 100206, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 243}, "100:207": {"id": 100207, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 251}, "100:208": {"id": 100208, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:209": {"id": 100209, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:210": {"id": 100210, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:211": {"id": 100211, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:212": {"id": 100212, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:213": {"id": 100213, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:214": {"id": 100214, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:215": {"id": 100215, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:216": {"id": 100216, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:217": {"id": 100217, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:218": {"id": 100218, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 208}, "100:219": {"id": 100219, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 207}, "100:220": {"id": 100220, "name": "Runa Resucitadora 6h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:221": {"id": 100221, "name": "Runa Resucitadora 7 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:222": {"id": 100222, "name": "Runa Resucitadora 15 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 148}, "100:223": {"id": 100223, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 148}, "100:224": {"id": 100224, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 71}, "100:225": {"id": 100225, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 241}, "100:226": {"id": 100226, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 151}, "100:227": {"id": 100227, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 150}, "100:228": {"id": 100228, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:229": {"id": 100229, "name": "Runa Resucitadora 30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:230": {"id": 100230, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:231": {"id": 100231, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:232": {"id": 100232, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:233": {"id": 100233, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:234": {"id": 100234, "name": "Martillo GM Enlazador", "reqLevel": 0, "effect": 69, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:235": {"id": 100235, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:236": {"id": 100236, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:237": {"id": 100237, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:238": {"id": 100238, "name": "Martillo Enlazador Lv7", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 197}, "100:239": {"id": 100239, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:240": {"id": 100240, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:241": {"id": 100241, "name": "Runa recreacion Simple", "reqLevel": 0, "effect": 62, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 137}, "100:242": {"id": 100242, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "100:243": {"id": 100243, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 175}, "100:244": {"id": 100244, "name": "Runa de Resurreccion NT", "reqLevel": 0, "effect": 37, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 9}, "100:245": {"id": 100245, "name": "Poción de la diosa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 20}, "100:246": {"id": 100246, "name": "Flecha de la justicia", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 177}, "100:247": {"id": 100247, "name": "Esencia Crowley", "reqLevel": 0, "effect": 85, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 178}, "100:248": {"id": 100248, "name": "Loquido Crowley", "reqLevel": 0, "effect": 92, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 180}, "100:249": {"id": 100249, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 15}, "100:250": {"id": 100250, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 120}, "100:251": {"id": 100251, "name": "Martillo Enlazador", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 14}, "100:252": {"id": 100252, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 164}, "100:253": {"id": 100253, "name": "Runa Batalla lvl 1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 149}, "100:254": {"id": 100254, "name": "Runa Batalla lvl 2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 66}, "100:255": {"id": 100255, "name": "Runa batalla lvl 3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo2", "cell": 0}, "101:1": {"id": 101001, "name": "Runa Recreación STR", "reqLevel": 0, "effect": 63, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 179}, "101:2": {"id": 101002, "name": "Runa Recreación DEX", "reqLevel": 0, "effect": 64, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 191}, "101:3": {"id": 101003, "name": "Runa Recreación INT", "reqLevel": 0, "effect": 65, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 189}, "101:4": {"id": 101004, "name": "Runa Recreación WIS", "reqLevel": 0, "effect": 66, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 190}, "101:5": {"id": 101005, "name": "Runa Recreación REC", "reqLevel": 0, "effect": 67, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 188}, "101:6": {"id": 101006, "name": "Runa Recreación LUC", "reqLevel": 0, "effect": 68, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 192}, "101:7": {"id": 101007, "name": "Frasco Artesano", "reqLevel": 0, "effect": 93, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 181}, "101:8": {"id": 101008, "name": "Frasco Astuto", "reqLevel": 0, "effect": 94, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 186}, "101:9": {"id": 101009, "name": "Frasco Mostico", "reqLevel": 0, "effect": 95, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 184}, "101:10": {"id": 101010, "name": "Frasco Sabio", "reqLevel": 0, "effect": 96, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 185}, "101:11": {"id": 101011, "name": "Frasco Seguro", "reqLevel": 0, "effect": 97, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 183}, "101:12": {"id": 101012, "name": "Frasco Fortuna", "reqLevel": 0, "effect": 98, "slot": 0, "buy": 5000000, "sheet": "icon_somo3", "cell": 187}, "101:13": {"id": 101013, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 62}, "101:14": {"id": 101014, "name": "Runa Media Batalla 24h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 148}, "101:15": {"id": 101015, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 14}, "101:16": {"id": 101016, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 15}, "101:17": {"id": 101017, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:18": {"id": 101018, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:19": {"id": 101019, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:20": {"id": 101020, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:21": {"id": 101021, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:22": {"id": 101022, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 65}, "101:23": {"id": 101023, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:24": {"id": 101024, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:25": {"id": 101025, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:26": {"id": 101026, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:27": {"id": 101027, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:28": {"id": 101028, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:29": {"id": 101029, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:30": {"id": 101030, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 138}, "101:31": {"id": 101031, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:32": {"id": 101032, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:33": {"id": 101033, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:34": {"id": 101034, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:35": {"id": 101035, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:36": {"id": 101036, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:37": {"id": 101037, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:38": {"id": 101038, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:39": {"id": 101039, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:40": {"id": 101040, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:41": {"id": 101041, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:42": {"id": 101042, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:43": {"id": 101043, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:44": {"id": 101044, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:45": {"id": 101045, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:46": {"id": 101046, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:47": {"id": 101047, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:48": {"id": 101048, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:49": {"id": 101049, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:50": {"id": 101050, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:51": {"id": 101051, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:52": {"id": 101052, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:53": {"id": 101053, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:54": {"id": 101054, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:55": {"id": 101055, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:56": {"id": 101056, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:57": {"id": 101057, "name": "Mapa de Mazmorra 1 uso", "reqLevel": 0, "effect": 100, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 174}, "101:58": {"id": 101058, "name": "Mapa de Mazmorra 24h", "reqLevel": 0, "effect": 100, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 174}, "101:59": {"id": 101059, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 57}, "101:60": {"id": 101060, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:61": {"id": 101061, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:62": {"id": 101062, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:63": {"id": 101063, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:64": {"id": 101064, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:65": {"id": 101065, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:66": {"id": 101066, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:67": {"id": 101067, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:68": {"id": 101068, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:69": {"id": 101069, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:70": {"id": 101070, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:71": {"id": 101071, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 20}, "101:72": {"id": 101072, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 20}, "101:73": {"id": 101073, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 20}, "101:74": {"id": 101074, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 20}, "101:75": {"id": 101075, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 107}, "101:76": {"id": 101076, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 75}, "101:77": {"id": 101077, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 30}, "101:78": {"id": 101078, "name": "Mapa de Mazmorra 3d", "reqLevel": 0, "effect": 100, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 174}, "101:79": {"id": 101079, "name": "Mapa de Mazmorra 7 d", "reqLevel": 0, "effect": 100, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 174}, "101:80": {"id": 101080, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:81": {"id": 101081, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:82": {"id": 101082, "name": "NAKED", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:83": {"id": 101083, "name": "1 AP", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:84": {"id": 101084, "name": "10 aAP", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:85": {"id": 101085, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:86": {"id": 101086, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:87": {"id": 101087, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:88": {"id": 101088, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:89": {"id": 101089, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:90": {"id": 101090, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 89}, "101:91": {"id": 101091, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 9}, "101:92": {"id": 101092, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:93": {"id": 101093, "name": "Piedra EXP Premium 1h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:94": {"id": 101094, "name": "Piedra EXP Premium 3h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:95": {"id": 101095, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:96": {"id": 101096, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:97": {"id": 101097, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:98": {"id": 101098, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:99": {"id": 101099, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 98}, "101:100": {"id": 101100, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 99}, "101:101": {"id": 101101, "name": "Cubo Lapisia Perfecto", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:102": {"id": 101102, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 65}, "101:103": {"id": 101103, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 65}, "101:104": {"id": 101104, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:105": {"id": 101105, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:106": {"id": 101106, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:107": {"id": 101107, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:108": {"id": 101108, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:109": {"id": 101109, "name": "Pergamino Teleportador de", "reqLevel": 0, "effect": 104, "slot": 0, "buy": 1500, "sheet": "icon_somo3", "cell": 65}, "101:110": {"id": 101110, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:111": {"id": 101111, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:112": {"id": 101112, "name": "Runa de Premio Especial:", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 115}, "101:113": {"id": 101113, "name": "Runa de Premio Especial:", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 115}, "101:114": {"id": 101114, "name": "Piedra EXP Premium Lv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 148}, "101:115": {"id": 101115, "name": "Piedra EXP Premium Lv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 148}, "101:116": {"id": 101116, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:117": {"id": 101117, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 116}, "101:118": {"id": 101118, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 117}, "101:119": {"id": 101119, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 118}, "101:120": {"id": 101120, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:121": {"id": 101121, "name": "Runa de Premio Especial: Adamas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 115}, "101:122": {"id": 101122, "name": "Runa de Premio Especial: Adamas", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 115}, "101:123": {"id": 101123, "name": "Pócima de Etain Especial", "reqLevel": 0, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 22}, "101:124": {"id": 101124, "name": "Movimiento Nostrum Especial", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 32}, "101:125": {"id": 101125, "name": "Runa Transportadora Especial", "reqLevel": 0, "effect": 47, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 65}, "101:126": {"id": 101126, "name": "Runa Transportadora Especial", "reqLevel": 0, "effect": 48, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 65}, "101:127": {"id": 101127, "name": "Runa Resucitadora Especialal", "reqLevel": 0, "effect": 37, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 9}, "101:128": {"id": 101128, "name": "Runa Resucitadora Especial", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 9}, "101:129": {"id": 101129, "name": "Pergamino de Mapa de Dungeons", "reqLevel": 0, "effect": 100, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 174}, "101:130": {"id": 101130, "name": "Piedra Reanudadora de Skills", "reqLevel": 0, "effect": 33, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 12}, "101:131": {"id": 101131, "name": "Piedra Renueva Stats Especial", "reqLevel": 0, "effect": 34, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 13}, "101:132": {"id": 101132, "name": "Amuleto Suerte Especial", "reqLevel": 0, "effect": 103, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 118}, "101:133": {"id": 101133, "name": "Runa Continua de Restauracion", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 120}, "101:134": {"id": 101134, "name": "Piedra de EXP Premiun 3h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:135": {"id": 101135, "name": "Runa Continua de Restauracion", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:136": {"id": 101136, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:137": {"id": 101137, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:138": {"id": 101138, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:139": {"id": 101139, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:140": {"id": 101140, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:141": {"id": 101141, "name": "Caja de Lapisia Perfecta", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 163}, "101:142": {"id": 101142, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 137}, "101:143": {"id": 101143, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:144": {"id": 101144, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:145": {"id": 101145, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 19}, "101:146": {"id": 101146, "name": "Piedra de EXP Doble", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 148}, "101:147": {"id": 101147, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 146}, "101:148": {"id": 101148, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:149": {"id": 101149, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:150": {"id": 101150, "name": "Cubo de Transferencia", "reqLevel": 0, "effect": 105, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:151": {"id": 101151, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:152": {"id": 101152, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:153": {"id": 101153, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:154": {"id": 101154, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:155": {"id": 101155, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:156": {"id": 101156, "name": "Barniz Transferencia Nv1", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:157": {"id": 101157, "name": "Barniz Transferencia Nv2", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:158": {"id": 101158, "name": "Barniz Transferencia Nv3", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:159": {"id": 101159, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 66}, "101:160": {"id": 101160, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 159}, "101:161": {"id": 101161, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 137}, "101:162": {"id": 101162, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 66}, "101:163": {"id": 101163, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:164": {"id": 101164, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:165": {"id": 101165, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 17, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:166": {"id": 101166, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:167": {"id": 101167, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:168": {"id": 101168, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:169": {"id": 101169, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:170": {"id": 101170, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 198}, "101:171": {"id": 101171, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 199}, "101:172": {"id": 101172, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 171}, "101:173": {"id": 101173, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 202}, "101:174": {"id": 101174, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 200}, "101:175": {"id": 101175, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 201}, "101:176": {"id": 101176, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 24}, "101:177": {"id": 101177, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 176}, "101:178": {"id": 101178, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:179": {"id": 101179, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:180": {"id": 101180, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:181": {"id": 101181, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:182": {"id": 101182, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:183": {"id": 101183, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:184": {"id": 101184, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:185": {"id": 101185, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 31, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:186": {"id": 101186, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 32, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:187": {"id": 101187, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 36, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:188": {"id": 101188, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:189": {"id": 101189, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:190": {"id": 101190, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:191": {"id": 101191, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:192": {"id": 101192, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:193": {"id": 101193, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:194": {"id": 101194, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 32}, "101:195": {"id": 101195, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 37}, "101:196": {"id": 101196, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:197": {"id": 101197, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:198": {"id": 101198, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:199": {"id": 101199, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:200": {"id": 101200, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:201": {"id": 101201, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 200}, "101:202": {"id": 101202, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:203": {"id": 101203, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:204": {"id": 101204, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:205": {"id": 101205, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:206": {"id": 101206, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:207": {"id": 101207, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:208": {"id": 101208, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:209": {"id": 101209, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:210": {"id": 101210, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:211": {"id": 101211, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:212": {"id": 101212, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:213": {"id": 101213, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:214": {"id": 101214, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:215": {"id": 101215, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:216": {"id": 101216, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:217": {"id": 101217, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:218": {"id": 101218, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:219": {"id": 101219, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:220": {"id": 101220, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:221": {"id": 101221, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:222": {"id": 101222, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:223": {"id": 101223, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:224": {"id": 101224, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:225": {"id": 101225, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:226": {"id": 101226, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:227": {"id": 101227, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:228": {"id": 101228, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:229": {"id": 101229, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:230": {"id": 101230, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:231": {"id": 101231, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 0}, "101:232": {"id": 101232, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 28}, "101:233": {"id": 101233, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 32}, "101:234": {"id": 101234, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 152}, "101:235": {"id": 101235, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 142}, "101:236": {"id": 101236, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 144}, "101:237": {"id": 101237, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 143}, "101:238": {"id": 101238, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 34}, "101:239": {"id": 101239, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 35}, "101:240": {"id": 101240, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 148}, "101:241": {"id": 101241, "name": "Runa Media Batalla 1h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 62}, "101:242": {"id": 101242, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 61}, "101:243": {"id": 101243, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 4}, "101:244": {"id": 101244, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 5}, "101:245": {"id": 101245, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 6}, "101:246": {"id": 101246, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 32}, "101:247": {"id": 101247, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 33}, "101:248": {"id": 101248, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 28}, "101:249": {"id": 101249, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 25}, "101:250": {"id": 101250, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 31}, "101:251": {"id": 101251, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 43}, "101:252": {"id": 101252, "name": "Aumento de EXP Especial 3h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 46}, "101:253": {"id": 101253, "name": "Aumento de EXP Especial 1h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 49}, "101:254": {"id": 101254, "name": "Runa de Resurreccion 2h", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 55}, "101:255": {"id": 101255, "name": "RES AMIGO", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_somo3", "cell": 52}, "102:74": {"id": 102074, "name": "1000  ShaiyaDragón APs aps", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 28}, "102:75": {"id": 102075, "name": "5000  ShaiyaDragón APs aps", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 0, "sheet": "icon_somo", "cell": 27}, "102:93": {"id": 102093, "name": "10000  ShaiyaDragón APs aps", "reqLevel": 0, "effect": 42, "slot": 0, "buy": 100, "sheet": "icon_somo", "cell": 163}, "120:1": {"id": 120001, "name": "Aguila", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 0}, "120:2": {"id": 120002, "name": "Zorro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 1}, "120:3": {"id": 120003, "name": "Buho", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 2}, "120:4": {"id": 120004, "name": "Lechuza", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 3}, "120:5": {"id": 120005, "name": "Raptor Pequeoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 4}, "120:6": {"id": 120006, "name": "Comadreja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 5}, "120:7": {"id": 120007, "name": "golem rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 6}, "120:8": {"id": 120008, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:9": {"id": 120009, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:10": {"id": 120010, "name": "Aguila", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 9}, "120:11": {"id": 120011, "name": "Zorro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 10}, "120:12": {"id": 120012, "name": "Buho", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 11}, "120:13": {"id": 120013, "name": "Lobo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 12}, "120:14": {"id": 120014, "name": "Raptor Pequeoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 13}, "120:15": {"id": 120015, "name": "Comadreja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 14}, "120:16": {"id": 120016, "name": "Aguila", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 15}, "120:17": {"id": 120017, "name": "Zorro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 16}, "120:18": {"id": 120018, "name": "Lechuza", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 17}, "120:19": {"id": 120019, "name": "Lobo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 18}, "120:20": {"id": 120020, "name": "Raptor Pequeoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 19}, "120:21": {"id": 120021, "name": "Comadreja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 20}, "120:22": {"id": 120022, "name": "MK-1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 21}, "120:23": {"id": 120023, "name": "MK2", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:24": {"id": 120024, "name": "MK3", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 23}, "120:25": {"id": 120025, "name": "MK4", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 24}, "120:26": {"id": 120026, "name": "MK5", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 25}, "120:27": {"id": 120027, "name": "MK6", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 26}, "120:28": {"id": 120028, "name": "MK7", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:29": {"id": 120029, "name": "Panda", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 28}, "120:30": {"id": 120030, "name": "Panda Bebe", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:31": {"id": 120031, "name": "MK8", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 30}, "120:32": {"id": 120032, "name": "MK-9", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 31}, "120:33": {"id": 120033, "name": "MK-10", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 32}, "120:34": {"id": 120034, "name": "Draculina", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 33}, "120:35": {"id": 120035, "name": "Corupta", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 34}, "120:36": {"id": 120036, "name": "golem verde", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 35}, "120:37": {"id": 120037, "name": "golem azul", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 36}, "120:38": {"id": 120038, "name": "golem dorado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 37}, "120:39": {"id": 120039, "name": "leon blanco", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 38}, "120:40": {"id": 120040, "name": "albitro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 39}, "120:41": {"id": 120041, "name": "escorpin rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 40}, "120:42": {"id": 120042, "name": "gallo rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 41}, "120:43": {"id": 120043, "name": "rana", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 42}, "120:44": {"id": 120044, "name": "Lady fantasma", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 43}, "120:45": {"id": 120045, "name": "conejita  bug", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 44}, "120:46": {"id": 120046, "name": "pez globo   bug", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 45}, "120:47": {"id": 120047, "name": "Cerdo pistolero bug", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 46}, "120:48": {"id": 120048, "name": "Cabra", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 47}, "120:49": {"id": 120049, "name": "perro cruz roja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 48}, "120:50": {"id": 120050, "name": "tigre blanco", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 49}, "120:51": {"id": 120051, "name": "caballo fantasma", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 50}, "120:52": {"id": 120052, "name": "troll", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 51}, "120:53": {"id": 120053, "name": "lady roja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 52}, "120:54": {"id": 120054, "name": "espadachin", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 53}, "120:55": {"id": 120055, "name": "gordo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 54}, "120:56": {"id": 120056, "name": "rata dorada", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 55}, "120:57": {"id": 120057, "name": "toro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 56}, "120:58": {"id": 120058, "name": "franki", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 57}, "120:59": {"id": 120059, "name": "Lobo Feros", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 58}, "120:60": {"id": 120060, "name": "Espantapojaros Halloween", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 59}, "120:61": {"id": 120061, "name": "Payaso de Halloween", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 60}, "120:62": {"id": 120062, "name": "Fantasma", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 61}, "120:63": {"id": 120063, "name": "zobi", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 62}, "120:64": {"id": 120064, "name": "Panda", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 63}, "120:65": {"id": 120065, "name": "Panda Bebe", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 64}, "120:66": {"id": 120066, "name": "Mk-8", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 65}, "120:67": {"id": 120067, "name": "obscurro bugg", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 66}, "120:68": {"id": 120068, "name": "jabali oro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 67}, "120:69": {"id": 120069, "name": "fox china", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 68}, "120:70": {"id": 120070, "name": "vampiresa", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 69}, "120:71": {"id": 120071, "name": "diosa furia", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 70}, "120:72": {"id": 120072, "name": "diosa luz", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 71}, "120:73": {"id": 120073, "name": "gini", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 72}, "120:74": {"id": 120074, "name": "gatituu", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 73}, "120:75": {"id": 120075, "name": "perrituu", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 74}, "120:76": {"id": 120076, "name": "alien", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 75}, "120:77": {"id": 120077, "name": "espiritu morado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 76}, "120:78": {"id": 120078, "name": "oso armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 77}, "120:79": {"id": 120079, "name": "osituu", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 78}, "120:80": {"id": 120080, "name": "diabla", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 79}, "120:81": {"id": 120081, "name": "tigre armado", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 80}, "120:82": {"id": 120082, "name": "Espiritu Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:83": {"id": 120083, "name": "Eespiritu Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:84": {"id": 120084, "name": "nene", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 83}, "120:85": {"id": 120085, "name": "luna", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 84}, "120:86": {"id": 120086, "name": "gato volador", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 85}, "120:87": {"id": 120087, "name": "angela", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 86}, "120:88": {"id": 120088, "name": "vanus", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 87}, "120:89": {"id": 120089, "name": "cripto", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 88}, "120:90": {"id": 120090, "name": "queen", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 89}, "120:91": {"id": 120091, "name": "Buho Negro", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 90}, "120:92": {"id": 120092, "name": "Aguila", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 91}, "120:93": {"id": 120093, "name": "Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:94": {"id": 120094, "name": "Funko", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 93}, "120:95": {"id": 120095, "name": "rana", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 94}, "120:96": {"id": 120096, "name": "Rabit Chino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 95}, "120:97": {"id": 120097, "name": "LEON", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 96}, "120:98": {"id": 120098, "name": "shandocan", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 97}, "120:99": {"id": 120099, "name": "ciber rino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 98}, "120:100": {"id": 120100, "name": "AVE", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 99}, "120:101": {"id": 120101, "name": "3 cabesas", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 100}, "120:102": {"id": 120102, "name": "Espiritu rojo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 101}, "120:103": {"id": 120103, "name": "conejo  bug", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:104": {"id": 120104, "name": "fruta", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 103}, "120:105": {"id": 120105, "name": "Aguila", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 104}, "120:106": {"id": 120106, "name": "Zorro 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 105}, "120:107": {"id": 120107, "name": "Lechuza 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 106}, "120:108": {"id": 120108, "name": "Lobo 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 107}, "120:109": {"id": 120109, "name": "Croa de Raptor 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 108}, "120:110": {"id": 120110, "name": "Comadreja 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 109}, "120:111": {"id": 120111, "name": "zombi", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 110}, "120:112": {"id": 120112, "name": "Litle World", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 111}, "120:113": {"id": 120113, "name": "boss error", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 112}, "120:114": {"id": 120114, "name": "Oveja Peluche", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 113}, "120:115": {"id": 120115, "name": "manga", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 114}, "120:116": {"id": 120116, "name": "Error 49", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 115}, "120:117": {"id": 120117, "name": "Oveja Blanca 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 116}, "120:118": {"id": 120118, "name": "Oveja Negra  30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 117}, "120:119": {"id": 120119, "name": "Oveja Moteada 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 118}, "120:120": {"id": 120120, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:121": {"id": 120121, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:122": {"id": 120122, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:123": {"id": 120123, "name": "Oveja Blanca 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 122}, "120:124": {"id": 120124, "name": "Oveja Negra 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 123}, "120:125": {"id": 120125, "name": "Oveja Moteada 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 124}, "120:126": {"id": 120126, "name": "Oveja Blanca 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 125}, "120:127": {"id": 120127, "name": "Oveja Negra 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 126}, "120:128": {"id": 120128, "name": "Oveja Moteada 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 127}, "120:129": {"id": 120129, "name": "Oveja Blanca Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 128}, "120:130": {"id": 120130, "name": "Oveja Negra Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 129}, "120:131": {"id": 120131, "name": "Oveja Moteada Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 130}, "120:132": {"id": 120132, "name": "Miniconejito 7 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:133": {"id": 120133, "name": "Gallina Molesta 7 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 21}, "120:134": {"id": 120134, "name": "Miniconejito perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:135": {"id": 120135, "name": "Miniconejito 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:136": {"id": 120136, "name": "Miniconejito 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 22}, "120:137": {"id": 120137, "name": "Gallina Molesta perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 21}, "120:138": {"id": 120138, "name": "Gallina Molesta 1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 21}, "120:139": {"id": 120139, "name": "Gallina Molesta 30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 21}, "120:140": {"id": 120140, "name": "[SP] Merengue Perm", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 8}, "120:141": {"id": 120141, "name": "[SP] Bombon Perm", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 25}, "120:142": {"id": 120142, "name": "[SP] Chocolate Perm", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 10}, "120:143": {"id": 120143, "name": "[SP] Merengue 1 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 11}, "120:144": {"id": 120144, "name": "[SP] Bombon 1 d", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 25}, "120:145": {"id": 120145, "name": "[SP] Chocolate 1 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 13}, "120:146": {"id": 120146, "name": "[SP] Merengue 30 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 14}, "120:147": {"id": 120147, "name": "[SP] Bombon 30 d", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 25}, "120:148": {"id": 120148, "name": "[SP] Chocolate 30 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 16}, "120:149": {"id": 120149, "name": "Drogon 1 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:150": {"id": 120150, "name": "Drogon 30 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:151": {"id": 120151, "name": "Drogon", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:152": {"id": 120152, "name": "Viento Gris 1 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 26}, "120:153": {"id": 120153, "name": "Viento Gris 30 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 26}, "120:154": {"id": 120154, "name": "Viento Gris", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 26}, "120:155": {"id": 120155, "name": "Tiburon", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 23}, "120:156": {"id": 120156, "name": "Lobo Fantasmal 1 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 28}, "120:157": {"id": 120157, "name": "Lobo Fantasmal 30 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 28}, "120:158": {"id": 120158, "name": "Perro Loco 1 d", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:159": {"id": 120159, "name": "Perro Loco 30 d", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:160": {"id": 120160, "name": "Lobo Fantasmal 1h", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 28}, "120:161": {"id": 120161, "name": "Perro Loco 1h", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:162": {"id": 120162, "name": "Perro Loco", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:163": {"id": 120163, "name": "Perro Loco 3 semanas", "reqLevel": 1, "effect": 213, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 29}, "120:164": {"id": 120164, "name": "Perro Loco Rockero", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 30}, "120:165": {"id": 120165, "name": "Perro Loco Fashionista", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 31}, "120:166": {"id": 120166, "name": "Perro Loco Rockero  1 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 30}, "120:167": {"id": 120167, "name": "Perro Loco Rockero   30 d", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 30}, "120:168": {"id": 120168, "name": "Perro Loco Rockero   3 s", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 30}, "120:169": {"id": 120169, "name": "Perro Loco Fashionista  1 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 31}, "120:170": {"id": 120170, "name": "Perro Loco Fashionista 30 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 31}, "120:171": {"id": 120171, "name": "Perro Loco Fashionista 3 d", "reqLevel": 1, "effect": 214, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 31}, "120:172": {"id": 120172, "name": "Lobo Fantasmal", "reqLevel": 1, "effect": 212, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 28}, "120:173": {"id": 120173, "name": "Soo el Bravo  1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 17}, "120:174": {"id": 120174, "name": "Soo el Bravo  30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 17}, "120:175": {"id": 120175, "name": "Soo el Bravo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 17}, "120:176": {"id": 120176, "name": "Soo el Docil  1 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 18}, "120:177": {"id": 120177, "name": "Soo el Docil  30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 18}, "120:178": {"id": 120178, "name": "Calabasin", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 46}, "120:179": {"id": 120179, "name": "Pajaraco", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 47}, "120:180": {"id": 120180, "name": "bebe rex", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 48}, "120:181": {"id": 120181, "name": "Champion", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 49}, "120:182": {"id": 120182, "name": "Ardilita", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 50}, "120:183": {"id": 120183, "name": "Fantasmita", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 51}, "120:184": {"id": 120184, "name": "cerdo dark", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 52}, "120:185": {"id": 120185, "name": "cerdo chino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 53}, "120:186": {"id": 120186, "name": "Shaiya Dragón test", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:187": {"id": 120187, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:188": {"id": 120188, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:189": {"id": 120189, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:190": {"id": 120190, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:191": {"id": 120191, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:192": {"id": 120192, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:193": {"id": 120193, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:194": {"id": 120194, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:195": {"id": 120195, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:196": {"id": 120196, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:197": {"id": 120197, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:198": {"id": 120198, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:199": {"id": 120199, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:200": {"id": 120200, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:201": {"id": 120201, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:202": {"id": 120202, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:203": {"id": 120203, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:204": {"id": 120204, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:205": {"id": 120205, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:206": {"id": 120206, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:207": {"id": 120207, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:208": {"id": 120208, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:209": {"id": 120209, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:210": {"id": 120210, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:211": {"id": 120211, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:212": {"id": 120212, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:213": {"id": 120213, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:214": {"id": 120214, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:215": {"id": 120215, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:216": {"id": 120216, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:217": {"id": 120217, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:218": {"id": 120218, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:219": {"id": 120219, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:220": {"id": 120220, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:221": {"id": 120221, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:222": {"id": 120222, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:223": {"id": 120223, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:224": {"id": 120224, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:225": {"id": 120225, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:226": {"id": 120226, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:227": {"id": 120227, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:228": {"id": 120228, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:229": {"id": 120229, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:230": {"id": 120230, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:231": {"id": 120231, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:232": {"id": 120232, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:233": {"id": 120233, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:234": {"id": 120234, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:235": {"id": 120235, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:236": {"id": 120236, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:237": {"id": 120237, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:238": {"id": 120238, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:239": {"id": 120239, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:240": {"id": 120240, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:241": {"id": 120241, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:242": {"id": 120242, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:243": {"id": 120243, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:244": {"id": 120244, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:245": {"id": 120245, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:246": {"id": 120246, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:247": {"id": 120247, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:248": {"id": 120248, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:249": {"id": 120249, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:250": {"id": 120250, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:251": {"id": 120251, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:252": {"id": 120252, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:253": {"id": 120253, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:254": {"id": 120254, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "120:255": {"id": 120255, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_pet", "cell": 27}, "121:1": {"id": 121001, "name": "Alas de Ángeles", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:2": {"id": 121002, "name": "Alas de Ilusion", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:3": {"id": 121003, "name": "Alas de Engaoo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:4": {"id": 121004, "name": "Alas de Demonios", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:5": {"id": 121005, "name": "Alas de Supervivente", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:6": {"id": 121006, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:7": {"id": 121007, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:8": {"id": 121008, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:9": {"id": 121009, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:10": {"id": 121010, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:11": {"id": 121011, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:12": {"id": 121012, "name": "wing bag", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:13": {"id": 121013, "name": "ALAS DRAGON1", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:14": {"id": 121014, "name": "ALAS DRAGON2", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:15": {"id": 121015, "name": "ALAS DRAGON3", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:16": {"id": 121016, "name": "ALAS DRAGON4", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:17": {"id": 121017, "name": "ALAS DRAGON5", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:18": {"id": 121018, "name": "ALAS DRAGON6", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:19": {"id": 121019, "name": "ALAS DRAGON7", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:20": {"id": 121020, "name": "ALAS DRAGON8", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:21": {"id": 121021, "name": "ALAS DRAGON9", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:22": {"id": 121022, "name": "ALAS DRAGON10", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:23": {"id": 121023, "name": "ALAS DRAGON11", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:24": {"id": 121024, "name": "ALAS DRAGON12", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:25": {"id": 121025, "name": "TEST OVI", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:26": {"id": 121026, "name": "ALAS ROJAS DEMONIACAS", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:27": {"id": 121027, "name": "ALAS LILA  FANTASIA", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:28": {"id": 121028, "name": "ALAS DRAGON16", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:29": {"id": 121029, "name": "ALAS DE REALEZA", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:30": {"id": 121030, "name": "ALAS DRAGON18", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:31": {"id": 121031, "name": "TEST OVI", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:32": {"id": 121032, "name": "ALAS AZUL MALIGNAS", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:33": {"id": 121033, "name": "ALAS ALAS HERRA", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:34": {"id": 121034, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:35": {"id": 121035, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:36": {"id": 121036, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:37": {"id": 121037, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:38": {"id": 121038, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:39": {"id": 121039, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:40": {"id": 121040, "name": "ALAS VERDE FANTASIA", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:41": {"id": 121041, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:42": {"id": 121042, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:43": {"id": 121043, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:44": {"id": 121044, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:45": {"id": 121045, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:46": {"id": 121046, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:47": {"id": 121047, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:48": {"id": 121048, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:49": {"id": 121049, "name": "???", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_Wing", "cell": 24}, "121:50": {"id": 121050, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:51": {"id": 121051, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:52": {"id": 121052, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:53": {"id": 121053, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:54": {"id": 121054, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:55": {"id": 121055, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:56": {"id": 121056, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:57": {"id": 121057, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:58": {"id": 121058, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:59": {"id": 121059, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:60": {"id": 121060, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:61": {"id": 121061, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:62": {"id": 121062, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:63": {"id": 121063, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:64": {"id": 121064, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:65": {"id": 121065, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:66": {"id": 121066, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:67": {"id": 121067, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:68": {"id": 121068, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:69": {"id": 121069, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:70": {"id": 121070, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:71": {"id": 121071, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:72": {"id": 121072, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:73": {"id": 121073, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:74": {"id": 121074, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:75": {"id": 121075, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:76": {"id": 121076, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:77": {"id": 121077, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:78": {"id": 121078, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:79": {"id": 121079, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:80": {"id": 121080, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:81": {"id": 121081, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:82": {"id": 121082, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:83": {"id": 121083, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:84": {"id": 121084, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:85": {"id": 121085, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:86": {"id": 121086, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:87": {"id": 121087, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:88": {"id": 121088, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:89": {"id": 121089, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:90": {"id": 121090, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:91": {"id": 121091, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:92": {"id": 121092, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:93": {"id": 121093, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:94": {"id": 121094, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:95": {"id": 121095, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:96": {"id": 121096, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:97": {"id": 121097, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:98": {"id": 121098, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:99": {"id": 121099, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:100": {"id": 121100, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:101": {"id": 121101, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:102": {"id": 121102, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:103": {"id": 121103, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:104": {"id": 121104, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:105": {"id": 121105, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:106": {"id": 121106, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:107": {"id": 121107, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:108": {"id": 121108, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:109": {"id": 121109, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:110": {"id": 121110, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:111": {"id": 121111, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:112": {"id": 121112, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:113": {"id": 121113, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:114": {"id": 121114, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:115": {"id": 121115, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:116": {"id": 121116, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:117": {"id": 121117, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:118": {"id": 121118, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:119": {"id": 121119, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:120": {"id": 121120, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:121": {"id": 121121, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:122": {"id": 121122, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:123": {"id": 121123, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:124": {"id": 121124, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:125": {"id": 121125, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:126": {"id": 121126, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:127": {"id": 121127, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:128": {"id": 121128, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:129": {"id": 121129, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:130": {"id": 121130, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:131": {"id": 121131, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:132": {"id": 121132, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:133": {"id": 121133, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:134": {"id": 121134, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:135": {"id": 121135, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:136": {"id": 121136, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:137": {"id": 121137, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:138": {"id": 121138, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:139": {"id": 121139, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:140": {"id": 121140, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:141": {"id": 121141, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:142": {"id": 121142, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:143": {"id": 121143, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:144": {"id": 121144, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:145": {"id": 121145, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:146": {"id": 121146, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:147": {"id": 121147, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:148": {"id": 121148, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:149": {"id": 121149, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:150": {"id": 121150, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:151": {"id": 121151, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:152": {"id": 121152, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:153": {"id": 121153, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:154": {"id": 121154, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:155": {"id": 121155, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:156": {"id": 121156, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:157": {"id": 121157, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:158": {"id": 121158, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:159": {"id": 121159, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:160": {"id": 121160, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:161": {"id": 121161, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:162": {"id": 121162, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:163": {"id": 121163, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:164": {"id": 121164, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:165": {"id": 121165, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:166": {"id": 121166, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:167": {"id": 121167, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:168": {"id": 121168, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:169": {"id": 121169, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:170": {"id": 121170, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:171": {"id": 121171, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:172": {"id": 121172, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:173": {"id": 121173, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:174": {"id": 121174, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:175": {"id": 121175, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:176": {"id": 121176, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:177": {"id": 121177, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:178": {"id": 121178, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:179": {"id": 121179, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:180": {"id": 121180, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:181": {"id": 121181, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:182": {"id": 121182, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:183": {"id": 121183, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:184": {"id": 121184, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:185": {"id": 121185, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:186": {"id": 121186, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:187": {"id": 121187, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:188": {"id": 121188, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:189": {"id": 121189, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:190": {"id": 121190, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:191": {"id": 121191, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:192": {"id": 121192, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:193": {"id": 121193, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:194": {"id": 121194, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:195": {"id": 121195, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:196": {"id": 121196, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:197": {"id": 121197, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:198": {"id": 121198, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:199": {"id": 121199, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:200": {"id": 121200, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:201": {"id": 121201, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:202": {"id": 121202, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:203": {"id": 121203, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:204": {"id": 121204, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:205": {"id": 121205, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:206": {"id": 121206, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:207": {"id": 121207, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:208": {"id": 121208, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:209": {"id": 121209, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:210": {"id": 121210, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:211": {"id": 121211, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:212": {"id": 121212, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:213": {"id": 121213, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:214": {"id": 121214, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:215": {"id": 121215, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:216": {"id": 121216, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:217": {"id": 121217, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:218": {"id": 121218, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:219": {"id": 121219, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:220": {"id": 121220, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:221": {"id": 121221, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:222": {"id": 121222, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:223": {"id": 121223, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:224": {"id": 121224, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:225": {"id": 121225, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:226": {"id": 121226, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:227": {"id": 121227, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:228": {"id": 121228, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "121:229": {"id": 121229, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 13}, "121:230": {"id": 121230, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 14}, "121:231": {"id": 121231, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 16}, "121:232": {"id": 121232, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 17}, "121:233": {"id": 121233, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 18}, "121:234": {"id": 121234, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 19}, "121:235": {"id": 121235, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 20}, "121:236": {"id": 121236, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 21}, "121:237": {"id": 121237, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 22}, "121:238": {"id": 121238, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 24}, "121:239": {"id": 121239, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 25}, "121:240": {"id": 121240, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 26}, "121:241": {"id": 121241, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 27}, "121:242": {"id": 121242, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 29}, "121:243": {"id": 121243, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 30}, "121:244": {"id": 121244, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 0}, "121:245": {"id": 121245, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 1}, "121:246": {"id": 121246, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 2}, "121:247": {"id": 121247, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 3}, "121:248": {"id": 121248, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 4}, "121:249": {"id": 121249, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 5}, "121:250": {"id": 121250, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 6}, "121:251": {"id": 121251, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 7}, "121:252": {"id": 121252, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 8}, "121:253": {"id": 121253, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 9}, "121:254": {"id": 121254, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 10}, "121:255": {"id": 121255, "name": "ALAS DRAGON13", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 3154, "sheet": "icon_Wing", "cell": 11}, "150:1": {"id": 150001, "name": "Traje de Conejo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 0}, "150:2": {"id": 150002, "name": "Traje de Abeja", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 1}, "150:3": {"id": 150003, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 2}, "150:4": {"id": 150004, "name": "Uniforme Escolar", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 3}, "150:5": {"id": 150005, "name": "Traje de Pinguino", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:6": {"id": 150006, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 5}, "150:7": {"id": 150007, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 6}, "150:8": {"id": 150008, "name": "Traje de Conejo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 7}, "150:9": {"id": 150009, "name": "Traje de Abeja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:10": {"id": 150010, "name": "Uniforme Escolar", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 9}, "150:11": {"id": 150011, "name": "Disfraz de Pinguino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:12": {"id": 150012, "name": "Disfraz de Gangster", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:13": {"id": 150013, "name": "Disfraz de Conejo", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 12}, "150:14": {"id": 150014, "name": "Disfraz de Abeja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 13}, "150:15": {"id": 150015, "name": "Disfraz de Abeja", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:16": {"id": 150016, "name": "Disfraz de Pinguino", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 15}, "150:17": {"id": 150017, "name": "Disfraz de Gangster", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:18": {"id": 150018, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:19": {"id": 150019, "name": "Disfraz de Oso  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:20": {"id": 150020, "name": "Traje de Rugby  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:21": {"id": 150021, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:22": {"id": 150022, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:23": {"id": 150023, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:24": {"id": 150024, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:25": {"id": 150025, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:26": {"id": 150026, "name": "Disfraz de Oso  Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:27": {"id": 150027, "name": "Traje de Rugby  Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:28": {"id": 150028, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 27}, "150:29": {"id": 150029, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 28}, "150:30": {"id": 150030, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:31": {"id": 150031, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:32": {"id": 150032, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:33": {"id": 150033, "name": "Disfraz de Oso  30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:34": {"id": 150034, "name": "Traje de Rugby  30 d", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:35": {"id": 150035, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:36": {"id": 150036, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:37": {"id": 150037, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:38": {"id": 150038, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:39": {"id": 150039, "name": "Shaiya Dragón", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:40": {"id": 150040, "name": "Disfraz de Oso  Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:41": {"id": 150041, "name": "Traje de Rugby  Perm", "reqLevel": 1, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:42": {"id": 150042, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:43": {"id": 150043, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 0}, "150:44": {"id": 150044, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 1}, "150:45": {"id": 150045, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 2}, "150:46": {"id": 150046, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 3}, "150:47": {"id": 150047, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:48": {"id": 150048, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 5}, "150:49": {"id": 150049, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 6}, "150:50": {"id": 150050, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 7}, "150:51": {"id": 150051, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:52": {"id": 150052, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 9}, "150:53": {"id": 150053, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:54": {"id": 150054, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:55": {"id": 150055, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 12}, "150:56": {"id": 150056, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 13}, "150:57": {"id": 150057, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:58": {"id": 150058, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 15}, "150:59": {"id": 150059, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:60": {"id": 150060, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:61": {"id": 150061, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:62": {"id": 150062, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:63": {"id": 150063, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:64": {"id": 150064, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:65": {"id": 150065, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:66": {"id": 150066, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:67": {"id": 150067, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:68": {"id": 150068, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:69": {"id": 150069, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:70": {"id": 150070, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 27}, "150:71": {"id": 150071, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 28}, "150:72": {"id": 150072, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:73": {"id": 150073, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:74": {"id": 150074, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:75": {"id": 150075, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:76": {"id": 150076, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:77": {"id": 150077, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:78": {"id": 150078, "name": "Magician Costume  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:79": {"id": 150079, "name": "Magician Costume  Perm", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:80": {"id": 150080, "name": "Magician Costume  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:81": {"id": 150081, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:82": {"id": 150082, "name": "Traje Navideoo  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:83": {"id": 150083, "name": "Traje Navideoo  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:84": {"id": 150084, "name": "Disfraz de Oso  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:85": {"id": 150085, "name": "Traje de Rugby  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 0}, "150:86": {"id": 150086, "name": "Traje de Abeja  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 1}, "150:87": {"id": 150087, "name": "Traje Escolar 1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 2}, "150:88": {"id": 150088, "name": "Traje de Pingoino  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 3}, "150:89": {"id": 150089, "name": "Traje de Gangster  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:90": {"id": 150090, "name": "Emperador Dragón  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:91": {"id": 150091, "name": "Emperador Dragón  Perm", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:92": {"id": 150092, "name": "Emperador Dragón  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:93": {"id": 150093, "name": "Traje Dragón Oscuro  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:94": {"id": 150094, "name": "Traje Dragón Oscuro Pe", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:95": {"id": 150095, "name": "Traje Dragón Oscuro  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:96": {"id": 150096, "name": "CHINA SET", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:97": {"id": 150097, "name": "CHINA SET", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 12}, "150:98": {"id": 150098, "name": "CHINA SET", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 13}, "150:99": {"id": 150099, "name": "Traje de Detective  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:100": {"id": 150100, "name": "Traje de Detective  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:101": {"id": 150101, "name": "Traje de Detective  Perm", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:102": {"id": 150102, "name": "Traje de Boda  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:103": {"id": 150103, "name": "Traje de Boda  30 ds", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:104": {"id": 150104, "name": "Traje de Boda", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:105": {"id": 150105, "name": "Camiseta Arsenal  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:106": {"id": 150106, "name": "Camiseta Arsenal  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:107": {"id": 150107, "name": "Camiseta Arsenal", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:108": {"id": 150108, "name": "Camiseta Atlotico  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:109": {"id": 150109, "name": "Camiseta Atlotico  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:110": {"id": 150110, "name": "Camiseta Atlotico", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:111": {"id": 150111, "name": "Camiseta Juventus  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:112": {"id": 150112, "name": "Camiseta Juventus  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:113": {"id": 150113, "name": "Camiseta Juventus", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:114": {"id": 150114, "name": "Camiseta Sporting  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:115": {"id": 150115, "name": "Camiseta Sporting  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:116": {"id": 150116, "name": "Camiseta Sporting", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:117": {"id": 150117, "name": "Camiseta Brasil  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:118": {"id": 150118, "name": "Camiseta Brasil  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:119": {"id": 150119, "name": "Camiseta Brasil", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:120": {"id": 150120, "name": "Camis. Manchester  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:121": {"id": 150121, "name": "Camis. Manchester  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:122": {"id": 150122, "name": "Camiseta Manchester", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:123": {"id": 150123, "name": "Camiseta Espaoa  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:124": {"id": 150124, "name": "Camiseta Espaoa  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:125": {"id": 150125, "name": "Camiseta Espaoa", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:126": {"id": 150126, "name": "Camiseta Argentina  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:127": {"id": 150127, "name": "Camis. Argentina  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:128": {"id": 150128, "name": "Camiseta Argentina", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:129": {"id": 150129, "name": "Camis. Trabzonspor  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:130": {"id": 150130, "name": "Cami. Trabzonspor  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:131": {"id": 150131, "name": "Camiseta Trabzonspor", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:132": {"id": 150132, "name": "Camiseta Francia  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:133": {"id": 150133, "name": "Camiseta Francia  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:134": {"id": 150134, "name": "Camiseta Francia", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:135": {"id": 150135, "name": "Camis. Real Madrid  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:136": {"id": 150136, "name": "Cami. Real Madrid  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:137": {"id": 150137, "name": "Camiseta Real Madrid", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:138": {"id": 150138, "name": "Camiseta Liverpool  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:139": {"id": 150139, "name": "Camis. Liverpool  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:140": {"id": 150140, "name": "Camiseta Liverpool", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:141": {"id": 150141, "name": "Camiseta Italia  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:142": {"id": 150142, "name": "Camiseta Italia  30 ds", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:143": {"id": 150143, "name": "Camiseta Italia", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:144": {"id": 150144, "name": "Camiseta Tottenham  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:145": {"id": 150145, "name": "Camis. Tottenham  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:146": {"id": 150146, "name": "Camiseta Tottenham", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:147": {"id": 150147, "name": "Camiseta Wolfsburg  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:148": {"id": 150148, "name": "Camis. Wolfsburg  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:149": {"id": 150149, "name": "Camiseta Wolfsburg", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:150": {"id": 150150, "name": "Leopard Bikini   1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:151": {"id": 150151, "name": "Leopard Bikini  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:152": {"id": 150152, "name": "Leopard Bikini", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:153": {"id": 150153, "name": "Tropical Bikini  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:154": {"id": 150154, "name": "Tropical Bikini  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:155": {"id": 150155, "name": "Tropical Bikini", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:156": {"id": 150156, "name": "Diving Suit  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:157": {"id": 150157, "name": "Diving Suit  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:158": {"id": 150158, "name": "Diving Suit", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:159": {"id": 150159, "name": "Firebird  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:160": {"id": 150160, "name": "Firebird  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:161": {"id": 150161, "name": "Firebird", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:162": {"id": 150162, "name": "Disfraz de Vampiro  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:163": {"id": 150163, "name": "Disfraz de Vampiro  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:164": {"id": 150164, "name": "Disfraz de Vampiro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:165": {"id": 150165, "name": "Disfraz de Pirata  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:166": {"id": 150166, "name": "Disfraz de Pirata  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:167": {"id": 150167, "name": "Disfraz de Pirata  perm", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:168": {"id": 150168, "name": "Traje Noble  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:169": {"id": 150169, "name": "Traje Noble  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:170": {"id": 150170, "name": "Traje Noble", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:171": {"id": 150171, "name": "Disfraz de Vampiro", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:172": {"id": 150172, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 3}, "150:173": {"id": 150173, "name": "Navidad Tropical  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:174": {"id": 150174, "name": "Navidad Tropical  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:175": {"id": 150175, "name": "Navidad Tropical", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:176": {"id": 150176, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 7}, "150:177": {"id": 150177, "name": "Aria  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:178": {"id": 150178, "name": "Aria  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:179": {"id": 150179, "name": "Aria", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:180": {"id": 150180, "name": "Edon  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:181": {"id": 150181, "name": "Edon  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:182": {"id": 150182, "name": "Edon", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:183": {"id": 150183, "name": "Crisantemo  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:184": {"id": 150184, "name": "Crisantemo  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:185": {"id": 150185, "name": "Crisantemo", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:186": {"id": 150186, "name": "Traje Masacre  1 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:187": {"id": 150187, "name": "Traje Masacre  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:188": {"id": 150188, "name": "Traje Masacre", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:189": {"id": 150189, "name": "Traje Masacre  30 d", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:190": {"id": 150190, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:191": {"id": 150191, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:192": {"id": 150192, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:193": {"id": 150193, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:194": {"id": 150194, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:195": {"id": 150195, "name": "ADM", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:196": {"id": 150196, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 27}, "150:197": {"id": 150197, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 28}, "150:198": {"id": 150198, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:199": {"id": 150199, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:200": {"id": 150200, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:201": {"id": 150201, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:202": {"id": 150202, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:203": {"id": 150203, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:204": {"id": 150204, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:205": {"id": 150205, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:206": {"id": 150206, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:207": {"id": 150207, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:208": {"id": 150208, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:209": {"id": 150209, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:210": {"id": 150210, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:211": {"id": 150211, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 0}, "150:212": {"id": 150212, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 1}, "150:213": {"id": 150213, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 2}, "150:214": {"id": 150214, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 3}, "150:215": {"id": 150215, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 4}, "150:216": {"id": 150216, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 5}, "150:217": {"id": 150217, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 6}, "150:218": {"id": 150218, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 7}, "150:219": {"id": 150219, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 8}, "150:220": {"id": 150220, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 9}, "150:221": {"id": 150221, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 10}, "150:222": {"id": 150222, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 11}, "150:223": {"id": 150223, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 12}, "150:224": {"id": 150224, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 13}, "150:225": {"id": 150225, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 14}, "150:226": {"id": 150226, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 15}, "150:227": {"id": 150227, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 16}, "150:228": {"id": 150228, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 17}, "150:229": {"id": 150229, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 18}, "150:230": {"id": 150230, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 19}, "150:231": {"id": 150231, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 20}, "150:232": {"id": 150232, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 21}, "150:233": {"id": 150233, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 22}, "150:234": {"id": 150234, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 23}, "150:235": {"id": 150235, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 24}, "150:236": {"id": 150236, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 25}, "150:237": {"id": 150237, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 26}, "150:238": {"id": 150238, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 27}, "150:239": {"id": 150239, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 28}, "150:240": {"id": 150240, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 29}, "150:241": {"id": 150241, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 30}, "150:242": {"id": 150242, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 31}, "150:243": {"id": 150243, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 32}, "150:244": {"id": 150244, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 33}, "150:245": {"id": 150245, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 34}, "150:246": {"id": 150246, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 35}, "150:247": {"id": 150247, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 36}, "150:248": {"id": 150248, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 37}, "150:249": {"id": 150249, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 38}, "150:250": {"id": 150250, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 39}, "150:251": {"id": 150251, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 40}, "150:252": {"id": 150252, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 41}, "150:253": {"id": 150253, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 0}, "150:254": {"id": 150254, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 1}, "150:255": {"id": 150255, "name": "Shaiya Dragón", "reqLevel": 0, "effect": 0, "slot": 0, "buy": 0, "sheet": "icon_DualLayer", "cell": 2}};

const SHEET_SAFE_CELL_LIMIT: Record<string, number> = {
  '01': 19, '02': 20, '03': 19, '04': 19, '05': 36, '06': 39, '07': 41, '08': 35,
  '09': 28, '10': 30, '11': 22, '12': 45, '13': 36, '14': 22, '15': 24, '16': 63,
  '17': 46, '18': 45, '19': 18, '20': 45, '21': 45, '22': 62, '23': 42, '24': 12,
  '29': 4, '31': 63, '32': 46, '33': 45, '34': 18, '35': 45, '36': 45, '37': 24,
  '38': 14, '39': 13, '40': 58, '96': 12, '97': 24,
  icon_DualLayer: 42, icon_Wing: 31, icon_pet: 131, icon_quest: 72,
  icon_rapis: 120, icon_somo: 255, icon_somo1: 226, icon_somo2: 256, icon_somo3: 203,
};

export function resolveShaiyaItemMeta(type: number, typeId: number): ShaiyaItemPairMeta {
  const hit = SHAIYA_ITEM_META_BY_PAIR[`${type}:${typeId}`];
  if (hit) return hit;
  const sheet =
    type === 30 || type === 95 ? 'icon_rapis' :
    type === 120 ? 'icon_pet' :
    type === 121 ? 'icon_Wing' :
    type === 150 ? 'icon_DualLayer' :
    type === 100 ? 'icon_somo2' :
    type === 101 ? 'icon_somo3' :
    type >= 1 && type <= 40 ? String(type).padStart(2, '0') :
    'icon_somo';
  const safeLimit = SHEET_SAFE_CELL_LIMIT[sheet] ?? (sheet.startsWith('icon_') ? 120 : 12);
  const cell =
    type === 95
      ? 72
      : type === 42
        ? 96 + (Math.max(0, typeId) % 6)
        : type === 30
          ? 112 + (Math.max(0, typeId - 1) % 7)
          : Math.max(0, typeId - 1) % safeLimit;
  return {
    id: type * 1000 + typeId,
    name: `Objeto ${type}:${typeId}`,
    reqLevel: 1,
    effect: 0,
    slot: 0,
    buy: 0,
    sheet,
    cell,
  };
}
