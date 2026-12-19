# FIX DE COMBATE / DUELOS Y MUERTES EN PS_GAME — Shaiya JeClan Mobile

**Proyecto:** Shaiya JeClan Mobile  
**Archivo modificado:** `src/net/shaiyaClient.ts`, `src/App.tsx`  
**Fecha:** 17 de Diciembre, 2026  
**Estado:** Código implementado y validado en TypeScript. Sincronizado para modo Web y APK Android.

---

## 1. Hallazgos en ps_game.exe (Análisis de Opcodes y Base de Datos)

- **Familia de Opcodes Real de Duelos en `ps_game.exe`:**
  - El sistema de duelos oficial de Shaiya utiliza la familia **`0x2401` - `0x240C`**.
  - Los códigos anteriores `0x021C` - `0x0220` correspondían en realidad a las rutinas de **montar acompañante / montura compartida**, no al subsistema de duelos.
  - Tabla de Opcodes oficiales:
    - **`0x2401` (`OP_DUEL_INVITE`):** Invita a duelo a otro jugador (TX: `u32 targetCharId`, RX: `u32 fromCharId`).
    - **`0x2402` (`OP_DUEL_RESPONSE`):** Respuesta a la invitación (TX: `u8 code`, RX: `u32 charId, u8 code`).
    - **`0x2403` (`OP_DUEL_START`):** Inicio de la cuenta atrás de 5 segundos.
    - **`0x2405` (`OP_DUEL_RESULT`):** Resultado del duelo al morir uno de los dos participantes o concluir el tiempo.
    - **`0x2406` (`OP_DUEL_END`):** Cancelación o finalización manual del duelo.
    - **`0x2407` (`OP_DUEL_WINDOW`):** Apertura de la ventana de preparación / apuesta de duelo.
    - **`0x2408` (`OP_DUEL_ABORT`):** Notificación de duelo abortado por el servidor (código de aborto).
    - **`0x2409` (`OP_DUEL_READY`):** Confirmación de jugador "Listo".
    - **`0x240A` - `0x240C`:** Apuestas opcionales de oro u objetos (no obligatorias para duelos estándar).

- **Persistencia de Muertes y Estadísticas:**
  - En combate PvP / Duelo directo, `ps_game` actualiza las estadísticas del personaje en la base de datos:
    - Suma **Kill** al atacante vencedor y **Death** al vencido.
    - En el modo Duelo, incrementa además los contadores específicos de **Victoria** y **Derrota**.
  - Las muertes provocadas por monstruos (mobs) no incrementan el contador de *Death*; emiten un registro interno `0x0301`.
  - El canal WebSocket secundario (`/api/pvp-ws` en `server.ts`) opera como simulación en memoria; los duelos auténticos persistentes se tramitan exclusivamente a través del socket TCP con `ps_game` vía `shaiyaClient.ts`.

---

## 2. Fixes Aplicados en el Código

### Fix 1 — Corrección de la Familia de Opcodes
- En `src/net/shaiyaClient.ts`:
  Se reemplazaron las constantes antiguas `0x021C`..`0x0220` por:
  ```typescript
  const OP_DUEL_INVITE = 0x2401;
  const OP_DUEL_RESPONSE = 0x2402;
  const OP_DUEL_START = 0x2403;
  const OP_DUEL_RESULT = 0x2405;
  const OP_DUEL_END = 0x2406;
  const OP_DUEL_WINDOW = 0x2407;
  const OP_DUEL_ABORT = 0x2408;
  const OP_DUEL_READY = 0x2409;
  ```

### Fix 2 — Inversión del Código de Respuesta a la Invitación
- **Causa:** El servidor interpreta `1 = Aceptar` y `0 = Rechazar`. El cliente anterior enviaba `0` para aceptar y `1` para rechazar.
- **Solución:** En `respondDuelInvite(accept: boolean)`:
  ```typescript
  const payload = new Uint8Array([accept ? 1 : 0]);
  logNet('DUEL', `TX 0x2402 duel response accept=${accept} (val=${accept ? 1 : 0})`);
  void this.sendPacket('game', OP_DUEL_RESPONSE, payload, true).catch(() => {});
  ```

### Fix 3 — Gestión Correcta de Rechazos y Códigos del Servidor
- En el manejador `OP_DUEL_RESPONSE`:
  - `code === 1`: La invitación fue aceptada por el oponente.
  - `code !== 1` (ej. códigos `0`, `2`, `4`): Invitación rechazada o cancelada por el servidor. Se muestra la notificación de "Rechazado" y se limpia el objetivo pendiente.

### Fix 4 — Confirmación "Listo" (`0x2409`) desde AMBOS Jugadores
- **Síntoma previo:** La invitación llegaba y se aceptaba, pero ~1 segundo después el servidor abortaba el duelo emitiendo `0x2408` (código 2 al retador y código 3 al retado).
- **Causa:** Solo el retador enviaba `0x2409` tras recibir la respuesta. El retado nunca confirmaba "Listo", por lo que `ps_game` abortaba el duelo por timeout de preparación.
- **Solución implementada:**
  1. Se implementó el método público `sendDuelReady()` en `ShaiyaClient`:
     ```typescript
     sendDuelReady(): boolean {
       if (!this.isOnline || this.worldPhase !== 'in_world') return false;
       logNet('DUEL', 'TX 0x2409 duel ready');
       void this.sendPacket('game', OP_DUEL_READY, new Uint8Array(0), true).catch(() => {});
       return true;
     }
     ```
  2. En el manejador de **`OP_DUEL_WINDOW` (`0x2407`)**, **ambos participantes** ejecutan inmediatamente `this.sendDuelReady()`.
  3. Se eliminó la llamada duplicada a `sendDuelReady()` del manejador `0x2402` (código 1).

### Fix 5 — Ignorar `0x2408` con `code = 0` y Conservar ID del Rival (`duelOpponentCharId`)
- **Síntoma previo (hallado en prueba real):** Tras enviar `0x2409` en ambos dispositivos, `ps_game` emitía `0x2408` con `code=0` justo antes de `0x2403` (`OP_DUEL_START`), haciendo que la app interpretara `0x2408` como aborto y borrara el oponente. Además, el jugador retado no guardaba el ID del rival si `0x2403` no lo incluía, dejando el botón `⚔ Atacar` bloqueado sobre objetivos de la misma facción.
- **Solución implementada:**
  - En **`src/net/shaiyaClient.ts`**:
    - `OP_DUEL_ABORT` (`0x2408`): si `abortCode === 0`, solo registra log (`hex=...`) y retorna sin limpiar ni abortar el duelo. Solo códigos distintos de 0 finalizan el duelo.
    - `duelOpponentCharId` y `duelOpponentName`: se guardan tanto al enviar `0x2401` (retador) como al recibir `0x2401` (retado) y en `0x2407`/`0x2403`, y se limpian únicamente al rechazar, cancelar (`0x2406`), abortar (`code !== 0`), finalizar (`0x2405`), desconectar o volver al selector (`returnToCharacterSelect`).
    - `OP_DUEL_RESULT` (`0x2405`): resuelve ganador/perdedor (`winnerCharId`/`loserCharId` o estado de muerte local/rival) y muestra el banner de Victoria/Derrota.
    - Control `duelStartedAnnounced` para no repetir anuncios si entran paquetes de daño tras iniciar el duelo.

### Fix 6 — Sincronización de Cuenta Atrás y Botones de Batalla (`src/App.tsx`)
- **Síntoma previo:** El jugador que aceptaba veía "Duelo activo" antes de `0x2403`, el mensaje *"⚔ ¡El duelo ha comenzado!"* salía al inicio de la cuenta atrás de 5 segundos, y las invitaciones sin respuesta dejaban el botón bloqueado 30s en vez de 10s.
- **Solución en `src/App.tsx`:**
  - Al aceptar la invitación (`0x2402`) no se activa el duelo localmente; se espera a `0x2403` (`status: 'countdown'` con `secondsLeft: 5`), mientras se selecciona al oponente en pantalla.
  - Un `useEffect` sincronizado ejecuta el decremento 5, 4, 3, 2, 1, 0. Al llegar a 0, conmuta a `status: 'active'`, desbloquea el botón **`⚔ Atacar`** en el HUD y el canvas 3D, reproduce `sfx.playLevelUp()` y anuncia *"⚔ ¡El duelo ha comenzado!"*.
  - La caducidad de invitaciones online se ajusta a **10-11.5 segundos** acorde al timeout de `ps_game`, y `dispatchDuelInvite` valida vivo/muerto y regla de bandos (mismo bando, o bandos contrarios en mapas 39 y 40).

---

## 3. Reglas Oficiales del Servidor `ps_game`
Para que un duelo sea aceptado por el servidor, deben cumplirse las siguientes condiciones:
1. **Bando / Facción:** Mismo bando (Luz vs Luz o Furia vs Furia), o bandos contrarios exclusivamente en los mapas de arena/PvP libre (**Mapas 39 y 40**).
2. **Comercio (Trade):** Ninguno de los dos jugadores puede tener una ventana de comercio o intercambio abierta.
3. **Tiempo de Expiración:** La invitación a duelo caduca automáticamente a los **10 segundos** si no se responde.
4. **Estado:** Ninguno de los participantes puede estar muerto, montado en ciertas monturas no combatientes o en proceso de teletransporte.

---

## 4. Guía de Pruebas (Modo Web y Red Local)

1. **Iniciar servidor:**
   ```bash
   npm run dev
   ```
2. **Redirección de puertos ADB (si se prueba en dispositivos móviles USB):**
   ```bash
   adb -s <device1> reverse tcp:3000 tcp:3000
   adb -s <device2> reverse tcp:3000 tcp:3000
   ```
3. **Entrar al juego con dos cuentas distintas** (ej. `ovi` y `morg`, contraseñas correspondientes) de la misma facción.
4. **Seleccionar al otro jugador en pantalla** y pulsar el botón **"Retar a Duelo"**.
5. **Aceptar la invitación** en el segundo dispositivo.
6. **Secuencia esperada en los logs:**
   ```text
   [DUEL] TX 0x2401 duel invite targetCharId=...
   [DUEL] RX 0x2401 duel invite fromCharId=...
   [DUEL] TX 0x2402 duel response accept=true (val=1)
   [DUEL] RX 0x2402 len=... code=1
   [DUEL] RX 0x2407 (OP_DUEL_WINDOW)
   [DUEL] TX 0x2409 duel ready  <-- Enviado por retador y retado
   [DUEL] RX 0x2403 (OP_DUEL_START) -> Cuenta atrás 5s en HUD
   (Cuenta atrás: 5... 4... 3... 2... 1... 0)
   ⚔ ¡El duelo ha comenzado!
   [DUEL] RX 0x2405 (OP_DUEL_RESULT) -> al morir uno de los dos duelistas
   ```

---
*Documento registrado en el repositorio.*
