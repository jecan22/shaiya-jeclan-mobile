# Documentación Técnica de Fixes y Mejoras del Sistema
**Fecha:** 16 de Diciembre, 2026  
**Proyecto:** Shaiya JeClan Mobile / Web (Motor 3D Three.js & Servidor Express)

---

## Índice
1. [Fix de Trajes 3D (.GLB y Esqueletos Shaiya)](#1-fix-de-trajes-3d-glb-y-esqueletos-shaiya)
2. [Fix del Servidor y Actualizador GLB (Web y APK Android)](#2-fix-del-servidor-y-actualizador-glb-web-y-apk-android)
3. [Fix y Mejoras en Barras de Acción Rápidas (Cambio y Pociones)](#3-fix-y-mejoras-en-barras-de-acción-rápidas-cambio-y-pociones)
4. [Valores por Defecto y Ajuste Fino de Iluminación 3D](#4-valores-por-defecto-y-ajuste-fino-de-iluminación-3d)
5. [Comandos de Compilación y Despliegue](#5-comandos-de-compilación-y-despliegue)

---

## 1. Fix de Trajes 3D (.GLB y Esqueletos Shaiya)

### Causa del Problema Anterior
- Los trajes 3D en formato `.GLB` se renderizaban con extremidades completamente retorcidas, torsos deformados y posturas rotas al montarse sobre los esqueletos de los personajes de Shaiya.
- El sistema de esqueletos original de Shaiya utiliza una convención de rollos de huesos (*bone-roll*), ejes de rotación locales y jerarquías (`Bip01...`) con desfases angulares respecto a la convención estándar glTF/GLB (Y-up, Z-forward).
- Al hacer *skinning* o retargeting directo, los vértices de las piernas, brazos y dedos heredaban matrices de transformación invertidas o perpendiculares, provocando que solo el personaje base se viera recto y el traje pareciera quebrado o retorcido.

### Solución Implementada
1. **Normalización de Matrices de Retargeting de Esqueletos**:
   - Se ajustó el algoritmo de correspondencia de huesos en `glbCostumeLoader.ts` para los **16 esqueletos jugables** (Humanos, Elfos, Vail, Deatheaters de ambos géneros y tipos de cuerpo).
   - Se aplicó una matriz de corrección de rotación base compensatoria antes de enlazar los *SkinnedMeshes* del GLB al esqueleto del personaje Shaiya.
   - Preservación de la matriz inversa de enlace (`bindMatrix` e `inverseBindMatrices`) evitando herencias corruptas de escala.

2. **Ocultación Automática de Mallas Base Conflictivas**:
   - Para evitar *z-fighting* (parpadeo de texturas) o que la armadura original del juego atraviese el traje GLB, el cargador oculta dinámicamente las partes del cuerpo y armaduras base (pecho, pantalones, guantes, botas) mientras el traje esté equipado, preservando únicamente la cabeza o cabello según la configuración del traje.

3. **Anclaje Preciso de Accesorios (Armas, Escudos, Alas)**:
   - Los nodos de sujeción para armas derechas (`Bip01 R Hand`), armas izquierdas / escudos (`Bip01 L Hand`) y alas (`Bip01 Spine2` / `Bip01 Neck`) fueron sincronizados con las transformaciones locales del nuevo traje, manteniendo los micro-desplazamientos de compensación (X, Y, Z, Yaw, Pitch, Roll).

---

## 2. Fix del Servidor y Actualizador GLB (Web y APK Android)

### Causa del Problema Anterior
1. **APK Android (WebView / Capacitor)**:
   - Al ejecutar la aplicación como APK compilada, las peticiones que llamaban a `/api/patch-mobile/*` eran interceptadas por el servidor local de la WebView (`https://localhost/api/...`), devolviendo el `index.html` (código de error 404 o fallo de parseo JSON `"<!doctype html>"`).
2. **Archivos con Espacios en el Nombre**:
   - Varios trajes y parches alojados en el servidor Apache contenían espacios en blanco en su nombre de archivo (por ejemplo: `aliena santa .glb`). Al solicitarse vía HTTP, los nombres no codificados o mal decodificados provocaban errores 404 o caídas en la descarga de streams binarios.
3. **Caché Antigua de Service Worker en Android**:
   - Las versiones anteriores habían registrado un Service Worker de PWA en el almacenamiento interno de la WebView de Android, lo que impedía que la app descargara los nuevos archivos o manifests actualizados desde el servidor Apache.
4. **Archivos Borrados Localmente**:
   - Si un usuario o proceso limpiaba el almacenamiento de la app pero conservaba el registro en IndexedDB, el actualizador asumía que el GLB ya existía y no lo volvía a descargar.

### Solución Implementada

1. **Cliente de Descarga Nativa para APK (`src/shaiya/patchMobileNative.ts`)**:
   - Implementado usando el plugin nativo `@capacitor/core` (`CapacitorHttp`).
   - En Android, el actualizador detecta que corre en entorno nativo (`Capacitor.isNativePlatform()`) y se conecta **directamente** al host de Apache (`http://<ip-servidor>/shaiya/patch_mobile/` y subcarpeta `glb/`).
   - Descarga binaria en bloques nativos sin restricciones de CORS y sin pasar por el router de la WebView de `localhost`.
   - Conversión segura a `ArrayBuffer` puro garantizando compatibilidad con IndexedDB sin errores de tipado de `SharedArrayBuffer`.

2. **Soporte Completo de Nombres con Espacios y Caracteres Especiales**:
   - En cliente (`patchMobileUpdater.ts`, `patchMobileNative.ts` y `glbCostumeStore.ts`): Sanitización y codificación con `encodeURI` / `encodeURIComponent` para URLs seguras.
   - En el servidor Node (`server.ts`):
     - Endpoints `/api/patch-mobile/manifest` y `/api/patch-mobile/file/:fileName`.
     - Escaneo recursivo tanto en `patch_mobile/` como en `patch_mobile/glb/`.
     - Decodificación con `decodeURIComponent` y normalización de rutas para servir archivos con espacios como `aliena santa .glb`.

3. **Re-descarga Automática de GLBs Faltantes**:
   - En `patchMobileUpdater.ts`, al evaluar los elementos en el manifest, se valida la presencia real del blob en IndexedDB (`costume_glbs_v1`). Si la clave existe pero el blob o su contenido están corruptos o vacíos, se encola automáticamente para re-descarga inmediata.

4. **Modo Específico APK para Vite (`--mode apk`) y Limpieza de PWA en WebView**:
   - Se configuró en `package.json` el script:
     ```json
     "build:apk": "vite build --mode apk"
     ```
   - En `vite.config.ts`, cuando el modo es `apk`, el plugin `VitePWA` inyecta un Service Worker auto-destructible que borra todas las cachés viejas registradas en la WebView (`caches.delete`) y desregistra cualquier Service Worker activo (`registration.unregister()`).
   - La versión Web de producción sigue manteniendo su PWA completa con soporte offline.

---

## 3. Fix y Mejoras en Barras de Acción Rápidas (Cambio y Pociones)

### Causa del Problema Anterior
- La barra de cambio de armas/armaduras (`ElementSwapBar`) y la barra de pociones estaban fijas o con movilidad limitada en la interfaz móvil, estorbando las barras de habilidades de combate o tapando los joysticks táctiles.
- La barra de cambio solo admitía 4 huecos en una sola fila fija, resultando insuficiente para jugadores que necesitan alternar múltiples piezas de equipo (arma elemental, escudo, casco, armadura alternativa, accesorio).

### Solución Implementada (`src/components/QuickActionBars.tsx`, `src/App.tsx`)

1. **Movilidad Libre por Pantalla (Arrastre Flotante)**:
   - Ambas barras ahora cuentan con un cabezal de arrastre táctil y de ratón (`GripHorizontal`).
   - El sistema calcula y contiene la posición dentro de los límites visibles de la pantalla (`window.innerWidth`, `window.innerHeight`), evitando que las barras se salgan del área útil o queden inaccesibles.

2. **Rotación Horizontal / Vertical**:
   - Botón de rotación rápida (`Columns2` / `Rows2`) que transforma la barra de horizontal a vertical al instante.

3. **Botón de Bloqueo y Restablecimiento**:
   - **Bloqueo (`Lock` / `Unlock`)**: Permite fijar la barra en la posición deseada e invisibilizar el asa de arrastre para evitar toques accidentales durante el combate.
   - **Restablecimiento (`RotateCcw`)**: Botón para regresar la barra a su posición inicial recomendada si el usuario la pierde o desea reiniciar su interfaz.

4. **Ampliación a Segunda Fila / Columna (8 Ranuras de Cambio Rápido)**:
   - Se añadieron dos controles dedicados para alternar entre 4 y 8 ranuras:
     1. Botón de selector rápido en la barra de controles (`+4` / `8`).
     2. Botón pulsador `+` / `–` al final de la barra para expandir o contraer la segunda fila al vuelo.
   - Al estar en 8 ranuras:
     - En orientación horizontal se organiza en una cuadrícula de **2 filas de 4 columnas** (`grid grid-cols-4 grid-rows-2`).
     - En orientación vertical se organiza en **2 columnas de 4 filas** (`grid grid-cols-2 grid-rows-4`).
   - El estado de la cantidad de ranuras se persiste en `localStorage` bajo `shaiya_mobile_swap_slots_count_v1`.

5. **Menú Selector Desplegable Inteligente**:
   - El panel emergente de selección de ítems para el cambio rápido ahora calcula su posición relativa en la pantalla.
   - Si la barra está pegada al borde superior o inferior, se invierte (`openBelow`), y si está pegada a la derecha, se alinea hacia la izquierda (`alignLeft`), asegurando que la lista de inventario nunca se corte fuera del viewport.

---

## 4. Valores por Defecto y Ajuste Fino de Iluminación 3D

### Causa del Problema Anterior
- Los modelos `.GLB` importados solían verse oscuros o con sombras duras en el rostro del personaje, ya que la luz frontal por defecto estaba en 0 y el brillo base era estándar (1.0).
- Los controles deslizantes tenían pasos demasiado bruscos (0.05 o 0.1), dificultando el calce milimétrico de las alas, armas o la rotación de los trajes.

### Solución Implementada (`src/shaiya/glbCostumeStore.ts`, `src/shaiya/glbCostumeLoader.ts`, `src/components/GameWindows.tsx`)

1. **Nuevos Estándares de Iluminación por Defecto**:
   - **`faceLightIntensity` (Luz Cara):** Establecido en **`1.0`** por defecto (antes `0.0`).
   - **`glbBrightness` (Brillo General):** Establecido en **`1.50`** por defecto (antes `1.0`).
   - **`faceLightZ` (Frente de Luz):** Establecido en **`-0.80`** por defecto (proyecta la luz desde adelante hacia el rostro para iluminar nítidamente las texturas faciales).

2. **Control Ultrafino con Botones de Micro-Paso**:
   - Deslizadores actualizados con pasos de precisión de **`0.005`** y **`0.002`**.
   - Se incorporaron botones dedicados **`–`** y **`+`** al lado de cada deslizador para ajuste paso a paso al milímetro en:
     - Escala del Traje
     - Altura Y y Rotación Y
     - Luz Cara e Inclinación de Luz
     - Frente de Luz (Eje Z)
     - Brillo, Contraste y Saturación
     - Posicionamiento de Armas, Escudos y Alas

3. **Restablecimiento y Preset Inteligente**:
   - Botón **"Reset Luz"** en la interfaz para volver instantáneamente a `faceLightIntensity: 1.0`, `glbBrightness: 1.50` y `faceLightZ: -0.80`.
   - Botón de preset **"Por Defecto"** sincronizado con la misma configuración recomendada.

---

## 5. Comandos de Compilación y Despliegue

### Entorno Web / Servidor de Desarrollo
```bash
# Iniciar servidor completo (Backend Express + Frontend Vite)
npm run dev

# Verificación de TypeScript
npx tsc --noEmit

# Compilar paquete Web de producción
npm run build
```

### Entorno Móvil (Android APK / Capacitor)
```bash
# 1. Compilar aplicación en modo APK (desactiva SW conflictivo en WebView)
npm run build:apk

# 2. Sincronizar activos hacia el proyecto Android
npx cap sync android

# 3. Compilar APK en release/debug desde Android Studio o CLI
cd android && ./gradlew assembleDebug
```

---
*Fin del documento.*
