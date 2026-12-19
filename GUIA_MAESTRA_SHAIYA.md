# Guía Maestra y Auditoría del Cliente Shaiya JeClan Mobile

Este documento concentra la arquitectura completa, el **inventario real de archivos de Shaiya PC en Google Drive**, los **formatos binarios descifrados del motor original** (`DUN1`, `OBJ2`, `.dg`, `.SMOD`, `.wld`, `.EFT`, `.tga`, `.SData`), la matriz completa de **audio por zona**, y la hoja de ruta técnica para mantener el cliente móvil/web 100% alineado con Shaiya PC (`ps_game.exe`).

---

## 1. Arquitectura y Módulos Principales

- **Motor 3D (`src/game/ShaiyaWorldCanvas.tsx` + `src/shaiya/*`)**:
  - Terrenos de altura con 8 capas STX1 (`terrainLoader.ts`), mazmorras interiores `DUN1` con triángulos de colisión e iluminación por vértice (`dungeonLoader.ts`), instancias de objetos/props `OBJ2` (`objectLoader.ts`), efectos espaciales y partículas `.EFT` (`effectLoader.ts`, `eftLoader.ts`), personajes `.CHR` y armaduras `.3DC` (`chrLoader.ts`), cosméticos 3D y trajes `.GLB` con agarre anatómico (`cosmetics3d.ts`, `glbCostumeLoader.ts`).
- **Combate Cuerpo a Cuerpo Sincronizado (`ShaiyaWorldCanvas.tsx`)**:
  - Rango de contacto real (`effectiveRange` en mobs y `maxRange` en PvP ajustados a distancia física real del modelo y escala), paso de aproximación ajustado (`0.68` del rango efectivo) y cola `pendingMeleeHits` (`140 ms` de retardo sincronizado al punto de impacto del golpe).
- **Red Dual Autorizada (`server.ts`, `src/net/shaiyaClient.ts`, `src/net/pvpClient.ts`)**:
  - Modo Online compatible con `ps_game.exe` Ep.5/Ep.6 (`0x020B` -> `0x0201` Estado 4 -> `0x0303` / `0x0501`, duelos, alianza/party, susurros EP4/EP5).
  - Modo Local independiente para pruebas o juego sin servidor.
- **Audio Espacial y BGM (`src/audio/sfx.ts`)**:
  - Separación estricta de efectos: curación (`ef_dmg_heal01.ogg`), bendición divina (`ui_etainbless01.ogg`), pociones (`ch_potion01.ogg`) y compras en tienda/mall (`ui_pay001.ogg`).
  - Mutado automático de viento/pájaros exteriores dentro de mazmorras y enrutamiento dinámico de BGM en todos los mapas.

---

## 2. Inventario Auditado del Cliente PC en Google Drive

Carpeta raíz `data` verificada (`1r94vbWCWMxUm9URvJWuB59WfKTV-OcVm`):

| Carpeta Drive | Contenido Auditado | Estado en Cliente Web/Móvil |
| :--- | :--- | :--- |
| **`world/`** | **108 archivos `.wld`** + `.dg` (mazmorras), `.svmap` y `.tga` de mapas (`EV_wedding.dg`, `59.wld`, `42.wld`, `1.wld`, `2.wld`, `35.wld`, `36.wld`, etc.) | Terrenos reales `terrain_*.bin`, mazmorras `DUN1` (`dungeon_*.bin`) y props `OBJ2` (`objects2_*.bin`). Mapas 59 y 61 actualizados al **Salón de Bodas** completo |
| **`Entity/Building`, `Tree`, `Grass`, `Texture`** | Modelos estáticos **`.SMOD`** y texturas **`.dds`** (incluidos los 34 `.SMOD` y 65 `.dds` ceremoniales de `59.wld` + `EV_wedding.dg`) | Compilados en `OBJ2`/`DUN1` con texturas nativas `512x512` / `256x256` y máscara alfa `RGBA4444` (`fmt=1`) |
| **`interface/MiniMap`** | **195** archivos de minimapa/mapa mundial (97 `.tga` directos: **19 campos `0x08`** y **78 mazmorras `0x00`**) | Extraídos los 97 minimapas reales a `public/shaiya/minimaps/{id}.png` con orientación matemática verificada (`0x00` `vflip` vertical, `0x08` sin volteo) e indexados en `src/shaiya/realMinimaps.ts` |
| **`Sound/` & `Sound/Music/`** | Efectos `.wav` (`ef_dmg_heal01.wav`, `ch_potion01.wav`, `ui_etainbless01.wav`, `ui_pay001.wav`, etc.) + **54 pistas `.wav` en `Music/`** (`bgm_wedding`, `bgm_town01..09`, `BGM_deatheatertown`, `bgm_begin01`, `bgm_dung01..03`, etc.) | Transcodificados con `ffmpeg` (`libvorbis -q:a 2/-q:a 3`) a `public/shaiya/sound/fx/` y `public/shaiya/sound/music/*.ogg` |
| **`Monster/`, `Npc/`, `Character/`, `Effect/`, `Item/`** | Modelos `.3DC`/`.3DO`/`.ANI`/`.MON`/`.NPC`, partículas `.EFT`, hojas de iconos `.dds` | Cargados como binarios `.bin` en `public/shaiya/` (`character_*.bin`, `mob_*.bin`, `npc_*.bin`, `pet_*.bin`, `wings_*.bin`, `eft_fx.bin`) |
| **`.SData` (`NpcSkill.SData`, `Item.SData`, `Monster.SData`)** | Tablas binarias cifradas/empaquetadas del cliente PC | Tablas curadas y sincronizadas en `productListCatalog.ts`, `npcPortalData.ts`, `gatekeeperData.ts`, `mob_table.txt` |

---

## 3. Especificación de Formatos Binarios Descifrados

### A. `.dg` (Shaiya Dungeon) -> `DUN1` (`public/shaiya/dungeon_{id}.bin`)
- **`.dg` original**:
  - `bmin` (`3 floats`), `bmax` (`3 floats`), `ntex` (`int32`).
  - `ntex` nombres de textura de longitud fija **256 bytes** (`latin1`, terminados en `\0`, originalmente con extensión `.tga` mapeada a `.dds` en disco).
  - Geometría por textura + árbol octree de colisión.
  - **Centrado**: El origen Three.js se centra restando `(cx, 0, cz) = ((bmin.x + bmax.x) * 0.5, 0, (bmin.z + bmax.z) * 0.5)` (`EV_wedding.dg`: `cx = 26.681320`, `cz = 35.071976`).
- **`DUN1` empaquetado**:
  - Cabecera: `b'DUN1'` (`4B`) + `bmin (3f)` + `bmax (3f)` + `nt (i32)` (offset `28`).
  - `nt` texturas (`fmt u8`: `0 = RGB565`, `1 = RGBA4444` para transparencia cutout `(r4<<12)|(g4<<8)|(b4<<4)|a4`, `255 = vacía`; `pad 0`; `w u16`; `h u16`; `w*h*2 B LE`). En **Salón de Bodas (59 y 61)** se mantienen a **`512x512`** las fachadas principales y vitrales (`EV_wedding_big_frontwall`, `EV_wedding_front_sidewall`, `B7_glassA`), **`256x256`** el resto y **`fmt=1`** para barandillas, flores y adornos transparentes.
  - `nm (i32)` sub-mallas: `(texIdx, nv, ni)`, vértices de `36 B` (`pos 3f, norm 3f, uv 2f, bgra 4u8`), índices `ni * uint16`.
  - `nc (i32)` triángulos de colisión: `36 B` cada uno (`3 vértices * 3f`). (`EV_wedding.dg` = `2,307` triángulos).

### B. `.wld` + `.SMOD` -> `OBJ2` (`public/shaiya/objects2_{id}.bin`)
- **`59.wld` (Salón de Bodas)**:
  - Sección 1 (`offset 268`): `13` modelos Building/Interior (`143` instancias: sillas `EV_wedding_chair`, mesas `EV_wedding_table`, marcos/cuadros `wedding_photob01/02/09/10`, cortinas `EV_wedding_curtain*`, encajes `EV_wedding_lace*`, altar/globos `EV_wedding_object`).
  - Sección 2 (`offset 9324`): `1` modelo Tree (`4` instancias).
  - Sección 3 (`offset 9748`): `20` modelos Grass/Flora (`385` instancias).
  - Total: **34 modelos `.SMOD` y 532 instancias**, desplazadas por `(-26.681320, 0, -35.071976)` para encajar exacto dentro de `EV_wedding.dg`.
- **`.SMOD` original**:
  - `center(3f), radius(1f), bmin(3f), bmax(3f), nsub(i32)`. Por sub-malla: `tlen(i32), tname, nv(i32), nv*36B (pos 3f, norm 3f, diffuse u32, uv 2f), ntri(i32), ntri*6B`.
- **`OBJ2` empaquetado**:
  - `b'OBJ2'`, `nt(i32)`, `nt` texturas (`RGB565`/`RGBA4444`, con `512x512` en cuadros de boda y árboles principales), `nm(i32)` modelos (`radius f32, nsub i32`, vértices compactos de `20 B`: `pos 3f, norm 4*i8, uv 2*float16`), `numInst(i32)` instancias de `40 B` (`modelIdx, px, py, pz, fx, fy, fz, ux, uy, uz`).

### C. Regla de Orientación de Minimapas `.tga`
- **Campos (`pixel_descriptor == 0x08`, origen top-left, 19 mapas)**: NO requieren volteo vertical.
- **Mazmorras (`pixel_descriptor == 0x00`, origen bottom-left TGA, 78 mapas)**: Requieren `ffmpeg -vf vflip` para alinear el eje `Z` del mundo Three.js con el centro del widget minimapa y el Atlas Mundial.

---

## 4. Mapa de Audio y BGM por Zonas

| Mapa / Zona | ID | Pista BGM (`.ogg`) | Notas |
| :--- | :--- | :--- | :--- |
| **Erina (Pueblo / Castillo / Bosque)** | `1` | `bgm_town01` / `bgm_forest01` | Cambio automático por proximidad |
| **Reikeuseu (Pueblo / Campos Furia)** | `2` | `bgm_town03` / `bgm_begin01` | Pueblo central (`<88m` -> `bgm_town03`) |
| **Apulune / Iris / Mercado Negro** | `35` / `36` / `42` | `bgm_town01` / `bgm_town08` / `bgm_town02` | Ciudades capitales |
| **Salón de Bodas (Luz y Furia)** | `59` / `61` | `bgm_wedding` | Zona social pacífica (sin mobs hostiles ni aves) |
| **Jardín de la Diosa / Pantanassa / Theodores** | `34` / `75` / `76` | `bgm_goddess01` / `bgm_pantanassa` / `bgm_Theodores` | Pistas dedicadas de Ep.4/Ep.5 |
| **Fronteras PvP (Proelium / Cantabilian / D-Water)** | `18,102` / `30,103` / `0` | `bgm_frt01` / `bgm_frt02` / `bgm_battle02` | Ambientación de batalla |
| **Mazmorras / Caelum Chakra / Estadio Mundial** | `68` / `69` / `82` / resto | `Caelumchakra_1F` / `2F` / `BGM_WorldCupEvent` / `bgm_dung01..03` | Audio ambiente interior (viento y aves pausados) |

---

## 5. Hoja de Ruta y Fases de Implementación

### Fase 1: Protocolo `ps_game.exe`, Animación y `.GLB` (Completada)
- Transición segura de zona `0x020B` -> `0x0201` Estado 4 -> `0x0303`/`0x0501`, soporte de duel/alianza/susurro EP4/EP5.
- Postura anatómica de piernas en monturas (`VIDL`/`VRUN`) y cierre automático de dedos + ajuste de empuñadura en `.GLB`.

### Fase 2: Salón de Bodas HD, Minimapas Reales, Combate Melee y Audio por Zonas (Completada)
- Texturas nativas HD + cutout alfa `RGBA4444` en `dungeon_59.bin`/`61.bin` y los **532 objetos interiores** (`objects2_59.bin`/`61.bin`).
- Despliegue y orientación verificada de los **88 minimapas numéricos reales** en campos y mazmorras (`src/shaiya/realMinimaps.ts`), conservando intactos los shaders/texturas de terreno (`requestedId`).
- Sincronización visual y rango real de impacto melee (`pendingMeleeHits` + `0.68` step).
- Conversión e integración de 32 pistas BGM/ambiente y separación de `playHeal` / `playGoddessBlessing` / `playPotion` / `playPurchase`.

### Fase 3: Economía Avanzada, Subastas e Incursiones (Próxima Fase)
- Sincronización completa de tablón de Casa de Subastas (Mapa 42), enlaces Lapis/Lapisia y eventos de jefe mundial cronometrados.
