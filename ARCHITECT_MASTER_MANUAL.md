# ARQUITECTURA TÉCNICA MAESTRA Y DOCUMENTACIÓN DE RECONSTRUCCIÓN DESDE CERO
# PROYECTO: SHAIYA JECLAN MOBILE (EPISODE 6)

Este documento detalla con lujo de detalles la arquitectura completa, la ubicación de cada módulo, las funciones exactas, los tipos de datos y la lógica de implementación de cada característica desarrollada en Shaiya JeClan Mobile, permitiendo reconstruir la aplicación íntegramente desde cero.

---

## 1. Estructura de Archivos y Módulos del Proyecto

```text
/
├── server.ts                               # Servidor Backend Express + WebSocket PvP/Party/Guild/Chat
├── package.json                            # Dependencias y scripts de compilación
├── tsconfig.json                           # Configuración de TypeScript
├── vite.config.ts                          # Configuración de Bundler Vite + PWA Workbox
├── index.html                              # Punto de entrada HTML móvil con meta y viewport adaptado
├── GUIA_TECNICA_SHAIYA.txt                 # Especificación de formatos binarios (.bin CHR1, ARM1, WPN1)
├── GUIA_MAESTRA_SHAIYA_JECLAN.md           # Resumen ejecutivo de cambios
├── ARCHITECT_MASTER_MANUAL.md              # Este manual técnico detallado
└── src/
    ├── App.tsx                             # Componente raíz de la SPA, bucle de juego, estados globales y conectores
    ├── main.tsx                            # Inicializador de React DOM y proveedor de idioma (I18nProvider)
    ├── index.css                           # Estilos globales Tailwind CSS (@import "tailwindcss")
    ├── audio/
    │   └── sfx.ts                          # Motor de audio WebAudio procedural y reproductor BGM/Ambient/SFX
    ├── hooks/
    │   └── usePWAInstall.ts                # Hook de gestión de instalación PWA
    ├── i18n/
    │   ├── types.ts                        # Definición de AppLanguage ('es' | 'en' | 'ro')
    │   ├── I18nContext.tsx                 # Proveedor React Context para internacionalización y persistencia
    │   ├── uiStrings.ts                    # Diccionario multinivel completo de textos de interfaz
    │   └── gameEntities.ts                 # Traductores dinámicos de clases, razas, mapas, NPCs y habilidades
    ├── types/
    │   ├── shaiya.ts                       # Tipos principales de personaje, inventario, habilidades y catálogos
    │   └── pvp.ts                          # Tipos de red multijugador, duelos, grupos y alianzas
    ├── net/
    │   ├── shaiyaConfig.ts                 # Configuración de endpoints TCP y resolución de URL PvP WebSocket
    │   ├── shaiyaCrypto.ts                 # Criptografía Shaiya (AES/XOR seed handshake)
    │   ├── shaiyaLog.ts                    # Sistema de exportación y copiado de logs de diagnóstico .txt
    │   ├── shaiyaTransport.ts              # Transporte TCP binario dual (WebSocket proxy + Capacitor nativo)
    │   ├── shaiyaClient.ts                 # Cliente TCP del juego (Login, CharSelect, EnterWorld, Handshake packets)
    │   └── pvpClient.ts                    # Cliente WebSocket multijugador en tiempo real para PvP, Party y Chat
    ├── game/
    │   └── ShaiyaWorldCanvas.tsx           # Motor gráfico Three.js (Render de terreno, agua animada, colisiones, monturas, avatares .GLB y cámara 360°)
    ├── shaiya/
    │   ├── binUtils.ts                     # Lectores binarios de flujo (PacketReader / PacketWriter) y texturas RGBA4444/RGB565
    │   ├── chrLoader.ts                    # Cargador de personajes .CHR1, esqueletos, animaciones (VIDL/VRUN/ATK1) y fix de postura de piernas
    │   ├── objectLoader.ts                 # Cargador de estatuas, árboles y portales (.bin)
    │   ├── terrainLoader.ts                # Generador de altura y texturas de terreno
    │   ├── dungeonLoader.ts                # Cargador de geometría de mazmorras
    │   ├── effectLoader.ts                 # Partículas y efectos de ambiente en tiempo real
    │   ├── eftPlayer.ts                    # Reproductor de efectos especiales
    │   ├── spawnLoader.ts                  # Lectores de tablas de monstruos y NPCs (.txt)
    │   ├── gatekeeperData.ts               # Catálogo de teletransportes de Portales y GateKeepers
    │   ├── npcPortalData.ts                # Definición de NPCs, misiones iniciales y coordenadas de portales
    │   ├── productListCatalog.ts           # 109 productos oficiales de Mall del servidor SQL
    │   ├── iconSheets.ts                   # Spritesheet de iconos de inventario y habilidades
    │   ├── cosmetics3d.ts                  # Utilidades de renderizado de elementos cosméticos
    │   ├── cosmeticsCatalog.ts             # Catálogo de alas, disfraces, mascotas y monturas
    │   ├── glbCostumeLoader.ts             # Cargador de avatares tridimensionales externos (.GLB/.GLTF)
    │   ├── glbCostumeStore.ts              # Almacenamiento local IndexedDB para disfraces .GLB y metadatos en vivo
    │   └── worldCatalogData.ts             # Catálogo y configuración de mapas del mundo de Teos
    └── components/
        ├── StartupScreens.tsx              # Pantallas de Login, Selección de Facción y Creación de Personaje
        ├── PlayerHudFrame.tsx              # HUD superior izquierdo de retrato, HP, MP y SP del jugador
        ├── HudStatusBars.tsx               # Barras de EXP, Bendición de Etain y notificaciones flotantes
        ├── SkillHotbar.tsx                 # Barra inferior de acceso rápido de habilidades (Hotbar 1-8) y pociones (Z/X)
        ├── BottomMenuDock.tsx              # Menú inferior desplegable de ventanas (Mall, Estado, Inventario, Skills, Quests, Guild, Emotes, Opciones)
        ├── ChatPanel.tsx                   # Panel de chat desplegable con canales (Todo, Normal, Grupo, Gremio, Sistema) + Botones Walk/Run
        ├── MinimapWidget.tsx               # Minimapa circular superior derecho con marcadores y coordenadas en tiempo real
        ├── TouchOverlay.tsx                # Controles táctiles virtuales móviles (D-Pad flotante, botón de salto, ataque, montura ON/OFF)
        ├── GameWindows.tsx                 # Ventanas modales completas del juego (Inventario, Estado, Árbol de Habilidades, Herrero, Guild, Mall)
        ├── NpcPortalModals.tsx             # Modales de diálogo con NPCs, misiones, tiendas de clase y portales de mapa
        ├── CharacterPedestalPreview.tsx    # Pedestal 3D en pantalla de selección para visualizar el personaje antes de entrar
        └── PWAInstallButton.tsx            # Botón de instalación PWA y indicador de conectividad de red
```

---

## 2. Detalle de Implementación de Componentes y Funciones Clave

### A. Corrección de Género y Sincronización de Mallas Base (`src/types/shaiya.ts` y `src/net/shaiyaClient.ts`)
- **Problema original**: Al alternar entre `Hombre` y `Mujer` en la creación de personajes, se usaba una función genérica `resolvePrefixForSex` que intercambiaba el sufijo del prefijo (p. ej. `humf` ↔ `humm`), lo cual provocaba que al seleccionar una clase (como el Luchador con `humf`) se cargara la túnica de curandero (`humm`) o viceversa, además de mostrar personajes masculinos bajo la etiqueta de "Mujer".
- **Solución implementada**:
  1. Se añadió `family` (0..3), `job` (0..5) y `nativeSex` (0 o 1) a la interfaz `RaceClassOption`.
  2. Se reescribió `resolvePrefixForSex` para que devuelva siempre el prefijo exacto y legítimo de la clase, evitando mezclas de armadura.
  3. En `StartupScreens.tsx`, al cambiar entre `Hombre` y `Mujer`, el sistema filtra y selecciona automáticamente la clase compatible con dicho sexo (`elwr` para Ranger/Arquero Femenina, `viwr` para Asesino Femenino, y mallas de placas/túnica para los masculinos), asegurando que **Mujer siempre muestre un modelo 3D femenino auténtico y Hombre un modelo 3D masculino**.

### B. Acceso Directo a Modo Local (`src/components/StartupScreens.tsx`)
- Se eliminó la restricción `canFallbackLocal` que obligaba a fallar una conexión TCP contra un servidor remoto antes de permitir el acceso offline.
- Ahora, el botón **Entrar en Modo Local (Sin conexión)** está disponible permanentemente en la pantalla de acceso, permitiendo iniciar sesión instantáneamente sin tocar IP ni puertos.

### C. Multijugador en Tiempo Real, Grupos y Alianzas (`server.ts` y `src/net/pvpClient.ts`)
- **Servidor WebSocket (`server.ts`)**:
  - Mantiene un registro de jugadores conectados (`pvpPlayers`), agrupados por mapa.
  - Soporta mensajes JSON para `join`, `move`, `anim`, `appearance`, `pvp_attack`, `chat`, `party_invite`, `party_response`, `party_leave`, `party_kick`, `party_promote_alliance`, `party_kill_share`, `duel_invite`, `duel_response`, `duel_forfeit`, etc.
- **Cliente PvP (`src/net/pvpClient.ts`)**:
  - Emite la posición local `(x, y, z, yaw)` y sincroniza la lista de jugadores remotos visibles en el radar, minimapa y mundo 3D con indicador de facción y salud en tiempo real.

### D. Motor de Audio Procedural (`src/audio/sfx.ts`)
- Utiliza la API nativa `AudioContext` para sintetizar efectos de UI (clics, confirmaciones, errores, caídas de objetos, bendiciones) y gestiona elementos `<audio>` HTML5 para música de fondo (`bgm_login001`, `bgm_select01`, `bgm_town01`, `bgm_forest01`) y sonidos ambientales de viento, agua y fuego.

---

## 3. Instrucciones de Reconstrucción (Build & Run)

Para compilar y ejecutar este proyecto desde cero en cualquier entorno Node.js:

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar servidor de desarrollo / backend de prueba:
   ```bash
   npm run dev
   ```
3. Compilar paquete web de producción:
   ```bash
   npm run build
   ```
4. Sincronizar y generar APK Android con Capacitor:
   ```bash
   npm run android:sync
   npm run android:apk
   ```
