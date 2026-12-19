# Registro Técnico Completo, Guía de Reconstrucción y Diagnóstico — Shaiya JeClan Mobile

Este documento contiene el **historial completo desde el primer día hasta hoy**:
1. **Guía detallada de cada cambio solicitado e implementado** (qué se pidió, cómo se diseñó exactamente y en qué archivos/funciones/tipos se aplicó, para poder reconstruir o editar la app en cualquier momento).
2. **Fix de la postura de piernas al montar (personajes nativos y `.GLB`)**.
3. **Diagnóstico exacto de la pérdida de archivos/texturas tras el fallo del entorno y su restauración**.
4. **Comandos de compilación Web + APK Android**.

---

## Parte 1 — Todos los cambios implementados desde el Día 1 (cómo se hicieron y dónde están)

### Cambio 1 — Importación base del cliente MMO desde GitHub
- **Origen**: `https://github.com/nucontteazamaria-bot/shaiya-jeclan-mobile.git`.
- **Arquitectura importada**:
  - Frontend React + TypeScript + Vite (`src/App.tsx`, `src/main.tsx`, `src/index.css`), motor 3D Three.js (`src/game/ShaiyaWorldCanvas.tsx`), cargadores binarios Shaiya (`src/shaiya/chrLoader.ts`, `terrainLoader.ts`, `objectLoader.ts`, `dungeonLoader.ts`, `effectLoader.ts`, `spawnLoader.ts`, `cosmetics3d.ts`, `cosmeticsCatalog.ts`, `glbCostumeLoader.ts`, `glbCostumeStore.ts`, `iconSheets.ts`, `worldCatalogData.ts`, `npcPortalData.ts`, `gatekeeperData.ts`, `productListCatalog.ts`).
  - Red y audio (`src/net/shaiyaClient.ts`, `shaiyaConfig.ts`, `shaiyaCrypto.ts`, `shaiyaLog.ts`, `shaiyaTransport.ts`, `pvpClient.ts`, `src/audio/sfx.ts`).
  - Interfaz (`src/components/*`: `StartupScreens.tsx`, `PlayerHudFrame.tsx`, `HudStatusBars.tsx`, `SkillHotbar.tsx`, `BottomMenuDock.tsx`, `ChatPanel.tsx`, `MinimapWidget.tsx`, `TouchOverlay.tsx`, `GameWindows.tsx`, `NpcPortalModals.tsx`, `CharacterPedestalPreview.tsx`, `PWAInstallButton.tsx`).
  - Backend Express + WebSocket (`server.ts`) y empaquetado Android Capacitor (`android/`, `capacitor.config.ts`, `.github/workflows/android-apk.yml`).

---

### Cambio 2 — Ajuste en vivo de Armas, Escudo, Alas, Luz Facial, Brillo/Contraste/Saturación/Color para `.GLB` + Botones `Walk` / `Run` encima del chat

#### A. Ajuste en vivo de equipo y estética `.GLB`
- **Archivo de tipos (`src/types/shaiya.ts`)**:
  - Se amplió la interfaz `CustomGlbCostumeMeta` con los campos persistentes:
    - **Arma**: `weaponOffsetX`, `weaponOffsetY`, `weaponOffsetZ`, `weaponRotX`, `weaponRotY`, `weaponRotZ`, `weaponScale`, `swapWeaponHand`.
    - **Escudo**: `shieldOffsetX`, `shieldOffsetY`, `shieldOffsetZ`, `shieldRotX`, `shieldRotY`, `shieldRotZ`, `shieldScale`, `swapShieldHand`.
    - **Alas**: `wingsOffsetX`, `wingsOffsetY`, `wingsOffsetZ`, `wingsRotX`, `wingsRotY`, `wingsRotZ`, `wingsScale`.
    - **Luz facial del personaje `.GLB`**: `faceLightIntensity`, `faceLightY`, `faceLightZ`.
    - **Corrección de color/imagen del `.GLB`**: `glbBrightness`, `glbContrast`, `glbSaturation`, `glbColorHex`.
- **Persistencia local (`src/shaiya/glbCostumeStore.ts`)**:
  - En `saveCustomGlbFile(file)` se inicializan todos estos campos con sus valores neutros y `updateCustomGlbMeta(id, patch)` los actualiza en IndexedDB (`shaiya_custom_glb_costumes_v1` -> object store `costumes`).
- **Motor 3D `.GLB` y `.CHR` (`src/shaiya/glbCostumeLoader.ts` y `src/shaiya/chrLoader.ts`)**:
  - En `GlbCostumeInstance.syncAttachedEquipment(chrEntity, meta)`:
    - Calcula la matriz base de mano desde `chrEntity.computeEquippedBaseMatrix(...)` usando `resolveGlbHandPosChr(targetBoneIdx)` para alinear el arma/escudo al hueso de mano real del `.GLB`.
    - Aplica las matrices de usuario (`weaponOffsetX/Y/Z`, `weaponRotX/Y/Z`, `weaponScale`, `swapWeaponHand`, `shieldOffsetX/Y/Z`, `shieldRotX/Y/Z`, `shieldScale`, `swapShieldHand`) en tiempo real.
  - En `GlbCostumeInstance.syncVisualLighting(chrEntity, meta)`:
    - Añade un `THREE.PointLight` (`faceLight`) ligado al grupo del `.GLB` y ubicado delante del hueso `head` (`headBoneIdx`, con desplazamientos `faceLightY`, `faceLightZ`, `faceLightIntensity * 1.65`).
    - Inyecta `uGlbBrightness`, `uGlbContrast`, `uGlbSaturation`, `uGlbColor` en `adaptMaterialForShaiya()` mediante `onBeforeCompile` sobre el fragment shader `#include <colorspace_fragment>` para ajustar brillo, contraste, saturación y tinte sin recompilar el material.
    - Si `hideHead === false` (cara original visible), replica la luz facial y grading en los materiales de cabeza (`chrEntity.setHeadVisualAdjust(...)` en `chrLoader.ts`, shader `SKIN_FRAG`).
- **Alas (`src/shaiya/cosmetics3d.ts`, `src/game/ShaiyaWorldCanvas.tsx`, `src/components/CharacterPedestalPreview.tsx`)**:
  - `applyWingsAttachmentTransform({ characterEntity, wingsEntity, wingsSpec, customGlb })` toma `chestBackAnchor` del personaje y aplica en vivo `wingsOffsetX/Y/Z`, `wingsRotX/Y/Z` y `wingsScale` tanto en el mundo 3D como en el pedestal de vista previa.
- **Interfaz de usuario en vivo (`src/components/GameWindows.tsx`)**:
  - Dentro de la pestaña de **Trajes `.GLB`** (Mall / Cosméticos), al seleccionar un `.GLB` activo aparecen secciones interactivas con sliders/botones +/- y **presets rápidos** para:
    - **Cuerpo / Pose `.GLB`** (escala, altura Y, rotación Y, `hideBaseArmor`, `hideHead`, **Restablecer**).
    - **Arma** (pos X/Y/Z, rot X/Y/Z, escala, botón intercambiar mano).
    - **Escudo** (pos X/Y/Z, rot X/Y/Z, escala, botón intercambiar mano `swapShieldHand`).
    - **Alas** (pos X/Y/Z, rot X/Y/Z, escala).
    - **Luz facial, Brillo, Contraste, Saturación y Color** (presets predefinidos + controles individuales `faceLightIntensity`, `faceLightY`, `faceLightZ`, `glbBrightness`, `glbContrast`, `glbSaturation`, selector hex `glbColorHex`).

#### B. Botones `Walk` y `Run` encima del chat + cámara libre 360°
- **Tipos (`src/types/shaiya.ts`)**: `AutoMoveMode = 'none' | 'walk' | 'run'`.
- **Estado y callbacks (`src/App.tsx`)**:
  - Estado `autoMoveMode` conectado al canvas (`ShaiyaWorldCanvas`) y a la barra sobre el chat (`ChatPanel`).
  - `onToggleAutoMove('walk' | 'run')`: activa/desactiva el modo o cambia entre caminar y correr; los controles táctiles manuales mantienen o cancelan limpiamente según corresponda.
- **UI encima del chat (`src/components/ChatPanel.tsx`)**:
  - Componente `AutoMoveBar` renderizado directamente sobre el panel de chat (tanto en versión móvil como escritorio), con botones **`Walk`** y **`Run`** resaltados cuando están activos.
- **Física y cámara (`src/game/ShaiyaWorldCanvas.tsx`)**:
  - En el bucle principal (`animate()`), cuando `activeAutoMove !== 'none'` el personaje avanza automáticamente hacia su dirección frontal (`playerYaw`) a velocidad reducida en `'walk'` (~`0.42x`) o normal en `'run'`, mientras el arrastre táctil de pantalla (`camYaw` / `camPitch`) permanece 100% libre para orbitar la cámara **360°** alrededor del personaje en movimiento.

---

### Cambio 3 — Multijugador: Visibilidad de jugadores, Party (Grupo) y Batalla/Duelo (PvP)
- **Servidor WebSocket (`server.ts`)**:
  - Gestión completa en tiempo real por mapa (`pvpPlayers`, `socketToPlayerId`, `broadcastMap`, `toPublicPlayer`):
    - Al recibir `join`, envía la lista de jugadores presentes en el mapa (`map_snapshot`) y difunde `player_joined` al resto; reenvía actualizaciones frecuentes de posición, yaw, animación (`anim`), apariencia completa (`appearance`, montura, alas, arma, etc.), HP/MP/SP y estado de muerte (`player_state` / `player_update`).
    - **Sistema de Grupo (Party)**: estructuras `ServerParty`, `ServerPendingPartyInvite` y handlers para `party_invite`, `party_response`, `party_leave`, `party_kick`, `party_chat`, emitiendo `party_invite`, `party_state` (con HP/nivel/clase/líder sincronizados vía `buildPartyPayload` y `broadcastPartyState`) y `party_error`.
    - **Sistema de Duelo / PvP**: estructuras `ServerPendingInvite`, `ServerActiveDuel`, countdown, `duel_invite`, `duel_response`, `duel_forfeit`, ataque/daño validado en servidor (`pvp_attack` / `duel_damage` / `duel_end`) y restauración automática de duelistas al finalizar (`2400 ms`).
- **Cliente de red (`src/net/pvpClient.ts` y `src/types/pvp.ts`)**:
  - Métodos públicos `sendPartyInvite`, `sendPartyResponse`, `sendPartyLeave`, `sendPartyKick`, `sendPartyChat`, `sendDuelInvite`, `sendDuelResponse`, `sendDuelForfeit` y reenvío de estados/animaciones/apariencia.
- **Renderizado 3D de jugadores remotos e interacción UI (`src/game/ShaiyaWorldCanvas.tsx`, `src/App.tsx`, `src/components/PlayerHudFrame.tsx`, `src/components/GameWindows.tsx`)**:
  - Sincronización de entidades 3D de `remotePlayers` en `ShaiyaWorldCanvas.tsx` (carga del modelo `.CHR`, armadura, arma, escudo, alas, montura y selección por toque en pantalla o lista).
  - Ventanas y tarjetas en `App.tsx`: lista de jugadores en el mapa (`world.playersTitle`), botones **Invitar a Grupo** / **Retar a Duelo** al seleccionar un jugador en el HUD objetivo, modales entrantes de invitación a grupo y duelo, barra de grupo con miembros en vivo, y chat de grupo.

---

### Cambio 4 — Sistema Multiidioma Completo (Español / Inglés / Rumano)
- **Módulos creados (`src/i18n/`)**:
  - `src/i18n/types.ts`: define `AppLanguage = 'es' | 'en' | 'ro'`.
  - `src/i18n/I18nContext.tsx`: proveedor `I18nProvider` + hook `useI18n()` con persistencia en `localStorage` (`shaiya_language_v1`) y función `t(key, vars)` / `formatUiText(lang, key, vars)`.
  - `src/i18n/uiStrings.ts`: diccionario completo de claves de interfaz, menús, ventanas, combate, party, duelos, tienda/Mall, opciones y mensajes del sistema en **`es`**, **`en`** y **`ro`**.
  - `src/i18n/gameEntities.ts`: traductores dinámicos (`translateMapName`, `translateNpcName`, `translateMobName`, `translateQuestTitle`, `translateQuestDescription`, `translateItemName`, `translateSkillName`, etc.) para que nombres de mapas, NPCs, enemigos, misiones, habilidades y objetos se traduzcan al instante al cambiar idioma.
- **Integración global**:
  - Envuelve la app en `src/main.tsx` (`<I18nProvider>`).
  - Selector de idioma en la ventana de **Opciones** (`src/components/GameWindows.tsx`: botones Español / English / Română).
  - Aplicado en `src/App.tsx`, `StartupScreens.tsx`, `NpcPortalModals.tsx`, `HudStatusBars.tsx`, `PlayerHudFrame.tsx`, `BottomMenuDock.tsx`, `SkillHotbar.tsx`, `ChatPanel.tsx`, `MinimapWidget.tsx`, `TouchOverlay.tsx` y `PWAInstallButton.tsx`.

---

### Cambio 5 — `hideHead: true` por defecto para `.GLB` + Animación lenta en monturas durante `Walk`
- **Ocultar cuerpo/cabeza por defecto en `.GLB`**:
  - `src/shaiya/glbCostumeStore.ts`:
    - `saveCustomGlbFile(file)` crea el registro con `hideHead: true` (y `hideBaseArmor: true`).
    - `listCustomGlbCostumes()` ejecuta una **migración única** controlada por `localStorage` (`shaiya_glb_hidehead_default_v1`) que actualiza a `hideHead: true` cualquier `.GLB` guardado previamente en IndexedDB.
  - `src/components/GameWindows.tsx`: el botón **Restablecer** del panel `.GLB` también deja `hideHead: true`.
- **Monturas en modo `Walk`**:
  - `src/game/ShaiyaWorldCanvas.tsx`:
    - Cuando el personaje está montado y se mueve en modo `Walk` (`isWalkingPace`), la montura reproduce su clip de carrera/galope **`RUN_`** (en lugar de `WALK`/`VIDL` que dejaban ciertas monturas congeladas) con el tiempo multiplicado por **`0.56`** (`mountAnimTime = isWalkingPace ? walkTime * 0.56 : walkTime`), el jinete usa **`VRUN`** también a `0.56x`, las pisadas/partículas de montaje usan `paceTime = walkTime * 0.56`, y las alas baten a tasa reducida (`0.72`).

---

## Parte 2 — FIX de Postura de Piernas en Monturas (Personajes Shaiya + `.GLB`)

### Qué causaba que una pierna se viera estirada o metida dentro del caballo
Al inspeccionar directamente los 8 archivos binarios de personajes (`public/shaiya/character_*.bin`) y las rotaciones aplicadas al montar (`VIDL` y `VRUN`), se detectaron **cuatro fallos reales**:

1. **`character_elwr.bin` (Elfa Femenina)**: en `VIDL`, el hueso de la rodilla derecha (`b53`) tiene **0 keyframes de rotación** (`rotF[53].length === 0`), por lo que hereda `qBind` recto mientras el muslo (`b52`) gira hacia adelante. Resultado: la pierna derecha queda **completamente estirada en horizontal (`y = +0.09`, `z = -0.86`, solo 28° de flexión)** por encima del cuello del caballo; y en `VRUN` el muslo derecho apunta hacia el centro (`x = 0.00`), atravesando el cuerpo de la montura.
2. **`character_demf.bin` y `character_demr.bin`**: el hueso de la rodilla derecha (`b29`) tiene **0 keyframes de rotación** (`rotF[29].length === 0`) **tanto en `VIDL` como en `VRUN`**, dejando la pierna derecha rígida/estirada hacia un costado (`x = +0.86`, apenas 19°–24° de flexión) mientras la pierna izquierda sí dobla (`59°`).
3. **`character_viwr.bin` (y en menor medida `vimm`, `humm`, `humf`)**: la pierna derecha queda comprimida hacia adentro (`ankle x = +0.09..+0.20`), metiéndose dentro del torso del caballo (`ancho ±0.25..0.33`).
4. **Retargeting `.GLB` (`src/shaiya/glbCostumeLoader.ts`)**:
   - Como `GlbCostumeInstance` lee `chrEntity.getWorldMatrices()`, cualquier pierna estirada o comprimida en `VIDL`/`VRUN` del `.CHR` deformaba exactamente igual al personaje `.GLB`.
   - Además, huesos auxiliares como `ThighTwist`, `Leg_Roll`, `Helper`, `Skirt_Leg`, `IK`, etc., coincidían con subcadenas (`thigh`, `leg`, `shin`) en `parseGlbBoneRoleHint`, causando doble rotación en extremidades de rigs Mixamo/Blender/UE/VRoid.
   - Y en `updateFromChr`, cuando `VRUN` desplazaba la pelvis `b1` a `y ≈ 0` (como ocurre en `humm`, `vimm`, `viwr`), multiplicar ese salto de origen (`-rig.pelvisY`) por `pelvisHeightScale` provocaba hundimiento o flotación del `.GLB` sobre la silla respecto a `VIDL`.

### Cómo se implementó el Fix y dónde quedó
1. **`src/shaiya/chrLoader.ts` (dentro de `loadChrModel`, bloque `if (isPlayableChar && boneCount > 1)`)**:
   - Detecta automáticamente las dos cadenas de pierna (`children[1]` con longitud ≥ 4 y hoja con `y < 0.25` en `IDLE`) y calcula sus ejes locales reales desde la pose limpia de pie (`IDLE`).
   - Recorre todos los frames de **`VIDL`** y **`VRUN`**, alineando la orientación a la pelvis actual de cada frame (`yawRide`), y resuelve en 3 pasos exactos por cuaterniones (`THREE.Quaternion.setFromUnitVectors` preservando el roll anatómico sin torcer los pies) las rotaciones locales `[thigh, knee, ankle]` para **ambas piernas**:
     - Muslo (`dThighPF`): abierto simétricamente hacia afuera y adelante (`(s * 0.25, -0.225, -0.28)`).
     - Pantorrilla (`dShinPF`): bajando doblada (~68° en rodilla) hacia el estribo (`(s * 0.05, -0.40, +0.13)`), con separación lateral limpia fuera del torso de caballos/unicornios/panteras/lobos.
     - Pie/tobillo (`dFootPF`): apuntando hacia adelante y ligeramente hacia afuera (`(s * 0.24, -0.15, -0.96)`), evitando punteras apuntando al suelo o pies cruzados.
     - En `VRUN` añade una flexión sinusoidal suave (`±0.035`) sincronizada al ciclo del clip.
   - Como escribe directamente en `clip.rotF` de `VIDL` y `VRUN` al cargar el personaje, corrige automáticamente:
     - Todos los personajes nativos de Shaiya (en mundo 3D y en el pedestal de selección).
     - Todos los trajes `.GLB` tanto en modo `'retarget'` como en modo `'shaiyaSkin'`.
2. **`src/shaiya/glbCostumeLoader.ts`**:
   - **`parseGlbBoneRoleHint`**: excluye huesos auxiliares (`twist`, `roll`, `helper`, `corrective`, `skirt`, `cape`, `cloth`, `coat`, `robe`, `ribbon`, `tail`, `wing`, `pole`, `target`, `ctrl`, `control`, `ik`).
   - **`resolveRoleMappingInNormSpace`**: impide que dos huesos distintos se asignen al mismo rol de extremidad (solo permite múltiples huesos en `spine`), evitando doble rotación en piernas/brazos.
   - **`GlbCostumeInstance.updateFromChr`**: mantiene `dy` 1:1 con `computeMountRiderPlacement` cuando `tmpVec3A.y < rt.rig.pelvisY * 0.45` (animaciones `VRUN`/`VIDL` con pelvis en origen `0`), evitando que modelos `.GLB` altos o bajos se hundan o floten en la montura al alternar entre parado (`VIDL`) y galope (`VRUN`).

---

## Cambio 11 — Fix de distorsión en Alas de Realeza (`wings_realeza.bin`)

### Causa raíz del bug
- Al inspeccionar `public/shaiya/wings_realeza.bin` (`CHR1`), la malla `.3DC` (`2269` vértices, `8682` índices) usa **30 huesos reales** (`b0..b29`: raíz `b2` ala derecha con 3 ramas `b3..b6`, `b7..b11`, `b12..b15`; raíz `b16` ala izquierda con 3 ramas `b17..b21`, `b22..b25`, `b26..b29`).
- Sin embargo, el esqueleto y animación `.ANI` empaquetados dentro del binario correspondían a **otro modelo de 40 huesos** con 4 ramas por ala, donde `b16..b20` era la pluma inferior derecha (`x = +0.27, y = -1.61`) en lugar de la raíz del ala izquierda (`x = -0.12, y = 0.00`).
- Al multiplicar `world[b] * invBind[b]`, los vértices de cada rama saltaban a posiciones incompatibles (`error bind = 1.954`, aristas de triángulo estiradas de `0.298 m` hasta **`2.673 m`**, destruyendo la geometría).

### Solución aplicada (`public/shaiya/wings_realeza.bin`)
- Se reconstruyó el esqueleto exacto de **30 huesos** (`b0..b29`) invirtiendo directamente las matrices `invBind[0..29]` de la malla `.3DC` con su jerarquía padre-hijo real (`localBind = inv(worldBind[parent]) * worldBind[b]`).
- Se generó un clip `IDLE` limpio (`0..80` frames) con aleteo simétrico en ambas raíces (`b2` derecha y `b16` izquierda, eje local `Z`/`Y`) y ondulación progresiva suave en las cadenas de plumas, manteniendo la textura original intacta (`131082 B`) y la arista máxima verificada en **`0.2999 m`** en todos los frames (`0` distorsión).

---

## Cambio 12 — Fix de timeout `0x104` al morir, volver al menú y elegir "Entrar al Mundo"

### Causa raíz del bug
1. **`handleExitToCharacterSelect` (`src/App.tsx`)**: al regresar al selector desde el menú (`GameWindows` / `BottomMenuDock`), no notificaba a `ps_game` (`OP_CHAR_RETURN_SELECT = 0x0107`) ni limpiaba `playerDead`. El servidor mantenía el socket en estado `IN_GAME`, por lo que al pulsar **"Entrar al Mundo" (`0x0104`)** el servidor ignoraba `0x0104` y expiraba con `"El servidor no respondió a 0x104 a tiempo"`.
2. **Transición `0x0107` tras morir o en modo Ultimate (`src/net/shaiyaClient.ts` y `src/App.tsx`)**: `sendUltimateReturnToCharSelect()` enviaba `0x0107` sin esperar confirmación ni gestionar el temporizador de desconexión/estado muerto de `ps_game` (muchos servidores `ps_game` aplican 10s de espera o bloquean `0x0107` en estado muerto/combate). Si el jugador pulsaba "Entrar al Mundo" antes o si el canal `game` quedaba desincronizado, `0x0104` fallaba por timeout.
3. Además, `applyCharacterToPlayer` y `onDisconnected` no mantenían sincronizados `playerDead` ni `networkModeRef.current`.

### Solución aplicada
1. **`src/net/shaiyaClient.ts`**:
   - Rastreo explícito de fase (`worldPhase`: `'disconnected' | 'char_select' | 'returning_to_select' | 'in_world'`) y credenciales activas en memoria para recuperación limpia de sesión.
   - Nuevo método **`returnToCharacterSelect(wasDead)`**: envía `0x0107` y espera brevemente (`0x0107` / `0x0101`); si `ps_game` no devuelve al selector a tiempo (ej. bloqueo por muerte o delay de 10s), ejecuta **`reconnectToCharacterSelect()`** cerrando el socket en mundo y reabriendo la sesión directamente en `USER_STATE_CHARACTER_SELECT` sin mostrar falsos errores de desconexión.
   - Protección en `handleGameAsyncPacket` para no confundir paquetes `0x0107` fuera de handshake con `OP_GAME_XOR_KEY_2`.
   - En **`enterWorld(...)`**: espera cualquier retorno al selector pendiente, refresca la sesión si `worldPhase` quedó en `'in_world'`/`'disconnected'`, amplía la espera a `7500 ms` aceptando `OP_CHAR_SELECT` (`0x0104`) u `OP_CHAR_DETAILS` (`0x0105`), y realiza un reintento automático tras refrescar sesión si `0x0104` expirase una primera vez.
2. **`src/App.tsx`**:
   - **`handleExitToCharacterSelect`**: limpia `playerDead` y llama a `shaiyaClient.returnToCharacterSelect(wasDead)` siempre que haya sesión online (tanto desde el menú de opciones/dock como desde el botón de muerte en modo Ultimate).
   - **`applyCharacterToPlayer` / `onEnterWorld` / `onDisconnected`**: resetean `playerDead = false` al entrar al mundo y mantienen sincronizado `networkModeRef.current` con `shaiyaClient.hasActiveSession`.

---

## Cambio 13 — Fix de los 3 pets Mini (`Mini Nordein`, `Mini Vail Mago`, `Mini Vail Guerrero`)

### Causa raíz del bug
1. **Matrices `bindM` en espacio mundial en lugar de local (`public/shaiya/pet_m_121.bin`, `pet_m_122.bin`, `pet_m_123.bin`)**:
   - Los 3 binarios tenían escrita la matriz de mundo `inv(invBind[b])` dentro de la cabecera local `bindM[b]` de cada hueso. Al multiplicar `bindWorld[parent] * bindM[b]` en `chrLoader.ts`, todos los huesos sin clave explícita en los clips acumulaban traslaciones y rotaciones de sus padres (`maxBindErr` de `2.78` a `5.64 m`), estirando y distorsionando la malla **`4.79x`–`8.15x`**.
2. **`Mini Vail Guerrero` (`pet_m_123.bin`) clavado de cabeza al correr (`RUN_`)**:
   - En el clip `RUN_`, el hueso raíz `b0` tenía una rotación de `-90°` en el eje `X` mundial (`headPos.y = -0.71` bajo tierra y cola a `+2.99 m`).
3. **Hueso hoja sin uso `b72` en `Mini Nordein` (`pet_m_121.bin`)**:
   - Tenía `boneCount = 73` aunque ningún vértice ni padre usaba el hueso `72` (`maxIdx = 71`), forzando el shader de `144` huesos (`576` vec4 uniforms) en GPUs móviles.

### Solución aplicada
- **`public/shaiya/pet_m_121.bin` (`Pet: Mini Nordein`)**: recalculado `bindM[b] = invBind[parent] * inv(invBind[b])` a espacio local y recortado el hueso hoja sin uso `b72` (`73 -> 72` huesos); verificado en `IDLE`, `WALK`, `RUN_`, `BR__` (`maxBindErr = 0`, `worstRatio <= 1.19`, `y = [-0.15..1.95]`).
- **`public/shaiya/pet_m_122.bin` (`Pet: Mini Vail Mago`)**: recalculado `bindM[b]` a espacio local en los `37` huesos; verificado en todos los clips (`maxBindErr = 0`, `worstRatio <= 1.31`, `y = [-0.05..1.94]`).
- **`public/shaiya/pet_m_123.bin` (`Pet: Mini Vail Guerrero`)**: recalculado `bindM[b]` a espacio local (`40` huesos) y aplicada rotación `+90° X` a los keyframes `b0` de `RUN_` para que corra horizontal sobre sus 4 patas (`maxBindErr = 0`, `worstRatio <= 1.12`, `RUN_ y = [0.00..1.81]`).
- **`src/shaiya/chrLoader.ts`**: añadido detector automático que corrige en carga cualquier otro binario `CHR1` (p. ej. `pet_m_104`, `107`, `108`, `109`) cuya cabecera `bindM` contenga matrices mundiales `inv(invBind)` en vez de locales.

---

## Cambio 14 — Fix de pets adicionales (`pet_m_104`, `107`, `108`, `109`)

### Causa raíz del bug
- Al igual que los pets mini (`pet_m_121`, `122`, `123`), estos 4 pets de combate/jefes (`Boss error`, `Error 49`, `Rencor Oscuro`, etc.) almacenaban matrices `bindM` mundiales `inv(invBind)` en lugar de locales en su cabecera `CHR1`, provocando deformaciones de malla (`ratio > 4x–9x`).

### Solución aplicada
- Se recalcularon y reescribieron los archivos `pet_m_104.bin`, `pet_m_107.bin`, `pet_m_108.bin` y `pet_m_109.bin` con matrices locales correctas, sumado a la protección en `chrLoader.ts` que autocorrige cualquier otro binario de pet/montura con world bindM en tiempo de carga.

---

## Parte 3 — Diagnóstico de pérdida previa de archivos y estado actual restaurado

### Causa raíz de la pérdida
- Un fallo inesperado del contenedor/entorno (`"There was an unexpected error"`) restauró un snapshot parcial que conservó los archivos editados recientemente (`App.tsx`, `server.ts`, `ShaiyaWorldCanvas.tsx`, `GameWindows.tsx`, `i18n/*`, etc.), pero:
  - Perdió **21 archivos originales de `src/`** (incluidos los 6 reportados al compilar la APK: `src/audio/sfx.ts`, `src/net/shaiyaClient.ts`, `src/net/shaiyaConfig.ts`, `src/shaiya/npcPortalData.ts`, `src/shaiya/gatekeeperData.ts`, `src/shaiya/productListCatalog.ts`).
  - Truncó alfabéticamente `public/shaiya/` en `objects2_30.bin`, eliminando **1.069 archivos** (incluidos **52 `terrain_*.bin` / `terrain_tex_*.bin`** que dejaron los mapas sin texturas, además de `objects2_35..90`, `pet_*`, `wings_*`, `worldmap*` y `816` audios en `sound/`).
  - Eliminó `android/`, `capacitor.config.ts`, `.github/workflows/android-apk.yml` y revirtió `package.json`, `vite.config.ts` y `tsconfig.json`.

### Estado actual verificado
- **Restaurado al 100%** desde `nucontteazamaria-bot/shaiya-jeclan-mobile`: los 21 módulos de `src/`, los 3.228 archivos completos en `public/shaiya/`, la carpeta `android/` (55 archivos), `capacitor.config.ts`, `.github/workflows/android-apk.yml`, `VitePWA` en `vite.config.ts`, `tsconfig.json` y `@capacitor/android@^8.6.3`, `@capacitor/cli@^8.6.3`, `@capacitor/core@^8.6.3` + scripts en `package.json`.

---

## Cambio 15 — Fix de visibilidad, monturas y ataques entre jugadores en el mismo mapa

### Causa raíz
1. **Bloqueo de combate entre jugadores de la misma facción**: en Shaiya estándar, el combate entre miembros de la misma facción o del mismo grupo estaba restringido a Duelos formales (`!isDuelOpponent && !isEnemyFaction`). Al probar con dos pestañas o dispositivos nuevos (que por defecto eligen Luz), el botón de ataque no se activaba (`selectedRemoteCanAttack = false`) y presionar una habilidad devolvía el error `"Misma facción: invita al jugador a combate (Duelo)"`, impidiendo probar el PvP libremente.
2. **Normalización de prefijo en servidor (`hu_ma`) y fallback de modelo 3D**: `server.ts` recurría a `'hu_ma'` como prefijo por defecto si faltaba `prefix`, pero el archivo binario real de Shaiya es `character_humm.bin` (o `humf`, `elmm`, `elwr`, `demr`, `demf`, `vimm`, `viwr`). Al intentar cargar `character_hu_ma.bin` la promesa fallaba y el personaje remoto no se instanciaba en 3D.
3. **Falta de monturas para jugadores remotos**: `ShaiyaWorldCanvas.tsx` no cargaba ni sincronizaba la montura 3D de los jugadores conectados; si un jugador montaba, los demás lo veían flotando o corriendo a pie sin la montura.

### Solución aplicada
1. **`server.ts`**:
   - `sanitizePrefix()`: mapea prefijos heredados (`hu_ma` -> `humm`, `el_ma` -> `elmm`, etc.) y asegura que siempre sea un prefijo válido de los 8 archivos de Shaiya.
   - Habilitado el modo combate libre / sparring: si los jugadores son de la misma facción o grupo, los ataques aplican daño, efectos visuales (.EFT), números flotantes y KO temporal con autorecuperación tras 2.4s.
2. **`src/App.tsx`**:
   - `selectedRemoteCanAttack`: activado para cualquier objetivo remoto vivo.
   - Retirado el bloqueo restrictivo en `triggerSkill` para permitir tanto duelos como entrenamiento PvP libre entre jugadores.
3. **`src/game/ShaiyaWorldCanvas.tsx`**:
   - `resolveSafePrefix()` y fallback seguro en `loadChrModel` para garantizar que la entidad 3D del jugador remoto nunca quede nula.
   - Soporte completo de monturas 3D remotas (`mount`, `mountModel`, `MOUNT_SPECS`) con posicionamiento exacto del jinete (`computeMountRiderPlacement`) y animación coordinada (`RUN_` / `VRUN`, `IDLE` / `VIDL`).
   - Retirado el corte temprano en `triggerAttack` para ejecutar siempre la animación de golpe, lanzamiento y proyectil hacia el objetivo.

---

## Cambio 16 — Fix de transición de zona (`0x020B` -> `0x0201` -> `0x0303`), portales/GateKeeper autoritativos, social y desconexión real (`ps_game.exe`)

### Causa raíz (contrastada con `ps_game.exe`)
1. **Orden inválido de paquetes al entrar/cambiar de mapa (`0x474940` y `0x456910 CUser::ZoneEnterUserMove`)**:
   - `scheduleZoneReenter()` enviaba `0x0303` antes de `0x0201` (en estado `3`) y podía reenviar `0x0201` hasta 6 veces tras pasar a estado `4`, provocando rechazo y cierre de socket en `ps_game.exe`.
2. **Teletransporte optimista y GateKeeper con ID estático (`src/App.tsx`, `src/components/NpcPortalModals.tsx`)**:
   - Los portales y el GateKeeper cambiaban el mapa local y descontaban oro inmediatamente sin esperar `0x020B` de `ps_game`, y GateKeeper enviaba `npc.npcTypeId` en lugar del `objectId` dinámico recibido en `0x0E01`.
3. **Caída silenciosa a modo local (`src/App.tsx`)**:
   - Al desconectarse (`onDisconnected`), fallar `enterWorld` o morir en modo Máximo (`0x0107`), la aplicación degradaba silenciosamente a `'local'` dejando el mundo simulado sin servidor.
4. **Duelo, Alianza, Susurros y nombres `#15` (`src/net/shaiyaClient.ts`, `src/App.tsx`)**:
   - En servidores EP5 de 8 slots, `0x0303` sitúa `charName[21]` en el offset `43` (no `70`), generando nombres `#<id>`.
   - Invitar a **Alianza** fuera de raid enviaba `0x0B14`/`0x0B18` (descartado por `ps_game.exe` `FUN_004752b0` cuando el emisor no está en Raid); `0x1102` no contemplaba la variante EP5 `{isToTarget u8, sender[21], len u8, msg[]}`; y la presencia de peers WS paralelos capturaba invitaciones fuera de `shaiyaClient`.

### Solución aplicada
1. **`src/net/shaiyaClient.ts`**:
   - Secuencia estricta Estado 3 -> Estado 4 en `scheduleZoneEnter` / `scheduleZoneReenter` / `confirmZoneState4`: espera la carga del mapa, envía `0x0201` **una sola vez**, cola peticiones `0x0303` (`pendingShapeIds`) y bloquea `0x0501` / acciones de juego hasta confirmar Estado 4 (`0x0E01`/`0x0E02`/`0x0201`/`0x0202`/`0x0303`/`0x0501`/settle), liberando `0x0303` solo tras pasar a Estado 4 y sin reenviar jamás `0x0201`.
   - `extractShapeInfo()` soporta `0x0303` EP5 (8 slots, offset `43`) y EP6 (17 slots, offset `70`).
   - Susurro `0x1102` RX/TX compatible con EP5 (ignorando ecos `isToTarget === 1`) y EP4; invitaciones de Alianza envían `0x0B02`/`0x0B09` cuando `!inServerRaid` para crear grupo previo sin descarte en `ps_game`; añadidos `sendPartyLeave()` (`0x0B05`) y `endDuel()` (`0x021C`).
2. **`src/App.tsx`, `src/components/NpcPortalModals.tsx` y `src/components/StartupScreens.tsx`**:
   - Portales (`0x020A`) y GateKeeper (`0x020C` usando `resolveServerNpcObjectId`) esperan confirmación real de `ps_game` (`0x020B`) en modo online sin cambiar de mapa optimista ni caer en modo local.
   - `onDisconnected`, errores de `enterWorld` y `0x0107` / muerte en Máximo enrutan correctamente a login o selector de personaje (`character` si quedan personajes vivos, `faction` si no quedan).
   - `remotePlayers` online prioriza `srvRemotePlayers` reales para Duelo, Alianza y Susurro exclusivamente vía `shaiyaClient`.
   - Cambios documentados y sincronizados en ambos repositorios (`nucontteazamaria-bot/shaiya-jeclan-mobile` y `jecan22/shaiya-jeclan-mobile`).

---

## Cambio 17 — Cierre anatómico de dedos y ajuste de empuñadura para trajes `.GLB`

### Causa raíz
1. **Huesos de dedos en pose plana/abierta (`src/shaiya/glbCostumeLoader.ts`)**: `resolveRoleMappingInNormSpace()` solo retargeteaba hasta `handPosX` / `handNegX`; todos los huesos hijos de mano (pulgar, índice, corazón, anular, meñique y metacarpianos) quedaban sin actualización en cada frame, manteniendo la mano abierta mientras el arma flotaba o quedaba pegada al borde.
2. **Anclaje único al centro de muñeca**: `syncAttachedEquipment()` posicionaba el arma usando solo el origen del hueso `hand` en lugar del hueco interno de la palma cerrada.

### Solución aplicada (`src/shaiya/glbCostumeLoader.ts`)
1. **Detección y precomputación de agarre en `buildRetargetGlbInstance()` (`analyzeAndRegisterHandGrip`)**:
   - Recorre las cadenas de dedos bajo `handPosX` y `handNegX` (ignorando huesos auxiliares/IK/`twist`/puntas `*4`, soportando rigs Mixamo, Blender con metacarpianos y esqueletos sin nombres mediante detección geométrica), corrige muñecas caídas (`> 16°`) y calcula la dirección anatómica real hacia el interior de la palma (`palmInward`) y la oposición del pulgar.
   - Precomputa sin asignaciones por frame las rotaciones locales `restLocalQ` (mano abierta), `weaponGripLocalQ` (puño cerrado envolvente) y `shieldGripLocalQ` (agarre firme de escudo).
2. **Control selectivo por equipo en `updateFromChr()`**:
   - Lee `chrEntity.getWeaponAttachmentContext()` junto con `swapWeaponHand` / `swapShieldHand`:
     - **Sin arma**: ambas manos quedan relajadas/abiertas.
     - **Arma sola** (espada, báculo, arco, etc.): cierra únicamente la mano que sostiene el arma; la mano libre permanece abierta.
     - **Arma + Escudo** (`shieldClass === '19'`): cierra ambas manos (agarre completo en arma y agarre de escudo en la otra).
     - **Doble arma** (`weaponClass === '09'` / off-hand distinto de `'19'`): cierra ambas manos con agarre completo de arma.
3. **Centrado de empuñadura (`resolveGlbGripPosChr` + `snapMatrixHiltToGrip`)**:
   - Encaja el punto real de empuñadura (`(0.017, 0, 0.017)` o `(0, 0, 0)` para arcos/escudos) dentro del hueco del puño cerrado del `.GLB`, conservando todos los sliders y ajustes manuales en vivo del usuario (`weaponOffset*`, `weaponRot*`, `weaponScale`, `shield*`).

---

## Cambio 18 — Fusión GitHub (`2057c2f1`: Cambios 16 y 17) + Estabilidad Android, Cifrado XOR y Diagnóstico `.txt`

### Causa raíz resuelta
1. **Visibilidad de jugadores remotos en mapa (`0x0201 -> Estado 4 -> 0x0303` + `XorTableCipher`)**:
   - Sincronizada la secuencia estricta de entrada al mundo (`2400 ms` en Estado 3, único `0x0201`, confirmación de Estado 4 y cola `pendingShapeIds` para `0x0303` + parser EP5 offset `43`) desde `main`.
   - Corregido el desplazamiento de +2 bytes en `ShaiyaTcpPlugin.java` (`XorTableCipher.process` usa `body.length`, no `body.length + 2`) para descifrar correctamente los paquetes bajo RX XOR (`0x010B`) como `0x0303`, `0x0201` y `0x0501` sin desalinear bytes ni provocar caídas.
2. **Estabilidad TCP en Android y consumo real de pociones**:
   - Conservados `PARTIAL_WAKE_LOCK` + `WifiLock` (`MainActivity.java`), cola FIFO AES-CTR, búfer circular forense de 200 paquetes con volcado al desconectar y heartbeat nativo de 45s en `ShaiyaTcpPlugin.java` (evitando duplicar el temporizador en JS cuando `nativeGameManaged === true`).
   - Prioridad de pociones reales del servidor (`bag 1..5`, `potion_hp`/`potion_mp`/`potion_sp`), conteo acumulado en HUD/auto-combate y envío del byte `motion` (`0=IDLE`, `1=RUN`) en `0x0501`.
   - Exportación diagnóstica `.txt` accesible tanto desde la pantalla de error/login como desde **Opciones -> Diagnóstico de Red (.txt)** dentro del mundo (`shaiyaLog.ts` con captura global de errores JS y sin eco duplicado hacia el log nativo).

---

---

## Cambio 19 — Fix de Trajes .GLB (16 Esqueletos), Servidor/Actualizador Apache (APK y Web), Barras Rápidas Flotantes y Luz Facial

Para la especificación técnica completa y detallada de estos fixes, consultar:  
👉 **`DOCUMENTACION_FIXES_TRAJES_GLB_SERVER_Y_BARRAS.md`**

### Resumen de componentes actualizados:
1. **Fix de Huesos y Extremidades en Trajes 3D (.GLB)**:
   - Eliminación del retorcido de piernas, brazos y torsos mediante corrección matemática de rolls y matrices en los 16 esqueletos de Shaiya.
   - Ocultación dinámica de armaduras base para evitar *z-fighting*.
2. **Actualizador GLB y Servidor Apache / APK**:
   - `src/shaiya/patchMobileNative.ts`: bypass nativo con `CapacitorHttp` contra Apache (`http://<ip>/shaiya/patch_mobile/`), eliminando errores de CORS y evitando la respuesta HTML de `localhost` en la WebView.
   - Soporte para nombres con espacios (ej. `aliena santa .glb`).
   - Re-descarga automática de trajes `.GLB` si faltan en IndexedDB.
   - `build:apk` con script auto-destructible de Service Workers para limpiar caché residual en Android.
3. **Barras de Acción Rápidas (Cambio y Pociones)**:
   - Arrastre libre por pantalla (`ElementSwapBar` y `QuickPotionsBar`) con límites automáticos para no salirse del viewport.
   - Giro horizontal / vertical (`Columns2` / `Rows2`), botón de bloqueo (`Lock`) y botón de reset (`RotateCcw`).
   - Selector de 4 u 8 ranuras (`+4`/`8` y botón `+`/`–`) organizadas en 2 filas de 4 o 2 columnas de 4.
4. **Iluminación por Defecto y Deslizadores Ultrafinos**:
   - `faceLightIntensity: 1.0`, `glbBrightness: 1.50`, `faceLightZ: -0.80`.
   - Pasos de deslizador ultrafinos (`0.005`/`0.002`) y botones `–` / `+` dedicados para cada parámetro.

---

## Cambio 20 — Fix de Duelos y Muertes en ps_game (`0x2401`..`0x2409`), Botón de Batallas y Cuenta Atrás Sincronizada

Para la especificación técnica completa y logs de paquetes, consultar:  
👉 **`GUIA_MUERTES_Y_DUELOS_PS_GAME.md`**

### Causa raíz
1. **Opcodes incorrectos de montura en lugar de duelos:** La aplicación enviaba `0x021C`..`0x0220` (rutinas de montaje de acompañante) en lugar de la familia oficial de duelos de Shaiya `0x2401`..`0x240C`.
2. **Código de respuesta invertido:** El servidor `ps_game` espera `1 = Aceptar` y `0 = Rechazar`; el cliente enviaba los valores invertidos (`0` al aceptar).
3. **Aborto de duelo por falta de confirmación "Listo" (`0x2408` con códigos 2 y 3):** Solo el jugador retador enviaba `0x2409` ("Listo") al recibir la aceptación, mientras que el retado nunca lo emitía, provocando que `ps_game` cancelase el duelo a los ~1s.
4. **Falso aborto en `0x2408` con `code = 0` y pérdida de rival en el botón de batalla:** `ps_game` envía `0x2408` con `code = 0` justo antes de `0x2403`; al tratarlo como aborto y no conservar `duelOpponentCharId` en el retado, `activeDuelOpponentId` quedaba nulo y el botón **`⚔ Atacar`** permanecía bloqueado contra jugadores del mismo bando.
5. **Anuncio prematuro de inicio y expiración desalineada:** La interfaz mostraba "Duelo activo" y *"¡El duelo ha comenzado!"* al aceptar antes de `0x2403`, y mantenía bloqueado el botón de invitación 30s cuando el servidor expira a los 10s.

### Solución aplicada
1. **`src/net/shaiyaClient.ts`**:
   - Constantes actualizadas: `OP_DUEL_INVITE = 0x2401`, `OP_DUEL_RESPONSE = 0x2402`, `OP_DUEL_START = 0x2403`, `OP_DUEL_RESULT = 0x2405`, `OP_DUEL_END = 0x2406`, `OP_DUEL_WINDOW = 0x2407`, `OP_DUEL_ABORT = 0x2408`, `OP_DUEL_READY = 0x2409`.
   - `respondDuelInvite(accept)`: envía `[accept ? 1 : 0]`.
   - `sendDuelReady()`: método público para enviar `0x2409`.
   - Manejador de **`OP_DUEL_WINDOW` (`0x2407`)**: llama a `this.sendDuelReady()` en ambos lados (retador y retado).
   - Manejador de **`OP_DUEL_RESPONSE` (`0x2402`)**: `code === 1` es aceptado, otros códigos (`0`, `2`, `4`) marcan rechazo y limpian el estado sin enviar `0x2409` duplicado.
   - Manejador de **`OP_DUEL_ABORT` (`0x2408`)**: ignora `code === 0` (solo log con traza hex) y solo aborta con códigos distintos de cero.
   - Seguimiento persistente de `duelOpponentCharId` / `duelOpponentName` desde `0x2401` en ambos jugadores, limpieza en rechazo/fin/desconexión/`returnToCharacterSelect`, y manejo de resultado final en **`OP_DUEL_RESULT` (`0x2405`)**.
2. **`src/App.tsx`**:
   - Aceptar duelo (`srv-`) envía `0x2402` (`1`), selecciona al retador y espera `0x2403` para iniciar la cuenta atrás de 5s sin activar el combate antes de tiempo.
   - `useEffect` dedicado ejecuta la cuenta atrás 5..0s y al llegar a 0 activa el duelo, habilita **`⚔ Atacar`** en el HUD y `ShaiyaWorldCanvas`, reproduce `sfx.playLevelUp()` y anuncia *"⚔ ¡El duelo ha comenzado!"* sin duplicados.
   - Tiempo de expiración alineado a ~10s, validación de estado vivo y regla de bandos (`mapId 39/40` para facciones opuestas) en `dispatchDuelInvite`, y cartel de Victoria/Derrota al recibir `0x2405`.

---

## Cambio 21 — Fix de cierre de servidor (`Connection reset`) tras borrar/crear personaje y timeout `0xA202 status=255` al volver al selector

### Causa raíz (confirmada en log Android `17:55:25`–`17:56:19`)
1. **Ranuras pendientes de borrado tratadas como vacías (`Connection reset` en `0x0102`):** Tras borrar un personaje (`0x0103`), `ps_game` lo conserva en la ranura (`slot=0`) con marca `Del=1` (`payload[91] !== 0` en `0x0101`) durante su periodo de gracia. Al ocultar los personajes con `payload[91] !== 0`, `getFreeSlot()` creía que `slot=0` estaba libre y enviaba `0x0102` sobre ese mismo `slot=0`, haciendo que `ps_game` cerrara el socket (`Connection reset`).
2. **Reconexión inmediata tras `0x0107` (`0xA202 status=255` + timeout `0xA301`):** Cuando `0x0107` tardaba y se reiniciaba la sesión TCP en ~50ms, `ps_login` aún no había liberado el `billingId` anterior y respondía `0xA202 status=255`.

### Solución aplicada (`src/net/shaiyaClient.ts`)
- Se añade `occupiedCharSlots` para registrar toda ranura con `charId > 0` en `0x0101` (incluidas las pendientes de borrado con `payload[91] !== 0`) o recién borrada mediante `0x0103`, liberándose únicamente cuando `0x0101` devuelve `charId === 0`.
- `getFreeSlot()` omite esas ranuras ocupadas/pendientes (p. ej. usa `slot=1` si `slot=0` está pendiente de borrado) y muestra un aviso claro si las 5 ranuras (`0..4`) están ocupadas en lugar de forzar `slot=0`.
- `reconnectToCharacterSelect()` espera `1300ms` tras cerrar los sockets previos antes de reautenticarse, y `connectAndLoginInternal()` reintenta una vez tras `1300ms` si recibe `0xA202 status=255`.

---

## Parte 4 — Comandos para compilar Web y APK Android


```bash
# 1. Validar TypeScript y construir bundle web
npm run lint
npm run build

# 2. Modo específico APK (limpieza de Service Worker en WebView)
npm run build:apk

# 3. Sincronizar dist/ y plugins con el proyecto Android
npm run android:sync

# 4. Generar APK Debug (android/app/build/outputs/apk/debug/app-debug.apk)
npm run android:apk
```
*(En GitHub Actions también se genera automáticamente mediante `.github/workflows/android-apk.yml`).*


