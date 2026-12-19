# GUÍA MAESTRA Y REGISTRO DE IMPLEMENTACIÓN — SHAIYA JECLAN MOBILE

Este documento consolida absolutamente todas las características, correcciones, mejoras y especificaciones técnicas implementadas en Shaiya JeClan Mobile hasta la fecha.

---

## 1. Correcciones Críticas de Personajes, Género y Armaduras (`Cambio 15`)
- **Separación estricta de género y arquetipos de armadura**:
  - En `/public/shaiya/`, los sufijos `f/r/m` en las mallas base (`character_*.bin`, `armor_*`) definen el arquetipo de armadura (p. ej. `humf` para Luchador/Defensor, `humm` para Curandero, `demf` para Guerrero/Guardián, `demr` para Cazador, `vimm` para Pagano/Oráculo, `elwr` para Ranger/Arquero, `viwr` para Asesino).
  - `resolvePrefixForSex` y `serverTupleToOption` ahora garantizan que **nunca se crucen las armaduras ni los roles entre clases** al alternar entre `Hombre (0)` y `Mujer (1)`.
  - La pantalla de creación de personajes (`StartupScreens.tsx`) sincroniza automáticamente el género con la clase seleccionada, mostrando indicadores claros `♂` / `♀` y evitando que un Luchador masculino aparezca bajo la etiqueta de Mujer.
- **Tuplas Oficiales `ps_game` (Family, Job, Sex)**:
  - Alianza de la Luz (`luz`):
    - Luchador (`family: 0, job: 0, sex: 0`, `humf`, Mandoble Nv.20)
    - Defensor (`family: 0, job: 1, sex: 0`, `humf`, Espada + Escudo Nv.10)
    - Ranger (`family: 1, job: 2, sex: 1`, `elwr`, Dagas Duales Nv.1)
    - Arquero (`family: 1, job: 3, sex: 1`, `elwr`, Arco Largo Nv.10)
    - Mago (`family: 1, job: 4, sex: 0`, `elmm`, Báculo Nv.20)
    - Curandero (`family: 0, job: 5, sex: 0`, `humm`, Báculo Sagrado Nv.20)
  - Unión de la Furia (`furia`):
    - Guerrero (`family: 3, job: 0, sex: 0`, `demf`, Lanza Nv.20)
    - Guardián (`family: 3, job: 1, sex: 0`, `demf`, Maza + Escudo Nv.10)
    - Asesino (`family: 2, job: 2, sex: 1`, `viwr`, Dagas Duales Sombra Nv.20)
    - Cazador (`family: 3, job: 3, sex: 0`, `demr`, Arco Compuesto Nv.20)
    - Pagano (`family: 2, job: 4, sex: 0`, `vimm`, Báculo Abisal Nv.20 + `Tormenta`)
    - Oráculo (`family: 2, job: 5, sex: 0`, `vimm`, Báculo Lunar Nv.10 + `Orbe Lunar`)
- **Migración y Curación de Cuentas**:
  - `loadStoredAccount()` y `applyCharacterToPlayer()` reparan automáticamente cualquier personaje guardado previamente con prefijos o armas erróneas, reasignando el prefijo y equipo legítimo de su clase.

---

## 2. Acceso Directo a Modo Local (`Cambio 16`)
- El botón **Entrar en Modo Local (Sin conexión)** en la pantalla de inicio de sesión (`StartupScreens.tsx`) ya no requiere fallar una conexión de red previa. Aparece accesible de forma inmediata y permite entrar al mundo offline sin bloqueos ni errores de IP.

---

## 3. Multijugador, Visibilidad, Grupo (7), Alianza (30) y PvP (`Cambio 14`)
- **Visibilidad global entre mapas**:
  - El panel de jugadores muestra tanto los conectados en el mapa actual como en otros mapas, con el botón **Ir junto** para teletransportarse instantáneamente al lado de un compañero o aliado.
- **Grupo y Alianza**:
  - Soporte completo para Grupos de hasta 7 miembros y Alianzas de hasta 30 miembros con EXP compartida (`party_kill_share`) y curación aliada.
- **Batallas y Duelos**:
  - Temporizadores de 30s con opción de cancelar invitaciones de duelo o grupo, y combate PvP activo tanto en mundos abiertos contra facciones opuestas como en las Arenas PvP (`25, 39, 40, 50, 60`).

---

## 4. Sistema Multiidioma (Español / Inglés / Rumano)
- Diccionario completo de interfaz, menús, habilidades, monstruos, NPCs y misiones (`src/i18n/uiStrings.ts` y `gameEntities.ts`) con selector instantáneo persistido en `localStorage`.

---

## 5. Postura de Piernas en Monturas y Editor `.GLB`
- Corrección automática de cinemática de piernas (`VIDL` / `VRUN`) sobre monturas para evitar que las rodillas o extremidades atraviesen el cuerpo del animal, y controles deslizantes en vivo para ajustar escala, rotación, offset, luz facial y corrección de color en avatares `.GLB` personalizados con `hideHead: true` por defecto.
