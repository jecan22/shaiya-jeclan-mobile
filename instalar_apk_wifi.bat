@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Instalar APK Shaiya JeClan Mobile por WiFi

rem ============================================================
rem  Instala el APK debug en 2 moviles por WiFi (adb inalambrico)
rem  Cada movil se identifica por su IP (numero largo).
rem  El PUERTO cambia cada vez que se reactiva la Depuracion
rem  inalambrica, asi que NO se confia en el puerto:
rem    1) Si ya esta conectado por esa IP, lo usa.
rem    2) Si no, busca el puerto actual por mDNS (WiFi local).
rem    3) Si no, prueba el ultimo puerto guardado.
rem    4) Si no, te pide el puerto o el CODIGO de vinculacion.
rem  El ultimo puerto que funciona se guarda en puerto_IP.txt
rem ============================================================

set "ADB=D:\Android\platform-tools\adb.exe"
set "APKDIR=D:\shaiya-jeclan-mobile\android\app\build\outputs\apk\debug"
set "DIR=%~dp0"

rem --- Moviles: IP + ultimo puerto conocido (solo como valor inicial) ---
set "IP1=100.92.30.79"
set "PORT1=37775"
set "IP2=192.168.18.19"
set "PORT2=40891"

if not exist "%ADB%" goto :noadb

rem --- APK mas reciente de la carpeta debug ---
set "APK="
for /f "delims=" %%F in ('dir /b /a-d /o-d "%APKDIR%\*.apk" 2^>nul') do if not defined APK set "APK=%APKDIR%\%%F"
if not defined APK goto :noapk

echo APK: %APK%
%ADB% start-server >nul 2>&1

set "SER1="
set "SER2="
set "RES1=SIN CONEXION"
set "RES2=SIN CONEXION"

call :resolver 1 %IP1% %PORT1%
call :resolver 2 %IP2% %PORT2%

echo.
echo ===== INSTALANDO =====
call :instalar 1
call :instalar 2

echo.
echo ===== RESUMEN =====
echo Movil 1 (%IP1%): %RES1%
echo Movil 2 (%IP2%): %RES2%
echo.
pause
exit /b 0


:resolver
set "N=%~1"
set "IP=%~2"
set "PORT=%~3"
if exist "%DIR%puerto_%IP%.txt" set /p PORT=<"%DIR%puerto_%IP%.txt"
set "SER="
set "MD="
echo.
echo ===== Movil %N% - IP %IP% =====

rem 0) quitar conexiones viejas/offline de esa IP (puertos antiguos)
for /f "tokens=1" %%S in ('%ADB% devices ^| findstr /b /c:"%IP%:" ^| findstr /c:"offline"') do %ADB% disconnect %%S >nul 2>&1

rem 1) ya conectado por esa IP (cualquier puerto)
for /f "tokens=1" %%S in ('%ADB% devices ^| findstr /b /c:"%IP%:" ^| findstr /c:"device"') do set "SER=%%S"
if defined SER echo   Ya conectado como %SER%& goto :res_ok

rem 2) puerto actual detectado por mDNS
for /f "tokens=3" %%A in ('%ADB% mdns services 2^>nul ^| findstr /c:"_adb-tls-connect" ^| findstr /c:"%IP%:"') do set "MD=%%A"
if defined MD echo   Puerto detectado por mDNS: %MD%
if defined MD call :conectar %MD%
if defined MD if "%CONN%"=="1" set "SER=%MD%" & goto :res_ok

rem 3) ultimo puerto conocido
call :conectar %IP%:%PORT%
if "%CONN%"=="1" set "SER=%IP%:%PORT%" & goto :res_ok

:preguntar
echo.
echo   No se pudo conectar a %IP%. El puerto cambia cada vez.
echo   En el movil: Ajustes - Opciones de desarrollador - Depuracion inalambrica.
echo     * Escribe el PUERTO que sale en "Direccion IP y puerto"  ej: 40891
echo     * Escribe C para emparejar con el CODIGO de vinculacion
echo     * ENTER sin escribir nada = saltar este movil
set "ANS="
set /p "ANS=  Puerto o C: "
if not defined ANS goto :res_skip
if /i "%ANS%"=="C" goto :emparejar
call :conectar %IP%:%ANS%
if not "%CONN%"=="1" goto :preguntar
set "SER=%IP%:%ANS%"
goto :res_ok

:emparejar
set "PP="
set "CODE="
set /p "PP=  Puerto de EMPAREJAMIENTO (el de Vincular dispositivo con codigo): "
set /p "CODE=  Codigo de 6 digitos: "
%ADB% pair %IP%:%PP% %CODE%
echo.
echo   Ahora escribe el puerto de conexion normal (el de Direccion IP y puerto).
goto :preguntar

:res_ok
(echo %SER:*:=%)>"%DIR%puerto_%IP%.txt"
set "SER%N%=%SER%"
set "RES%N%=CONECTADO"
exit /b

:res_skip
set "RES%N%=SALTADO"
exit /b


:conectar
set "CONN=0"
set "OUT="
for /f "delims=" %%O in ('%ADB% connect %~1 2^>^&1') do set "OUT=%%O"
echo   adb connect %~1  =^> !OUT!
echo !OUT!| findstr /i /c:"connected to" >nul && set "CONN=1"
exit /b


:instalar
set "N=%~1"
set "SERX=!SER%N%!"
if not defined SERX echo.& echo Movil %N%: sin conexion, se omite.& exit /b
set "ST="
for /f "tokens=2" %%T in ('%ADB% devices ^| findstr /b /c:"%SERX%"') do set "ST=%%T"
echo.
echo --- Movil %N% (%SERX%) estado: %ST% ---
if /i not "%ST%"=="device" set "RES%N%=NO LISTO (estado %ST%) - acepta el aviso en el movil"& exit /b
echo   Instalando, el APK pesa ~1 GB, puede tardar...
%ADB% -s %SERX% install -r "%APK%"
if errorlevel 1 (set "RES%N%=ERROR AL INSTALAR") else (set "RES%N%=INSTALADO OK")
exit /b


:noadb
echo No encuentro adb en %ADB%
pause
exit /b 1

:noapk
echo No hay ningun .apk en %APKDIR%
echo Compila primero con gradlew assembleDebug.
pause
exit /b 1
