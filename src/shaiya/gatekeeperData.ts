// AUTO-GENERATED from NpcQuest.json, travel_maps.json, Dungeon_MiniMap.cfg (v224-v229 parity)
import type { ShaiyaMapConfig } from './worldCatalogData';

export interface GateKeeperDestination {
  origIdx: number;
  mapId: number;
  x: number;
  y: number;
  z: number;
  name: string;
  cost: number;
}

export interface GateKeeperRecord {
  npcTypeId: number;
  name: string;
  faction: string | number;
  welcome: string;
  destinations: GateKeeperDestination[];
}

export const GATEKEEPER_LIST: GateKeeperRecord[] = [{"npcTypeId": 1, "name": "Geneaa Irwen", "faction": "Light", "welcome": "May the goddess bless you in your travels.", "destinations": [{"origIdx": 0, "mapId": 19, "x": 586.25, "y": 11.4, "z": 1902.14, "name": "Arktuis Vill", "cost": 8600}, {"origIdx": 1, "mapId": 28, "x": 1042.34, "y": 39.26, "z": 1078.37, "name": "Huigronn Stronghold", "cost": 32700}, {"origIdx": 2, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 20900}]}, {"npcTypeId": 2, "name": "Londa Marshal", "faction": "Light", "welcome": "Hello, I'm Londa. Where do you want to go?", "destinations": [{"origIdx": 0, "mapId": 19, "x": 586.25, "y": 11.4, "z": 1902.14, "name": "Arktuis Vill", "cost": 9800}, {"origIdx": 1, "mapId": 35, "x": 597.13, "y": 27.0, "z": 235.51, "name": "Apulune", "cost": 12800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 3, "name": "Maclan Donovan", "faction": "Light", "welcome": "So where are you heading adventurer?", "destinations": [{"origIdx": 0, "mapId": 1, "x": 924.16, "y": 12.79, "z": 776.71, "name": "Keolloseu", "cost": 9800}, {"origIdx": 1, "mapId": 19, "x": 1429.84, "y": 29.99, "z": 140.14, "name": "Silvaren", "cost": 8600}, {"origIdx": 2, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 18400}]}, {"npcTypeId": 4, "name": "Verus Pluigel", "faction": "Fury", "welcome": "May the goddess guide your path brave warrior.", "destinations": [{"origIdx": 0, "mapId": 2, "x": 957.2, "y": 55.4, "z": 1126.98, "name": "Gliter", "cost": 9800}, {"origIdx": 1, "mapId": 20, "x": 1380.58, "y": 4.0, "z": 1501.37, "name": "Aruma Vill", "cost": 8600}, {"origIdx": 2, "mapId": 36, "x": 533.38, "y": 42.0, "z": 311.97, "name": "Iris", "cost": 18400}]}, {"npcTypeId": 5, "name": "Lintu", "faction": "Fury", "welcome": "If you wanna move, just hop into this portal next to me.", "destinations": [{"origIdx": 0, "mapId": 20, "x": 574.76, "y": 9.96, "z": 1077.86, "name": "Starfumos", "cost": 8600}, {"origIdx": 1, "mapId": 29, "x": 1001.35, "y": 54.95, "z": 1236.28, "name": "Arena Strong Hold", "cost": 32700}, {"origIdx": 2, "mapId": 36, "x": 533.38, "y": 42.0, "z": 298.34, "name": "Iris", "cost": 20900}]}, {"npcTypeId": 6, "name": "Ledire Bis", "faction": "Fury", "welcome": "I'm Ledire. If you want to move, just tell me.", "destinations": [{"origIdx": 0, "mapId": 20, "x": 574.76, "y": 9.96, "z": 1077.86, "name": "Starfumos", "cost": 9800}, {"origIdx": 1, "mapId": 36, "x": 532.1, "y": 42.0, "z": 298.34, "name": "Iris", "cost": 12800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 7, "name": "Tanatie Melos", "faction": "Light", "welcome": "Cough up the coin and I'll let you use the portal traveler.", "destinations": [{"origIdx": 0, "mapId": 19, "x": 1429.84, "y": 29.99, "z": 140.14, "name": "Silvaren", "cost": 32700}, {"origIdx": 1, "mapId": 28, "x": 1585.42, "y": 17.6, "z": 1752.54, "name": "Presya Manor", "cost": 26400}, {"origIdx": 2, "mapId": 35, "x": 585.87, "y": 27.0, "z": 224.49, "name": "Apulune", "cost": 34900}]}, {"npcTypeId": 8, "name": "Clare Hill", "faction": "Light", "welcome": "Where are heading? I can send you wherever you want if you pay for my services.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 1042.34, "y": 39.26, "z": 1078.37, "name": "Huigronn Stronghold", "cost": 26400}, {"origIdx": 1, "mapId": 0, "x": 155.28, "y": 25.58, "z": 1827.0, "name": "Karis", "cost": 22400}, {"origIdx": 2, "mapId": 35, "x": 585.87, "y": 27.0, "z": 224.49, "name": "Apulune", "cost": 38900}]}, {"npcTypeId": 9, "name": "Kamelia Cruz", "faction": "Fury", "welcome": "Where are you going?  I can send you as far as I can.", "destinations": [{"origIdx": 0, "mapId": 20, "x": 1380.58, "y": 4.0, "z": 1501.37, "name": "Aruma Vill", "cost": 32700}, {"origIdx": 1, "mapId": 29, "x": 1592.09, "y": 22.48, "z": 964.74, "name": "Prymates Vilage", "cost": 26400}, {"origIdx": 2, "mapId": 36, "x": 549.1, "y": 42.0, "z": 325.43, "name": "Iris", "cost": 170}]}, {"npcTypeId": 10, "name": "Peranto", "faction": "Fury", "welcome": "You must be exhausted from running around all the time. I can help you out if you pay me a small fee.", "destinations": [{"origIdx": 0, "mapId": 29, "x": 1001.35, "y": 54.95, "z": 1236.28, "name": "Arena Strong Hold", "cost": 26400}, {"origIdx": 1, "mapId": 0, "x": 1909.5, "y": 14.23, "z": 391.78, "name": "Raigo", "cost": 22400}, {"origIdx": 2, "mapId": 36, "x": 549.1, "y": 42.0, "z": 325.43, "name": "Iris", "cost": 38900}]}, {"npcTypeId": 11, "name": "Jenifer Ebans", "faction": "Light", "welcome": "Where do you wanna go? Tell me your destination.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 1585.42, "y": 17.6, "z": 1752.54, "name": "Presya Manor", "cost": 22400}, {"origIdx": 1, "mapId": 35, "x": 585.74, "y": 27.0, "z": 235.34, "name": "Apulune", "cost": 47100}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 12, "name": "Kermil Durgrihen", "faction": "Fury", "welcome": "And what's your destination today traveler?", "destinations": [{"origIdx": 0, "mapId": 29, "x": 1592.09, "y": 22.48, "z": 964.74, "name": "Prymates Village", "cost": 22400}, {"origIdx": 1, "mapId": 36, "x": 561.77, "y": 42.0, "z": 326.3, "name": "Iris", "cost": 47100}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 13, "name": "Formica Ern", "faction": "Fury", "welcome": "Do you wanna go to Gliter?  I can teleport you there.", "destinations": [{"origIdx": 0, "mapId": 2, "x": 957.2, "y": 55.4, "z": 1126.98, "name": "Gliter", "cost": 12800}, {"origIdx": 1, "mapId": 61, "x": 26.75, "y": 2.1, "z": 7.08, "name": "Garden of Goddess", "cost": 10}, {"origIdx": 2, "mapId": 76, "x": 1876.27, "y": 20.05, "z": 168.68, "name": "Mapa 76", "cost": 716800}]}, {"npcTypeId": 14, "name": "Modif Erat", "faction": "Fury", "welcome": "Hello master, please tell me where I can send you today.", "destinations": [{"origIdx": 0, "mapId": 20, "x": 1380.58, "y": 4.0, "z": 1501.37, "name": "Aruma Vill", "cost": 20900}, {"origIdx": 1, "mapId": 20, "x": 574.76, "y": 9.96, "z": 1077.86, "name": "Starfumos", "cost": 18400}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 15, "name": "Lebes Hisyuren", "faction": "Fury", "welcome": "Dude? Hello? Um, destination please.", "destinations": [{"origIdx": 0, "mapId": 29, "x": 1001.35, "y": 54.95, "z": 1236.28, "name": "Arena Strong Hold", "cost": 34900}, {"origIdx": 1, "mapId": 29, "x": 1592.09, "y": 22.48, "z": 964.74, "name": "Prymates Village", "cost": 38900}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 16, "name": "Levatio Flruigel", "faction": "Fury", "welcome": "You want to go to D-Water!?!? You better be tough!", "destinations": [{"origIdx": 0, "mapId": 0, "x": 1909.5, "y": 14.23, "z": 391.78, "name": "??? ??", "cost": 47100}, {"origIdx": 1, "mapId": 44, "x": 1027.6, "y": 40.0, "z": 1042.9, "name": "Ranhaa'rr", "cost": 69000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 17, "name": "Yoanna House", "faction": "Light", "welcome": "You going somewhere?", "destinations": [{"origIdx": 0, "mapId": 1, "x": 924.16, "y": 12.79, "z": 776.71, "name": "Keolloseu", "cost": 12800}, {"origIdx": 1, "mapId": 59, "x": 26.75, "y": 2.1, "z": 7.08, "name": "Garden of Goddess", "cost": 10}, {"origIdx": 2, "mapId": 75, "x": 1841.7, "y": 2.65, "z": 1817.0, "name": "Mapa 75", "cost": 716800}]}, {"npcTypeId": 18, "name": "Anwar Smith", "faction": "Light", "welcome": "And where can I teleport you today?", "destinations": [{"origIdx": 0, "mapId": 19, "x": 586.25, "y": 11.4, "z": 1902.14, "name": "Arktuis Vill", "cost": 18400}, {"origIdx": 1, "mapId": 19, "x": 1429.84, "y": 29.99, "z": 140.14, "name": "Silvaren", "cost": 20900}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 19, "name": "Elen Bersia", "faction": "Light", "welcome": "You better have gold if you want to use my portal.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 1042.34, "y": 39.26, "z": 1078.37, "name": "Huigronn Stronghold", "cost": 34900}, {"origIdx": 1, "mapId": 28, "x": 1585.42, "y": 17.6, "z": 1752.54, "name": "Presya Manor", "cost": 38900}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 20, "name": "Colin McCormick", "faction": "Light", "welcome": "Going to D-water ehh?? Fight valiantly hero. This war rages on eternally!", "destinations": [{"origIdx": 0, "mapId": 0, "x": 155.28, "y": 25.58, "z": 1827.0, "name": "Karis", "cost": 47100}, {"origIdx": 1, "mapId": 43, "x": 865.67, "y": 14.0, "z": 1201.4, "name": "Pandorashys", "cost": 39800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 21, "name": "Tellonia Druimos", "faction": "Light", "welcome": "Ahh, trading with the enemy, eh? Make sure you visit the underground Stadium as well. Good money to be had at both places.", "destinations": [{"origIdx": 0, "mapId": 42, "x": 78.61, "y": 15.36, "z": 27.95, "name": "Vault Guild Auction House (Mercado Negro)", "cost": 1200}, {"origIdx": 1, "mapId": 40, "x": 128.0, "y": 3.5, "z": 82.0, "name": "Underground Stadium", "cost": 1000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 22, "name": "Apis Desitil", "faction": "Fury", "welcome": "Ahh, trading with the enemy, eh? Make sure you visit the Underground Stadium as well. Good money to be had at both places.", "destinations": [{"origIdx": 0, "mapId": 42, "x": 23.39, "y": 15.36, "z": 106.4, "name": "Vault Guild Auction House (Mercado Negro)", "cost": 1000}, {"origIdx": 1, "mapId": 40, "x": 58.0, "y": 3.5, "z": 82.0, "name": "Underground Stadium", "cost": 1000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 23, "name": "Brus", "faction": "Fury", "welcome": "This place is a secret, so don't go telling everyone about it, ok?", "destinations": [{"origIdx": 0, "mapId": 36, "x": 730.49, "y": 41.84, "z": 277.79, "name": "Iris", "cost": 1000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 24, "name": "Vertious", "faction": "Light", "welcome": "I'm not paid to talk.", "destinations": [{"origIdx": 0, "mapId": 35, "x": 685.29, "y": 26.04, "z": 324.49, "name": "Apulune", "cost": 1200}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 25, "name": "Wal D'oh", "faction": "Light", "welcome": "If you really want me to send you to Apulune I'll do it. Just remember to put me in your Will, ok?", "destinations": [{"origIdx": 0, "mapId": 35, "x": 686.0, "y": 26.0, "z": 323.0, "name": "Apulune", "cost": 1000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 26, "name": "Kama Salav", "faction": "Fury", "welcome": "What, are you looking for a fight with me? Easy tough guy, you'd kick my ass. Try finding someone to fight in Iris. I can send you there.", "destinations": [{"origIdx": 0, "mapId": 36, "x": 730.0, "y": 43.0, "z": 275.0, "name": "Iris", "cost": 1000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 27, "name": "Antianti Elnenye", "faction": "Light", "welcome": "Are you leaving already? Did you get in a fight with my brother? He's a pretty rude bastard, so I wouldn't blame you if that's the reason why you're leaving.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 1059.49, "y": 40.0, "z": 1041.63, "name": "Huigronn Stronghold", "cost": 280}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 28, "name": "Phershi Elnenye", "faction": "Light", "welcome": "Strange things are happening in the Skulleron. Have you heard about this?", "destinations": [{"origIdx": 0, "mapId": 43, "x": 873.38, "y": 13.0, "z": 1207.3, "name": "Pandorashys", "cost": 39800}, {"origIdx": 1, "mapId": 92, "x": 396.5, "y": 53.82, "z": 277.2, "name": "Goblins Domain", "cost": 250000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 29, "name": "Kulelly", "faction": "Fury", "welcome": "Are you leaving already? Yeah, it gets pretty boring here.", "destinations": [{"origIdx": 0, "mapId": 29, "x": 996.82, "y": 55.0, "z": 1250.33, "name": "Arena Strong Hold", "cost": 28800}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 30, "name": "Pelelly", "faction": "Fury", "welcome": "I'll send you to Lanhaarr if you wish, but it will costs you teh moniez!", "destinations": [{"origIdx": 0, "mapId": 44, "x": 1027.6, "y": 40.0, "z": 1042.9, "name": "Lanhaarr", "cost": 39800}, {"origIdx": 1, "mapId": 92, "x": 694.85, "y": 53.0, "z": 262.29, "name": "Goblins Domain", "cost": 250000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 31, "name": "Freyr", "faction": 6, "welcome": "Caelum Sacra is sealed off! Go about your business and do not return to bother me again.", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 32, "name": "Karena Chavi", "faction": "Light", "welcome": "Look! That's splendid.", "destinations": [{"origIdx": 0, "mapId": 1, "x": 1496.83, "y": 72.0, "z": 1848.4, "name": "Aelbegeou", "cost": 0}, {"origIdx": 1, "mapId": 1, "x": 1011.47, "y": 10.0, "z": 662.04, "name": "Keolloseu", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 33, "name": "Jenia Wendy", "faction": "Light", "welcome": "Welcome to our town.", "destinations": [{"origIdx": 0, "mapId": 1, "x": 600.37, "y": 79.0, "z": 1721.34, "name": "Beika", "cost": 0}, {"origIdx": 1, "mapId": 1, "x": 1072.19, "y": 10.0, "z": 723.7, "name": "Keolloseu", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 34, "name": "Daisy Ada", "faction": "Fury", "welcome": "This seems to be the only thing I can help you.", "destinations": [{"origIdx": 0, "mapId": 2, "x": 239.48, "y": 108.23, "z": 206.1, "name": "Aridon", "cost": 0}, {"origIdx": 1, "mapId": 2, "x": 1035.54, "y": 57.0, "z": 1130.92, "name": "Gliter", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 35, "name": "Roise Stella", "faction": "Fury", "welcome": "You should be a hero of Vail clan.", "destinations": [{"origIdx": 0, "mapId": 2, "x": 1722.73, "y": 132.97, "z": 266.88, "name": "Suteron", "cost": 0}, {"origIdx": 1, "mapId": 2, "x": 1083.93, "y": 58.0, "z": 1120.59, "name": "Gliter", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 36, "name": "Ian Castor", "faction": "Light", "welcome": "How is the search coming? Are you finding what you are looking for?", "destinations": [{"origIdx": 0, "mapId": 1, "x": 997.77, "y": 13.66, "z": 776.37, "name": "Keolloseu", "cost": 0}, {"origIdx": 1, "mapId": 19, "x": 614.0, "y": 9.0, "z": 1857.0, "name": "Arktuis Vill", "cost": 0}, {"origIdx": 2, "mapId": 53, "x": 50.0, "y": 7.0, "z": 62.0, "name": "Guild Manager Office", "cost": 0}]}, {"npcTypeId": 37, "name": "Aira Selden", "faction": "Light", "welcome": "Hmmm, you look exhausted from the battle.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 997.0, "y": 40.0, "z": 1040.0, "name": "Huigronn Stronghold", "cost": 0}, {"origIdx": 1, "mapId": 43, "x": 865.67, "y": 14.0, "z": 1201.4, "name": "Pandorashys", "cost": 39800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 38, "name": "Rein mistic", "faction": "Light", "welcome": "I hate blood, it feels better just to be in here.", "destinations": [{"origIdx": 0, "mapId": 35, "x": 484.0, "y": 26.95, "z": 387.66, "name": "Apulune Square", "cost": 0}, {"origIdx": 1, "mapId": 42, "x": 78.0, "y": 17.0, "z": 32.0, "name": "Vault Guild Auction House (Mercado Negro)", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 39, "name": "Pinrei grinobe", "faction": "Light", "welcome": "I like a battle!  I wish I could join you!", "destinations": [{"origIdx": 0, "mapId": 0, "x": 196.0, "y": 27.0, "z": 1830.0, "name": "Karis", "cost": 0}, {"origIdx": 1, "mapId": 48, "x": 648.0, "y": 26.0, "z": 66.0, "name": "Cryptic Throne", "cost": 1000000}, {"origIdx": 2, "mapId": 1, "x": 1742.0, "y": 11.0, "z": 120.0, "name": "Cloron's Lair", "cost": 0}]}, {"npcTypeId": 40, "name": "Opina", "faction": "Fury", "welcome": "Hurry up and select one!", "destinations": [{"origIdx": 0, "mapId": 2, "x": 995.0, "y": 55.9, "z": 1061.0, "name": "Gliter", "cost": 0}, {"origIdx": 1, "mapId": 20, "x": 519.0, "y": 11.0, "z": 1070.0, "name": "Starfumos Vill", "cost": 0}, {"origIdx": 2, "mapId": 54, "x": 96.25, "y": 5.79, "z": 42.59, "name": "Guild Manager Office", "cost": 0}]}, {"npcTypeId": 41, "name": "Kalimia", "faction": "Fury", "welcome": "I haven't had enough sleep. I wannt to sleep. So, where are you heading?", "destinations": [{"origIdx": 0, "mapId": 29, "x": 947.0, "y": 56.0, "z": 1279.0, "name": "Arena Stronghold", "cost": 0}, {"origIdx": 1, "mapId": 44, "x": 1000.0, "y": 40.0, "z": 1000.0, "name": "Ranhaarr", "cost": 39800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 42, "name": "Lence merdoc", "faction": "Fury", "welcome": "Where do you want to go?", "destinations": [{"origIdx": 0, "mapId": 36, "x": 439.0, "y": 43.0, "z": 518.0, "name": "Iris", "cost": 0}, {"origIdx": 1, "mapId": 42, "x": 54.0, "y": 7.0, "z": 63.0, "name": "Vault Guild Auction House (Mercado Negro)", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 43, "name": "Merlina en", "faction": "Fury", "welcome": "I'm satisfied with my job. How about you?", "destinations": [{"origIdx": 0, "mapId": 0, "x": 1912.0, "y": 15.0, "z": 341.0, "name": "Raigo", "cost": 0}, {"origIdx": 1, "mapId": 49, "x": 648.0, "y": 26.0, "z": 66.0, "name": "Cryptic Throne", "cost": 1000000}, {"origIdx": 2, "mapId": 2, "x": 1885.0, "y": 25.0, "z": 1900.0, "name": "Fantasma's Lair", "cost": 0}]}, {"npcTypeId": 44, "name": "Ruter Kcongc", "faction": "Light", "welcome": "Are you ready? I just want you to be happy. Please come again.", "destinations": [{"origIdx": 0, "mapId": 53, "x": 50.0, "y": 7.0, "z": 62.0, "name": "Guild Manager Office", "cost": 9900}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 45, "name": "Sara alren", "faction": "Fury", "welcome": "Hmmm, you look so tired. But, since you don't want to stay, I'll let you go.", "destinations": [{"origIdx": 0, "mapId": 54, "x": 96.25, "y": 5.79, "z": 42.59, "name": "Guild Manager Office", "cost": 9900}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 46, "name": "Jenas Paker", "faction": "Light", "welcome": "My duty is taking you to the battlefield safely.    \\n{c2}Proelium Frontier BZ (Lv10~Lv15){/c}", "destinations": [{"origIdx": 0, "mapId": 102, "x": 99.0, "y": 21.0, "z": 107.0, "name": "Proelium Frontier Battle Zone", "cost": 70}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 47, "name": "Mia Irin", "faction": "Light", "welcome": "Once you go in there, you have to encounter tons of enemies. Are you sure to join?    \\n{c2}Cantabilian Battle Zone (Lv21 ~ Lv30 ){/c}", "destinations": [{"origIdx": 0, "mapId": 103, "x": 62.74, "y": 12.0, "z": 68.6, "name": "Cantabilian Battle Zone", "cost": 14937}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 48, "name": "Kaywin Minian", "faction": "Fury", "welcome": "The battlefield will be more tough than you think. \\n{c2}Proelium Frontier Battle Zone (Lv10~Lv15){/c}", "destinations": [{"origIdx": 0, "mapId": 102, "x": 907.0, "y": 2.0, "z": 912.0, "name": "Proelium Frontier Battle Zone", "cost": 7468}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 49, "name": "Diana Kersha", "faction": "Fury", "welcome": "May the blesses of Etain be with you.    \\n{c2}Cantabilian Battle Zone (Lv21 ~ Lv30 ){/c}", "destinations": [{"origIdx": 0, "mapId": 103, "x": 862.23, "y": 57.3, "z": 928.47, "name": "Cantabilian Battle Zone", "cost": 14937}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 50, "name": "Kurum Voder", "faction": "Light", "welcome": "The world you will see is totally different from where you are from.    \\n{c2}D-Water Borderland (Lv31 ~ Lv70){/c} {c2}Stable Erde_BZ{/c}", "destinations": [{"origIdx": 0, "mapId": 104, "x": 248.67, "y": 26.84, "z": 1808.12, "name": "D-Water Borderland_BZ", "cost": 29874}, {"origIdx": 1, "mapId": 109, "x": 122.4, "y": 7.3, "z": 453.63, "name": "Stable Erde_BZ", "cost": 29874}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 51, "name": "Nomid Shower", "faction": "Fury", "welcome": "Are you ready to go into the battlefield? It will be more tough than others you've exprienced.  \\n{c2}D-Water Borderland (Lv31 ~ Lv70){/c} {c2}Stable Erde_BZ ({/c}", "destinations": [{"origIdx": 0, "mapId": 104, "x": 1882.62, "y": 15.6, "z": 377.37, "name": "D-Water Borderland_BZ", "cost": 29874}, {"origIdx": 1, "mapId": 109, "x": 571.01, "y": 5.9, "z": 189.46, "name": "Stable Erde_BZ", "cost": 29874}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 52, "name": "Goddess of Light Etain", "faction": "Light", "welcome": "{c5}(The Goddess is looking vacantly without saying a word...){/c}  \\nShe will send you to the Waiting Room.", "destinations": [{"origIdx": 0, "mapId": 108, "x": 211.95, "y": 18.86, "z": 186.18, "name": "Waiting Room", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 53, "name": "Goddess of Fury Etain", "faction": "Fury", "welcome": "{c5}(The Goddess is looking vacantly without saying a word...){/c} \\nShe will send you to the Waiting Room.", "destinations": [{"origIdx": 0, "mapId": 108, "x": 806.52, "y": 1.94, "z": 812.93, "name": "Waiting Room", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 54, "name": "Goddess of Light Etain", "faction": "Light", "welcome": "{c5}(The Goddess is looking vacantly without saying a word...){/c}  \\nShe will send you to the Event.", "destinations": [{"origIdx": 0, "mapId": 105, "x": 211.95, "y": 18.86, "z": 186.18, "name": "Goddess Battle Event", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 55, "name": "Goddess of Fury Etain", "faction": "Fury", "welcome": "{c5}(The Goddess is looking vacantly without saying a word...){/c}  \\nShe will send you to the Event.", "destinations": [{"origIdx": 0, "mapId": 105, "x": 806.52, "y": 1.94, "z": 812.93, "name": "Goddess Battle Event", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 56, "name": "Goddess of Light Etain", "faction": "Light", "welcome": "To the place that only chosen one can be blessed...", "destinations": [{"origIdx": 0, "mapId": 106, "x": 83.96, "y": 2.16, "z": 76.22, "name": "Reward Map", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 57, "name": "Goddess of Fury Etain", "faction": "Fury", "welcome": "Failing isn't an option. There will be only one Goddess soon.", "destinations": [{"origIdx": 0, "mapId": 107, "x": 97.39, "y": 2.62, "z": 98.6, "name": "Reward Map", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 58, "name": "Olibia Loren", "faction": "Light", "welcome": "How was shopping? Are you ready to go?", "destinations": [{"origIdx": 0, "mapId": 93, "x": 732.77, "y": 15.78, "z": 599.98, "name": "Ore Islands", "cost": 11600}, {"origIdx": 1, "mapId": 19, "x": 586.25, "y": 11.4, "z": 1902.1, "name": "Arktuis Vill", "cost": 17200}, {"origIdx": 2, "mapId": 28, "x": 1042.3, "y": 39.26, "z": 1078.4, "name": "Huigronn Stronghold", "cost": 33700}]}, {"npcTypeId": 59, "name": "Clueless", "faction": "Fury", "welcome": "Wow! You bought lots of stuff. It looks really heavy.", "destinations": [{"origIdx": 0, "mapId": 93, "x": 277.96, "y": 15.78, "z": 414.54, "name": "Ore Islands", "cost": 11600}, {"origIdx": 1, "mapId": 20, "x": 1380.6, "y": 4.0, "z": 1501.4, "name": "Aruma Vill", "cost": 19700}, {"origIdx": 2, "mapId": 29, "x": 1001.3, "y": 54.95, "z": 1236.3, "name": "Arena Strong Hold", "cost": 33700}]}, {"npcTypeId": 60, "name": "Bianka Irena", "faction": "Fury", "welcome": "Would you like to move to Abarona?", "destinations": [{"origIdx": 0, "mapId": 69, "x": 761.97, "y": 33.75, "z": 515.8, "name": "Bladewind Village", "cost": 21000}, {"origIdx": 1, "mapId": 69, "x": 823.71, "y": 17.17, "z": 1361.18, "name": "Abarona", "cost": 73500}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 61, "name": "Korin Slaave", "faction": "Fury", "welcome": "Traveling is always fun.", "destinations": [{"origIdx": 0, "mapId": 69, "x": 823.71, "y": 17.17, "z": 1361.18, "name": "Abarona", "cost": 21000}, {"origIdx": 1, "mapId": 69, "x": 761.97, "y": 33.75, "z": 515.8, "name": "Bladewind Village", "cost": 73500}, {"origIdx": 2, "mapId": 69, "x": 1777.61, "y": 24.8, "z": 232.46, "name": "Temporary Post", "cost": 100800}]}, {"npcTypeId": 62, "name": "Sonya Voder", "faction": "Fury", "welcome": "Bon voyage!", "destinations": [{"origIdx": 0, "mapId": 69, "x": 761.97, "y": 33.75, "z": 515.8, "name": "Bladewind Village", "cost": 42000}, {"origIdx": 1, "mapId": 69, "x": 1719.37, "y": 34.56, "z": 1494.69, "name": "Expeditionary Base", "cost": 21000}, {"origIdx": 2, "mapId": 36, "x": 532.1, "y": 42.0, "z": 298.34, "name": "Iris", "cost": 189000}]}, {"npcTypeId": 63, "name": "Enya Voder", "faction": "Fury", "welcome": "Did you leave something at the Temporary Post?", "destinations": [{"origIdx": 0, "mapId": 69, "x": 1777.61, "y": 24.8, "z": 232.46, "name": "Temporary Post", "cost": 21000}, {"origIdx": 1, "mapId": 69, "x": 823.71, "y": 17.17, "z": 1361.18, "name": "Abarona", "cost": 42000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 64, "name": "Bryonya Nobel", "faction": "Light", "welcome": "Would you like to leave? Ah, check your pockets for money, please.", "destinations": [{"origIdx": 0, "mapId": 68, "x": 1304.29, "y": 60.0, "z": 1137.08, "name": "Arke", "cost": 42000}, {"origIdx": 1, "mapId": 68, "x": 198.1, "y": 54.08, "z": 706.03, "name": "The 2nd Army corps camp", "cost": 46200}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 65, "name": "Lucya Ner", "faction": "Light", "welcome": "Please tell me where you'd like to move.", "destinations": [{"origIdx": 0, "mapId": 68, "x": 237.63, "y": 43.39, "z": 1690.43, "name": "Temporary post", "cost": 42000}, {"origIdx": 1, "mapId": 68, "x": 198.26, "y": 54.08, "z": 706.03, "name": "The 2nd Army corps camp", "cost": 21000}, {"origIdx": 2, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 18900}]}, {"npcTypeId": 66, "name": "Lebleu", "faction": "Light", "welcome": "I don't like how this alliance is working out. Why do I have to help Elves and Humans in their travels?", "destinations": [{"origIdx": 0, "mapId": 68, "x": 1304.29, "y": 60.0, "z": 1137.08, "name": "Arke", "cost": 21000}, {"origIdx": 1, "mapId": 68, "x": 198.1, "y": 54.08, "z": 706.03, "name": "The 2nd Army corps camp", "cost": 60900}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 67, "name": "Lukivia Fairwind", "faction": "Light", "welcome": "As it seems, some more customers need my services today.", "destinations": [{"origIdx": 0, "mapId": 68, "x": 237.63, "y": 43.39, "z": 1690.43, "name": "Temporary post", "cost": 46200}, {"origIdx": 1, "mapId": 68, "x": 1304.29, "y": 60.0, "z": 1137.08, "name": "Arke", "cost": 33600}, {"origIdx": 2, "mapId": 68, "x": 1571.73, "y": 54.44, "z": 961.56, "name": "Ganeshi Village", "cost": 60900}]}, {"npcTypeId": 68, "name": "Gemma Giovanni", "faction": "Fury", "welcome": "Are you ready to leave Kanos Ilium?", "destinations": [{"origIdx": 0, "mapId": 36, "x": 533.38, "y": 42.0, "z": 311.97, "name": "Iris", "cost": 189000}, {"origIdx": 1, "mapId": 76, "x": 613.53, "y": 35.3, "z": 482.46, "name": "Mapa 76", "cost": 573400}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 69, "name": "Ailish Cemen", "faction": "Light", "welcome": "You'll have to pay if you want to move somewhere else.", "destinations": [{"origIdx": 0, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 189000}, {"origIdx": 1, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Mapa 75", "cost": 573400}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 70, "name": "[AOL]1-15 Zones", "faction": "Light", "welcome": "Proelium Frontier, Death Valley and Angels Expanse", "destinations": [{"origIdx": 0, "mapId": 18, "x": 407.81, "y": 20.89, "z": 128.64, "name": "Proelium Frontier", "cost": 100000}, {"origIdx": 1, "mapId": 95, "x": 229.06, "y": 2.14, "z": 500.27, "name": "Death Valley", "cost": 100000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 71, "name": "[UOF]1-15 Zones", "faction": "Fury", "welcome": "Proelium Frontier, Death Valley and Angels Expanse", "destinations": [{"origIdx": 0, "mapId": 18, "x": 842.94, "y": 2.6, "z": 802.48, "name": "Proelium Frontier", "cost": 100000}, {"origIdx": 1, "mapId": 95, "x": 757.41, "y": 3.23, "z": 498.26, "name": "Death Valley", "cost": 100000}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 72, "name": "[AOL]60 Zones", "faction": "Light", "welcome": "Hello there adventurer!", "destinations": [{"origIdx": 0, "mapId": 94, "x": 480.23, "y": 50.0, "z": 511.95, "name": "Pixies Enclave", "cost": 100000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 73, "name": "[UOF]60 Zones", "faction": "Any", "welcome": "Hello there adventurer!", "destinations": [{"origIdx": 0, "mapId": 94, "x": 564.28, "y": 50.0, "z": 517.84, "name": "Pixies Enclave", "cost": 100000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 74, "name": "0.000000", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 75, "name": "?? ??", "faction": "Light", "welcome": "????? ?? ?? ??? ????? ???", "destinations": [{"origIdx": 0, "mapId": 60, "x": 99.0, "y": 4.0, "z": 148.0, "name": "?? ???", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 76, "name": "?? ??", "faction": "Fury", "welcome": "???? ?? ???? ???? ?? ?? ?????.", "destinations": [{"origIdx": 0, "mapId": 60, "x": 277.0, "y": 3.0, "z": 148.0, "name": "?? ???", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 77, "name": "Johm Kenth", "faction": "Light", "welcome": "You really should walk to nearby locations.", "destinations": [{"origIdx": 0, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Elysium", "cost": 163800}, {"origIdx": 1, "mapId": 75, "x": 1176.83, "y": 7.6, "z": 1002.91, "name": "Segadors Village", "cost": 204800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 78, "name": "Kylen Kenth", "faction": "Light", "welcome": "Ask and I will send you wherever you want to go.", "destinations": [{"origIdx": 0, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 51200}, {"origIdx": 1, "mapId": 0, "x": 155.28, "y": 25.58, "z": 1827.0, "name": "Karis", "cost": 716800}, {"origIdx": 2, "mapId": 70, "x": 1450.4, "y": 33.23, "z": 177.15, "name": "Carmo", "cost": 614400}]}, {"npcTypeId": 79, "name": "Oto Reg", "faction": "Light", "welcome": "You want to go somewhere else? Why would you want to leave?", "destinations": [{"origIdx": 0, "mapId": 75, "x": 143.38, "y": 17.2, "z": 1663.68, "name": "Solis Falls", "cost": 163800}, {"origIdx": 1, "mapId": 75, "x": 1176.83, "y": 7.6, "z": 1002.91, "name": "Segadors Village", "cost": 102400}, {"origIdx": 2, "mapId": 75, "x": 862.84, "y": 17.6, "z": 751.83, "name": "Telum Outpost", "cost": 225200}]}, {"npcTypeId": 80, "name": "Marta Bight", "faction": "Light", "welcome": "I guess I can send you somewhere, but you should know, it really is tiring.", "destinations": [{"origIdx": 0, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Elysium", "cost": 102400}, {"origIdx": 1, "mapId": 75, "x": 862.84, "y": 17.6, "z": 751.83, "name": "Telum Outpost", "cost": 81900}, {"origIdx": 2, "mapId": 75, "x": 1841.7, "y": 2.65, "z": 1817.0, "name": "Croud Port", "cost": 204800}]}, {"npcTypeId": 81, "name": "Lucia Nerual", "faction": "Light", "welcome": "Where do you want to go?", "destinations": [{"origIdx": 0, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Elysium", "cost": 225200}, {"origIdx": 1, "mapId": 75, "x": 1176.83, "y": 7.6, "z": 1002.91, "name": "Segadors Village", "cost": 81900}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 82, "name": "Parzen", "faction": "Fury", "welcome": "Pantanassa is largely unexplored, and very dangerous. For a few coins, I can send you anywhere on the island.", "destinations": [{"origIdx": 0, "mapId": 76, "x": 613.53, "y": 35.3, "z": 482.46, "name": "Liorence", "cost": 245700}, {"origIdx": 1, "mapId": 76, "x": 1340.44, "y": 14.04, "z": 1165.57, "name": "Custodia Village", "cost": 327600}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 83, "name": "Seira Montoi", "faction": "Fury", "welcome": "Don't ride to a nearby location! Just walk! It's healthier!", "destinations": [{"origIdx": 0, "mapId": 76, "x": 1876.27, "y": 3.26, "z": 168.68, "name": "Kerry Coast", "cost": 245700}, {"origIdx": 1, "mapId": 76, "x": 1340.44, "y": 14.04, "z": 1165.57, "name": "Custodia Village", "cost": 143300}, {"origIdx": 2, "mapId": 76, "x": 776.0, "y": 62.02, "z": 1702.05, "name": "Bellum Post", "cost": 225200}]}, {"npcTypeId": 84, "name": "Cerastes", "faction": "Fury", "welcome": "Hurry up and tell me where you would like to go.", "destinations": [{"origIdx": 0, "mapId": 76, "x": 613.53, "y": 35.3, "z": 482.46, "name": "Liorence", "cost": 143300}, {"origIdx": 1, "mapId": 76, "x": 776.0, "y": 62.02, "z": 1702.05, "name": "Bellum Post", "cost": 122800}, {"origIdx": 2, "mapId": 76, "x": 1876.27, "y": 3.26, "z": 168.68, "name": "Kerry Coast", "cost": 327600}]}, {"npcTypeId": 85, "name": "Zalaka", "faction": "Fury", "welcome": "Are you trying to run away?", "destinations": [{"origIdx": 0, "mapId": 76, "x": 613.53, "y": 35.3, "z": 482.46, "name": "Liorence", "cost": 225200}, {"origIdx": 1, "mapId": 76, "x": 1340.44, "y": 14.04, "z": 1165.57, "name": "Custodia Village", "cost": 122800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 86, "name": "Sienna", "faction": "Light", "welcome": "Where can I take you?", "destinations": [{"origIdx": 0, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Elysium", "cost": 163800}, {"origIdx": 1, "mapId": 75, "x": 1176.83, "y": 7.6, "z": 1002.91, "name": "Segadors Village", "cost": 245700}, {"origIdx": 2, "mapId": 75, "x": 862.84, "y": 17.6, "z": 751.83, "name": "Telum Outpost", "cost": 266200}]}, {"npcTypeId": 87, "name": "Aina Medlen", "faction": "Fury", "welcome": "Give a holler if you need to travel long distance.", "destinations": [{"origIdx": 0, "mapId": 36, "x": 532.1, "y": 42.0, "z": 298.34, "name": "Iris", "cost": 204800}, {"origIdx": 1, "mapId": 0, "x": 1909.5, "y": 14.23, "z": 391.78, "name": "Raigo", "cost": 716800}, {"origIdx": 2, "mapId": 70, "x": 177.14, "y": 39.25, "z": 169.1, "name": "Stekelln", "cost": 614400}]}, {"npcTypeId": 88, "name": "Jenna Shirinel", "faction": "Light", "welcome": "Don't tell me you are going to run away.", "destinations": [{"origIdx": 0, "mapId": 35, "x": 597.8, "y": 27.0, "z": 224.36, "name": "Apulune", "cost": 1130}, {"origIdx": 1, "mapId": 75, "x": 940.87, "y": 32.3, "z": 1628.27, "name": "Elysium", "cost": 800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 89, "name": "Helena Kessen", "faction": "Fury", "welcome": "If you are a coward don't even speak to me.", "destinations": [{"origIdx": 0, "mapId": 36, "x": 532.1, "y": 42.0, "z": 298.34, "name": "Iris", "cost": 1130}, {"origIdx": 1, "mapId": 76, "x": 613.53, "y": 35.3, "z": 482.46, "name": "Liorence", "cost": 800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 90, "name": "Gatekeeper #90", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 91, "name": "Vollmond Fischer", "faction": "Light", "welcome": "It's a long way to the dungeon, do you want to use it?", "destinations": [{"origIdx": 0, "mapId": 1, "x": 254.02, "y": 19.0, "z": 616.1, "name": "Cornwell Forest", "cost": 6800}, {"origIdx": 1, "mapId": 1, "x": 1725.7, "y": 8.56, "z": 132.54, "name": "Cloron's Lair", "cost": 7800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 92, "name": "Feuer Fischer", "faction": "Light", "welcome": "Do you want to go to the dungeon quickly?", "destinations": [{"origIdx": 0, "mapId": 19, "x": 862.28, "y": 58.84, "z": 1865.94, "name": "Senechio Cave", "cost": 6800}, {"origIdx": 1, "mapId": 19, "x": 1192.69, "y": 39.56, "z": 979.27, "name": "Maitreyan", "cost": 9800}, {"origIdx": 2, "mapId": 19, "x": 1731.52, "y": 8.57, "z": 468.07, "name": "Elemental Cave", "cost": 11800}]}, {"npcTypeId": 93, "name": "Weiss Fischer", "faction": "Light", "welcome": "Use it if you want to go to the dungeon.", "destinations": [{"origIdx": 0, "mapId": 28, "x": 470.19, "y": 10.53, "z": 1705.93, "name": "Cave of Stigma", "cost": 30000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 94, "name": "Wind Fischer", "faction": "Light", "welcome": "It wil transfer you right to the dungeon.", "destinations": [{"origIdx": 0, "mapId": 75, "x": 331.51, "y": 4.28, "z": 1826.37, "name": "Arcanus Ruins", "cost": 80000}, {"origIdx": 1, "mapId": 75, "x": 1902.81, "y": 6.05, "z": 1782.29, "name": "Canyon of Greed", "cost": 327600}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 95, "name": "Gatekeeper #95", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 96, "name": "Mond Lehmann", "faction": "Fury", "welcome": "Will you use it to go to the dungeon at once?", "destinations": [{"origIdx": 0, "mapId": 2, "x": 849.44, "y": 46.0, "z": 1865.52, "name": "Argilla Ruin", "cost": 6800}, {"origIdx": 1, "mapId": 2, "x": 1878.66, "y": 26.88, "z": 1893.38, "name": "Fantasma's Lair", "cost": 7800}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 97, "name": "Wasser Lehmann", "faction": "Fury", "welcome": "It will rapidly transfer you to the dungeon.", "destinations": [{"origIdx": 0, "mapId": 20, "x": 967.44, "y": 30.51, "z": 1031.59, "name": "Aidion", "cost": 6800}, {"origIdx": 1, "mapId": 20, "x": 1109.87, "y": 17.13, "z": 741.57, "name": "Kalamus's House", "cost": 9800}, {"origIdx": 2, "mapId": 20, "x": 1791.46, "y": 12.5, "z": 177.2, "name": "Ruber Chaos", "cost": 11800}]}, {"npcTypeId": 98, "name": "Schwarz Lehmann", "faction": "Fury", "welcome": "Use it if you want to go to the dungeon.", "destinations": [{"origIdx": 0, "mapId": 29, "x": 1656.97, "y": 48.32, "z": 697.43, "name": "Aurizen Ruin", "cost": 30000}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 99, "name": "Brise Lehmann", "faction": "Fury", "welcome": "It wil transfer you right to the dungeon.", "destinations": [{"origIdx": 0, "mapId": 76, "x": 965.38, "y": 21.2, "z": 1262.13, "name": "Hypnosis Ruins", "cost": 80000}, {"origIdx": 1, "mapId": 76, "x": 1876.27, "y": 3.26, "z": 168.68, "name": "Canyon of Greed", "cost": 327600}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 100, "name": "Gatekeeper #100", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 101, "name": "Town Scroll of Teleportation1", "faction": "Light", "welcome": "Ereumana teleport scroll", "destinations": [{"origIdx": 0, "mapId": 1, "x": 581.0, "y": 78.51, "z": 1762.0, "name": "Beika", "cost": 0}, {"origIdx": 1, "mapId": 1, "x": 1530.0, "y": 69.95, "z": 1830.0, "name": "Aelbeageu", "cost": 0}, {"origIdx": 2, "mapId": 1, "x": 1001.0, "y": 13.66, "z": 776.0, "name": "Keolloseu", "cost": 0}]}, {"npcTypeId": 102, "name": "Town Scroll of Teleportation2", "faction": "Light", "welcome": "Willieoseu teleport scroll", "destinations": [{"origIdx": 0, "mapId": 19, "x": 1623.0, "y": 22.3, "z": 1701.0, "name": "Haldeck Farm", "cost": 0}, {"origIdx": 1, "mapId": 19, "x": 630.0, "y": 8.46, "z": 1880.0, "name": "Arktuis Vill", "cost": 0}, {"origIdx": 2, "mapId": 19, "x": 1595.72, "y": 8.61, "z": 1017.35, "name": "Elaste Valley", "cost": 0}]}, {"npcTypeId": 103, "name": "Town Scroll of Teleportation3", "faction": "Light", "welcome": "Willieoseu teleport scroll", "destinations": [{"origIdx": 0, "mapId": 19, "x": 1426.0, "y": 29.55, "z": 210.0, "name": "Silvaren", "cost": 0}, {"origIdx": 1, "mapId": 19, "x": 571.0, "y": 11.97, "z": 1265.0, "name": "White Sand", "cost": 0}, {"origIdx": 2, "mapId": 19, "x": 1245.91, "y": 13.26, "z": 627.19, "name": "Willieoseu Central Beacon Mound", "cost": 0}]}, {"npcTypeId": 104, "name": "Town Scroll of Teleportation4", "faction": "Fury", "welcome": "Reikeuseu teleport scroll", "destinations": [{"origIdx": 0, "mapId": 2, "x": 1777.78, "y": 126.54, "z": 277.33, "name": "Suteron", "cost": 0}, {"origIdx": 1, "mapId": 2, "x": 1070.0, "y": 56.12, "z": 1048.0, "name": "Gliter", "cost": 0}, {"origIdx": 2, "mapId": 2, "x": 264.0, "y": 108.2, "z": 207.0, "name": "Aridon", "cost": 0}]}, {"npcTypeId": 105, "name": "Town Scroll of Teleportation5", "faction": "Fury", "welcome": "Keuraijen teleport scroll", "destinations": [{"origIdx": 0, "mapId": 20, "x": 1439.0, "y": 1.51, "z": 1005.0, "name": "Aumeros Amy Port", "cost": 0}, {"origIdx": 1, "mapId": 20, "x": 1431.0, "y": 16.09, "z": 1536.0, "name": "Aruma Vill", "cost": 0}, {"origIdx": 2, "mapId": 20, "x": 593.0, "y": 10.76, "z": 1067.0, "name": "Starfumos Vill", "cost": 0}]}, {"npcTypeId": 106, "name": "Town Scroll of Teleportation6", "faction": "Fury", "welcome": "Keuraijen teleport scroll", "destinations": [{"origIdx": 0, "mapId": 20, "x": 891.0, "y": 4.11, "z": 1561.0, "name": "Warune's Camp", "cost": 0}, {"origIdx": 1, "mapId": 20, "x": 764.0, "y": 3.63, "z": 485.0, "name": "Fotamion Watch Tower", "cost": 0}, {"origIdx": 2, "mapId": 20, "x": 717.0, "y": 24.04, "z": 1836.0, "name": "Meteora north Port", "cost": 0}]}, {"npcTypeId": 107, "name": "Gatekeeper #107", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 108, "name": "Gatekeeper #108", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 109, "name": "Gatekeeper #109", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 110, "name": "Gatekeeper #110", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 111, "name": "Town Teleportation Scroll11", "faction": "Fury", "welcome": "Pantanasa teleportation scroll.", "destinations": [{"origIdx": 0, "mapId": 75, "x": 1841.7, "y": 2.65, "z": 1817.0, "name": "Croud Port", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 112, "name": "Town Teleportation Scroll12", "faction": 5, "welcome": "Theodores teleportation scroll.", "destinations": [{"origIdx": 0, "mapId": 76, "x": 1876.27, "y": 3.26, "z": 168.68, "name": "Kerry Coast", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}, {"npcTypeId": 113, "name": "Gatekeeper #113", "faction": "Any", "welcome": "", "destinations": [{"origIdx": 0, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 1, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}, {"origIdx": 2, "mapId": 0, "x": 0.0, "y": 0.0, "z": 0.0, "name": "Mapa 0", "cost": 0}]}];

export const GATEKEEPERS_BY_ID: Record<number, GateKeeperRecord> = Object.fromEntries(
  GATEKEEPER_LIST.map((g) => [g.npcTypeId, g])
);

export const GATEKEEPERS_BY_NAME: Record<string, GateKeeperRecord> = Object.fromEntries(
  GATEKEEPER_LIST.map((g) => [g.name.toLowerCase(), g])
);

export const BLACKSMITH_TYPE_IDS = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61]);
export const WAREHOUSE_TYPE_IDS = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42]);
export const BLACKSMITH_NAMES = new Set<string>(["alicia lopez", "arnold quick", "barren deiatt", "barsha derkan", "batou", "beard goodman", "bill maynard", "billy mcgraw", "bob strayer", "brad stone", "cartion", "claude", "cruso", "dertin", "diet weber", "dober dwellon", "doltin coper", "dugon hisuren", "duin silverhawk", "duke dephill", "dulce manches", "elen supilia", "eris maton", "ferrum", "garenth", "gilbert", "gisto", "grena randolph", "hasha derkan", "hetin", "jyurable", "kanon kursan", "karl bierhawk", "karna kiesto", "kursha derkan", "lavenne watersaga", "luisan xiphos", "mabel kuper", "marco", "martelo", "mette klum", "mori durgrihen", "munrahd hakel", "mutto", "narda watersaga", "nor randolph", "palchion", "pollekum", "rio grasys", "ru randolph", "samuel", "sihali xeron", "siren dearna", "smitt larsen", "steve chaser", "tollai rolland", "toni kitten", "treber macerister", "wein rigal", "wusha derkan", "yaadin"]);
export const WAREHOUSE_NAMES = new Set<string>(["0.000000", "agatha hill", "amelie benet", "astin", "bellus mordic", "bestia", "cheek chaser", "ciel goldihen", "dana druimos", "donne straider", "donuk", "ellda rwena", "elna rodell", "erina probicio", "evan cruser", "feite windsaga", "fortika", "genicon greenstick", "hakei", "huan canto", "ian diero", "jud leopold", "kara pruieren", "keidline kind", "marie jernes", "nasia zernes", "nebes plapen", "norman diero", "robin goodfellow", "shed jei", "stera hisuren", "tererr", "vanity arien", "vesto oren", "vikus loen", "watson orpheris", "yoanna diero", "zmeya"]);

export const EXTRA_SHAIYA_MAPS: ShaiyaMapConfig[] = [
  {
    "id": 3,
    "name": "Casa de Kalamus 1F",
    "region": "Mazmorra · D-Water",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "30 – 45",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_3_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_3_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m3_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Casa de Kalamus 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m3_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 5,
    "name": "Santuario de Paros",
    "region": "Mazmorra de Inicio · Luz",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "10 – 22",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_5_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_5_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m5_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario de Paros hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m5_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 6,
    "name": "Mazmorra Fedion",
    "region": "Mazmorra Media · Luz",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "22 – 35",
    "mapSize": 290,
    "hHalf": 145.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -31.9,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_6_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -60.9,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_6_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 50.8,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m6_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -46.4,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Mazmorra Fedion hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m6_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -46.4,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 7,
    "name": "Caverna Elemento Fuego",
    "region": "Mazmorra Elemental",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "35 – 50",
    "mapSize": 164,
    "hHalf": 82.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -18.0,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_7_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -34.4,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_7_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 28.7,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m7_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -26.2,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caverna Elemento Fuego hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m7_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -26.2,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 8,
    "name": "Caverna Elemento Tierra",
    "region": "Mazmorra Elemental",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "35 – 50",
    "mapSize": 290,
    "hHalf": 145.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -31.9,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_8_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -60.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_8_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 50.8,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m8_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -46.4,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caverna Elemento Tierra hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m8_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -46.4,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 9,
    "name": "Calabozo de Cloron 1F",
    "region": "Mazmorra Luz · Adellia",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "35 – 48",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_9_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_9_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m9_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Calabozo de Cloron 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m9_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 10,
    "name": "Calabozo de Cloron 2F",
    "region": "Mazmorra Luz · Adellia",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "45 – 58",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_10_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_10_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m10_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Calabozo de Cloron 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m10_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 11,
    "name": "Calabozo de Cloron 3F",
    "region": "Cámara del Dragón Cloron",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "55 – 65",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_11_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_11_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m11_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Calabozo de Cloron 3F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m11_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 12,
    "name": "Ruinas de Cornwell 1F",
    "region": "Mazmorra Luz · Erina",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "10 – 20",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_12_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_12_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m12_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Ruinas de Cornwell 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m12_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 13,
    "name": "Caverna de Argon 1F",
    "region": "Mazmorra Furia · Reikeuseu",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "10 – 20",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_13_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_13_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m13_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caverna de Argon 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m13_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 14,
    "name": "Santuario de Maitreya 1F",
    "region": "Mazmorra · Willieoseu",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "20 – 32",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_14_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_14_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m14_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario de Maitreya 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m14_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 15,
    "name": "Santuario de Maitreya 2F",
    "region": "Mazmorra Profunda · Willieoseu",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "28 – 38",
    "mapSize": 208,
    "hHalf": 104.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -22.9,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_15_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -43.7,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_15_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 36.4,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m15_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -33.3,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario de Maitreya 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m15_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -33.3,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 16,
    "name": "Ruinas de Aidion Neckria 1F",
    "region": "Mazmorra · Keuraijen",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "20 – 32",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_16_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_16_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m16_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Ruinas de Aidion Neckria 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m16_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 17,
    "name": "Ruinas de Aidion Neckria 2F",
    "region": "Mazmorra Profunda · Keuraijen",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "28 – 38",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_17_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_17_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m17_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Ruinas de Aidion Neckria 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m17_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 21,
    "name": "Guarida de Fantasma",
    "region": "Mazmorra · Adeurian",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "35 – 48",
    "mapSize": 148,
    "hHalf": 74.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -16.3,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_21_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -31.1,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_21_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m21_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Guarida de Fantasma hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m21_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 22,
    "name": "Guarida de Fantasma 2F",
    "region": "Mazmorra Profunda · Adeurian",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "45 – 58",
    "mapSize": 190,
    "hHalf": 95.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -20.9,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_22_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -39.9,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_22_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m22_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.4,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Guarida de Fantasma 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m22_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.4,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 23,
    "name": "Guarida de Fantasma 3F",
    "region": "Cámara de Fantasma",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "55 – 65",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_23_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_23_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m23_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Guarida de Fantasma 3F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m23_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 24,
    "name": "Cámara de Etain",
    "region": "Santuario Sagrado",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "50 – 65",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_24_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_24_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m24_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cámara de Etain hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m24_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 26,
    "name": "Mina de Rapioru",
    "region": "Mazmorra Subterránea",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "40 – 55",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_26_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_26_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m26_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Mina de Rapioru hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m26_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 27,
    "name": "Templo de Pasion",
    "region": "Mazmorra de Gremio",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "45 – 60",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_27_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_27_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m27_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Templo de Pasion hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m27_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 31,
    "name": "Laberinto de Ruber",
    "region": "Mazmorra · Cantabilian",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "25 – 35",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_31_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_31_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m31_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Laberinto de Ruber hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m31_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 32,
    "name": "Laberinto de Ruber 2F",
    "region": "Mazmorra Profunda · Cantabilian",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "30 – 42",
    "mapSize": 148,
    "hHalf": 74.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -16.3,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_32_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -31.1,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_32_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m32_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Laberinto de Ruber 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m32_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 33,
    "name": "Altar de Caelum",
    "region": "Santuario Celestial",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "50 – 65",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_33_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_33_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m33_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Altar de Caelum hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m33_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 34,
    "name": "Jardín de la Diosa (Etain)",
    "region": "Santuario Celestial · Jardín de la Diosa",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 206,
    "hHalf": 103.0,
    "fogColor": [
      0.22,
      0.34,
      0.30
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -22.7,
    "wpLight": [
      48,
      36
    ],
    "wpDark": [
      48,
      36
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_34_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -43.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_34_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 36.0,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m34_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -33.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Jardín de Etain hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m34_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -33.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 37,
    "name": "Rastros de Asmodeo",
    "region": "Mazmorra Antigua",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "45 – 60",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_37_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_37_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m37_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Rastros de Asmodeo hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m37_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 38,
    "name": "Caverna de Hielo",
    "region": "Mazmorra Glacial",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "45 – 60",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_38_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_38_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m38_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caverna de Hielo hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m38_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 48,
    "name": "Sala de Gremio (Luz)",
    "region": "Sede de Gremio · Apulune",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "Gremio",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_48_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_48_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m48_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Sala de Gremio (Luz) hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m48_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 49,
    "name": "Sala de Gremio (Furia)",
    "region": "Sede de Gremio · Iris",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "Gremio",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_49_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_49_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m49_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Sala de Gremio (Furia) hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m49_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 53,
    "name": "Pista de Eventos Especial",
    "region": "Coliseo Especial",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "Eventos",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_53_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_53_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m53_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Pista de Eventos Especial hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m53_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 55,
    "name": "Cripta de Dioses 1F",
    "region": "Mazmorra de Jefe",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_55_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_55_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m55_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cripta de Dioses 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m55_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 56,
    "name": "Cripta de Dioses 2F",
    "region": "Mazmorra de Jefe",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "60 – 75",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_56_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_56_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m56_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cripta de Dioses 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m56_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 57,
    "name": "Cripta de Dioses 3F",
    "region": "Cámara del Jefe Final",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 328,
    "hHalf": 164.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -36.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_57_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -68.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_57_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 57.4,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m57_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -52.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cripta de Dioses 3F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m57_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -52.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 59,
    "name": "Salón de Bodas (Luz)",
    "region": "Salón Ceremonial · Alianza de la Luz",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "Social",
    "mapSize": 96,
    "hHalf": 48.0,
    "fogColor": [
      0.24,
      0.21,
      0.22
    ],
    "bgm": "wedding",
    "spawnX": 0.0,
    "spawnZ": -20.0,
    "wpLight": [
      30,
      40
    ],
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_59_apu",
        "name": "Portal a Apulune (Capital Luz)",
        "region": "Capital Alianza de la Luz",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -32.0,
        "destMapId": 35,
        "destX": 78.0,
        "destZ": -252.0,
        "description": "Regresa hacia la capital de Apulune."
      },
      {
        "id": "p_59_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": -14.0,
        "z": -28.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_59_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 14.0,
        "z": -28.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m59_npc_gk",
        "name": "Yoanna House",
        "title": "[GateKeeper · Salón de Bodas]",
        "modelUrl": "/shaiya/npc_NPC_Ashilry_001.bin",
        "x": 5.5,
        "z": -24.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 17,
        "greeting": "Bienvenida al Salón de Bodas. Puedo devolverte a Apulune, Erina o Mercado Negro."
      },
      {
        "id": "m59_npc_mer",
        "name": "Mercader Ceremonial",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -24.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Suministros y recuerdos ceremoniales listos para la celebración."
      }
    ]
  },
  {
    "id": 61,
    "name": "Salón de Bodas (Furia)",
    "region": "Salón Ceremonial · Unión de la Furia",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "Social",
    "mapSize": 96,
    "hHalf": 48.0,
    "fogColor": [
      0.24,
      0.2,
      0.23
    ],
    "bgm": "wedding",
    "spawnX": 0.0,
    "spawnZ": -20.0,
    "wpLight": null,
    "wpDark": [
      54,
      58
    ],
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_61_iris",
        "name": "Portal a Iris (Capital Furia)",
        "region": "Capital Unión de la Furia",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -32.0,
        "destMapId": 36,
        "destX": 23.0,
        "destZ": -182.0,
        "description": "Regresa hacia la capital de Iris."
      },
      {
        "id": "p_61_ret",
        "name": "Portal de Regreso a Reikeuseu",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": -14.0,
        "z": -28.0,
        "destMapId": 2,
        "destX": 64.4,
        "destZ": 18.5,
        "description": "Regresa de forma segura hacia Reikeuseu."
      },
      {
        "id": "p_61_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 14.0,
        "z": -28.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m61_npc_gk",
        "name": "Formica Ern",
        "title": "[GateKeeper · Salón de Bodas]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -24.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 13,
        "greeting": "Bienvenido al Salón de Bodas. Puedo trasladarte a Iris, Reikeuseu o Mercado Negro."
      },
      {
        "id": "m61_npc_mer",
        "name": "Mercader Ceremonial",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -24.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Suministros y recuerdos ceremoniales listos para la celebración."
      }
    ]
  },
  {
    "id": 62,
    "name": "Santuario de Dioses",
    "region": "Zona de Incursión",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "60 – 75",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_62_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_62_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m62_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario de Dioses hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m62_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 63,
    "name": "Prisión de Almas",
    "region": "Mazmorra Oscura",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_63_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_63_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m63_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Prisión de Almas hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m63_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 65,
    "name": "Caelum Sacra 1F",
    "region": "Santuario Celeste",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "60 – 75",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_65_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_65_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m65_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caelum Sacra 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m65_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 66,
    "name": "Caelum Sacra 2F",
    "region": "Cámara Celeste",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_66_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_66_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m66_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caelum Sacra 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m66_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 67,
    "name": "Caelum Greendieta",
    "region": "Cúpula de la Diosa",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "70 – 80",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_67_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_67_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m67_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caelum Greendieta hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m67_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 71,
    "name": "Templo de Fuego",
    "region": "Mazmorra de Valdemar",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_71_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_71_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m71_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Templo de Fuego hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m71_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 72,
    "name": "Templo de Sombras",
    "region": "Mazmorra de Palaion",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_72_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_72_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m72_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Templo de Sombras hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m72_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 74,
    "name": "Isla del Olvido",
    "region": "Zona PvP · Niveles 60–70",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 70 PvP",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_74_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_74_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m74_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Isla del Olvido hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m74_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 77,
    "name": "Santuario del Caos 1F",
    "region": "Mazmorra · Kanos",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 168,
    "hHalf": 84.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -18.5,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_77_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -35.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_77_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 29.4,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m77_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -26.9,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario del Caos 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m77_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -26.9,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 78,
    "name": "Santuario del Caos 2F",
    "region": "Mazmorra · Kanos",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "70 – 80",
    "mapSize": 288,
    "hHalf": 144.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -31.7,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_78_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -60.5,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_78_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 50.4,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m78_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -46.1,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario del Caos 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m78_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -46.1,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 79,
    "name": "Altar de Kanos",
    "region": "Cámara de Jefe · Kanos",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "70 – 80",
    "mapSize": 190,
    "hHalf": 95.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -20.9,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_79_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -39.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_79_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m79_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.4,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Altar de Kanos hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m79_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.4,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 80,
    "name": "Valle del Dragón",
    "region": "Zona de Incursión",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 75",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_80_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_80_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m80_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Valle del Dragón hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m80_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 81,
    "name": "Cañón de la Avaricia",
    "region": "Zona de Recursos",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "55 – 70",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_81_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_81_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m81_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cañón de la Avaricia hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m81_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 82,
    "name": "Ruinas de Cornwell 1F (Ext)",
    "region": "Mazmorra Luz",
    "faction": "light",
    "kind": "dungeon",
    "levelRange": "12 – 24",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_82_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_82_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m82_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Ruinas de Cornwell 1F (Ext) hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m82_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 84,
    "name": "Caverna de Argon 1F (Ext)",
    "region": "Mazmorra Furia",
    "faction": "fury",
    "kind": "dungeon",
    "levelRange": "12 – 24",
    "mapSize": 164,
    "hHalf": 82.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -18.0,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_84_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -34.4,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_84_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 28.7,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m84_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -26.2,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Caverna de Argon 1F (Ext) hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m84_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -26.2,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 86,
    "name": "Subterraneo Antiguo 1F",
    "region": "Mazmorra Antigua",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "50 – 65",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_86_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_86_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m86_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Subterraneo Antiguo 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m86_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 87,
    "name": "Subterraneo Antiguo 2F",
    "region": "Mazmorra Antigua",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "55 – 70",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_87_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_87_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m87_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Subterraneo Antiguo 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m87_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 88,
    "name": "Subterraneo Antiguo 3F",
    "region": "Mazmorra Antigua",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "60 – 75",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_88_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_88_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m88_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Subterraneo Antiguo 3F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m88_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 89,
    "name": "Cámara Real Antigua",
    "region": "Mazmorra de Jefe",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 228,
    "hHalf": 114.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -25.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_89_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -47.9,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_89_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 39.9,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m89_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -36.5,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Cámara Real Antigua hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m89_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -36.5,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 91,
    "name": "Coliseo de Duelo",
    "region": "Arena Privada",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "PvP",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_91_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_91_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m91_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Coliseo de Duelo hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m91_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 92,
    "name": "Dominio de Goblins",
    "region": "Zona Especial",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "45 – 60",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_92_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_92_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m92_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Dominio de Goblins hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m92_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 93,
    "name": "Islas de Mineral",
    "region": "Zona de Minería",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "30 – 60",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_93_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_93_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m93_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Islas de Mineral hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m93_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 94,
    "name": "Enclave de Hadas",
    "region": "Bosque Místico",
    "faction": "light",
    "kind": "field",
    "levelRange": "40 – 60",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.29,
      0.45,
      0.62
    ],
    "bgm": "light",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_94_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_94_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m94_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Enclave de Hadas hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m94_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 95,
    "name": "Valle de la Muerte",
    "region": "Tierra Oscura",
    "faction": "fury",
    "kind": "field",
    "levelRange": "40 – 60",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.27,
      0.3
    ],
    "bgm": "fury",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_95_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_95_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m95_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Valle de la Muerte hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m95_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 102,
    "name": "Tierras Altas de Arktuis",
    "region": "Reino de la Luz · Extensión",
    "faction": "light",
    "kind": "field",
    "levelRange": "20 – 40",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.29,
      0.45,
      0.62
    ],
    "bgm": "light",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_102_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_102_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m102_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Tierras Altas de Arktuis hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m102_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 103,
    "name": "Bosque de Keuraijen",
    "region": "Unión de la Furia · Extensión",
    "faction": "fury",
    "kind": "field",
    "levelRange": "20 – 40",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.27,
      0.3
    ],
    "bgm": "fury",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_103_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_103_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m103_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Bosque de Keuraijen hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m103_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 104,
    "name": "Planicie de Huigronn",
    "region": "Reino de la Luz · Bastión",
    "faction": "light",
    "kind": "field",
    "levelRange": "45 – 65",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.29,
      0.45,
      0.62
    ],
    "bgm": "light",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_104_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_104_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m104_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Planicie de Huigronn hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m104_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 105,
    "name": "Meseta de Pandorashis",
    "region": "Unión de la Furia · Bastión",
    "faction": "fury",
    "kind": "field",
    "levelRange": "45 – 65",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.27,
      0.3
    ],
    "bgm": "fury",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_105_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_105_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m105_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Meseta de Pandorashis hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m105_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 106,
    "name": "Templo Oculto 1F",
    "region": "Mazmorra Oculta",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "60 – 75",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_106_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_106_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m106_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Templo Oculto 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m106_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 107,
    "name": "Templo Oculto 2F",
    "region": "Mazmorra Oculta",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "65 – 80",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_107_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_107_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m107_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Templo Oculto 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m107_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 108,
    "name": "Frontera de Teos",
    "region": "Zona PvP Intermedia",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "40 – 60 PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_108_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_108_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m108_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Frontera de Teos hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m108_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 109,
    "name": "Stable Erde (Zona de Batalla)",
    "region": "Zona PvP Libre",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 80 PvP",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_109_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_109_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m109_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Stable Erde (Zona de Batalla) hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m109_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 117,
    "name": "Bóveda del Olimpo 1F",
    "region": "Mazmorra EP6",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "70 – 80",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_117_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_117_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m117_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Bóveda del Olimpo 1F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m117_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 118,
    "name": "Bóveda del Olimpo 2F",
    "region": "Mazmorra EP6",
    "faction": "dungeon",
    "kind": "dungeon",
    "levelRange": "70 – 80",
    "mapSize": 144,
    "hHalf": 72.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -15.8,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": true,
    "portals": [
      {
        "id": "p_118_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -30.2,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_118_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 25.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m118_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -23.0,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Bóveda del Olimpo 2F hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m118_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -23.0,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 127,
    "name": "Costa de Pantanassa",
    "region": "Tierra Élfica Exterior",
    "faction": "light",
    "kind": "field",
    "levelRange": "55 – 75",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.29,
      0.45,
      0.62
    ],
    "bgm": "light",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_127_ret",
        "name": "Portal de Regreso a Apulune",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 35,
        "destX": 85.1,
        "destZ": -276.5,
        "description": "Regresa de forma segura hacia Apulune."
      },
      {
        "id": "p_127_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m127_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Costa de Pantanassa hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m127_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 128,
    "name": "Desierto de Theodores",
    "region": "Tierra de Furia Exterior",
    "faction": "fury",
    "kind": "field",
    "levelRange": "55 – 75",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.38,
      0.27,
      0.3
    ],
    "bgm": "fury",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_128_ret",
        "name": "Portal de Regreso a Iris",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 36,
        "destX": 20.2,
        "destZ": -184.9,
        "description": "Regresa de forma segura hacia Iris."
      },
      {
        "id": "p_128_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m128_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Desierto de Theodores hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m128_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 129,
    "name": "Islas de Teos",
    "region": "Archipiélago Libre",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "60 – 80",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_129_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_129_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m129_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Islas de Teos hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m129_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 200,
    "name": "Instancia de Guerra",
    "region": "Campo Instanciado",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "PvP",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_200_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_200_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m200_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Instancia de Guerra hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m200_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 201,
    "name": "Arena de Prueba",
    "region": "Instancia Especial",
    "faction": "neutral",
    "kind": "dungeon",
    "levelRange": "Evento",
    "mapSize": 192,
    "hHalf": 96.0,
    "fogColor": [
      0.11,
      0.11,
      0.16
    ],
    "bgm": "dungeon",
    "spawnX": 0.0,
    "spawnZ": -21.1,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_201_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -40.3,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_201_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 33.6,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m201_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -30.7,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Arena de Prueba hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m201_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -30.7,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  },
  {
    "id": 203,
    "name": "Santuario Neutral",
    "region": "Zona Segura Central",
    "faction": "neutral",
    "kind": "field",
    "levelRange": "1 – 80",
    "mapSize": 1024,
    "hHalf": 512.0,
    "fogColor": [
      0.34,
      0.42,
      0.48
    ],
    "bgm": "pvp",
    "spawnX": 0.0,
    "spawnZ": -112.6,
    "wpLight": null,
    "wpDark": null,
    "hasMinimapPng": false,
    "portals": [
      {
        "id": "p_203_ret",
        "name": "Portal de Regreso a Erina (Bosque Ráfaga)",
        "region": "Retorno Seguro",
        "levelRange": "Ciudad",
        "x": 0.0,
        "z": -215.0,
        "destMapId": 1,
        "destX": -191.0,
        "destZ": 514.0,
        "description": "Regresa de forma segura hacia Erina (Bosque Ráfaga)."
      },
      {
        "id": "p_203_bm",
        "name": "Portal a Mercado Negro (Bóveda)",
        "region": "Salón Comercial · Mapa 42",
        "levelRange": "Segura",
        "x": 179.2,
        "z": 0.0,
        "destMapId": 42,
        "destX": -22.2,
        "destZ": 9.9,
        "description": "Viaje directo al Mercado Negro / Bóveda de Casa de Subasta de Gremio (Mapa 42)."
      }
    ],
    "npcs": [
      {
        "id": "m203_npc_gk",
        "name": "Tellonia Druimos",
        "title": "[Guía de Viajes]",
        "modelUrl": "/shaiya/npc_MPC_hu_old1.bin",
        "x": 5.5,
        "z": -163.8,
        "facing": 0.4,
        "scale": 1.0,
        "role": "guide",
        "npcType": 2,
        "npcTypeId": 21,
        "greeting": "Puedo trasladarte desde Santuario Neutral hacia las capitales o al Mercado Negro (Mapa 42)."
      },
      {
        "id": "m203_npc_mer",
        "name": "Mercader Errante",
        "title": "[Provisiones]",
        "modelUrl": "/shaiya/npc_NPC_Armsm_002.bin",
        "x": -6.0,
        "z": -163.8,
        "facing": 5.8,
        "scale": 1.0,
        "role": "merchant",
        "npcType": 1,
        "npcTypeId": 1,
        "greeting": "Pociones y equipo listos para tu expedición."
      }
    ]
  }
];

export function findGateKeeper(npcTypeId?: number, name?: string): GateKeeperRecord | undefined {
  if (typeof npcTypeId === 'number' && GATEKEEPERS_BY_ID[npcTypeId]) return GATEKEEPERS_BY_ID[npcTypeId];
  if (name) return GATEKEEPERS_BY_NAME[name.trim().toLowerCase()];
  return undefined;
}
