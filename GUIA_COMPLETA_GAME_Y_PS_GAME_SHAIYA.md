GUIA COMPLETA DE game.exe (CLIENTE) Y ps_game.exe (SERVIDOR) - SHAIYA
Generada: 2026-12-17
Fuente: analisis automatico de Ghidra (proyecto "monturas": game.exe y ps_game.exe) + headers del repo shaiya-episode-6 (protocolo y estructuras).
Archivos hermanos: ANEXO_A_funciones_*.tsv (todas las funciones con offset), ANEXO_B_strings_*.tsv, ANEXO_C_estructuras_servidor.txt, ANEXO_D_decompilados\ (switches de paquetes).

INDICE
  1. Alcance y como leer este documento
  2. Arquitectura global y conexiones entre procesos
  3. SERVIDOR ps_game.exe: subsistemas y funciones
  4. CLIENTE game.exe: subsistemas y funciones
  5. Protocolo de red: catalogo de paquetes (cliente<->servidor)
  6. Despachadores de paquetes encontrados en los .exe (opcode -> funcion)
  7. Tablas de punteros a funciones (vtables / tablas de handlers)
  8. Formatos de archivo y recursos del cliente (que funcion carga que)
  9. Duelos, muertes y PvP (lo comprobado en pruebas reales)
 10. Guia de implementacion paso a paso en el port
 11. Lo que NO esta verificado

====================================================================================================
1. ALCANCE Y COMO LEER ESTE DOCUMENTO
====================================================================================================
- ps_game.exe es el servidor de mundo (C++ MSVC, IOCP, ODBC contra SQL Server, Lua). game.exe es el cliente (Direct3D 9, ejecutable protegido).
- Ambos estan SIN SIMBOLOS: solo ~6% de las funciones tienen nombre. Los nombres "Clase::Metodo" se infieren de los mensajes de log embebidos y son fiables.
- Cada funcion aparece como DIRECCION VIRTUAL (la que ves en Ghidra, base 0x00400000). Para implementar una funcion en el port: busca su direccion en el anexo,
  mira sus strings/APIs/llamadas y, si hace falta, descompilala en Ghidra (get_functions / decompile).
- "xrefs" = veces que otras partes referencian la funcion (alto = utilidad comun). "llama" = nº de funciones/APIs distintas que invoca.
- Los paquetes (seccion 5) vienen de los headers del repo shaiya-episode-6 (protocolo Episodio 6). NO se han comprobado uno a uno contra TU ps_game.exe:
  los que coinciden con un case de los switches se marcan en la seccion 6. Los que no, siguen siendo validos como referencia pero estan sin confirmar.
- Este documento NO contiene el codigo descompilado completo de 18.000 funciones (serian cientos de MB). Se entrega el CATALOGO COMPLETO con offsets (anexos) y el
  descompilado de los despachadores de paquetes. Para cualquier otra funcion, la direccion del anexo es la entrada para descompilarla bajo demanda.

====================================================================================================
2. ARQUITECTURA GLOBAL Y CONEXIONES ENTRE PROCESOS
====================================================================================================
Procesos del servidor (proyecto Ghidra incluye ps_login.exe, ps_session.exe, ps_game.exe):
  cliente game.exe --(TCP, login)--> ps_login.exe --(sesion)--> ps_session.exe
  cliente game.exe --(TCP, mundo)--> ps_game.exe --(ODBC)--> SQL Server (PS_GameData / PS_UserData...)
  ps_game.exe --(TCP interno)--> DBAgent (CClientToDBAgent) y GameLog (paquetes 0x04xx/0x05xx/0x09xx/0x0Axx/0x0Cxx de gameLog)
  puertos usados en el port: login 30800, mundo 30810 (servidor remoto 100.100.143.4); en el port movil el navegador/app pasa por server.ts (puente WebSocket->TCP).
Flujo del cliente (de los strings y la API de game.exe):
  1) arranque: gsSystem._Init, lectura de Config.cfg / registro (gsRegKey), carga de archivos Data/ via gsArchiveManager (gsZipArchive / gsVdiskArchive)
  2) ventana + Direct3D9 + shaders (ps_1_1 embebido) + audio (SMusic/SWaveFile)
  3) pantalla de login (login.wld), CSelectServer::OnSelect, conexion TCP (WSAAsyncSelect) y CNetWork para paquetes
  4) CWorldMgr::LoadCharacterData, carga de mapa (.WLD/SDungeonScene), modelos (.SMOD/.MLT/.MON/.ITM), efectos (.EFT), interfaz (.TGA)
Conexiones entre subsistemas del servidor (por mensajes de log): SWorker (IOCP) -> SDispatcher -> CUser (paquetes) -> CWorld/CZone/CMap -> CGameData/CItemDrop/CMarketMgr
  -> SDatabasePool/SDatabase (SQL) y CClientToDBAgent (DBAgent). LuaDispatcher llama a scripts Lua desde el mundo.

====================================================================================================
3. SERVIDOR ps_game.exe
====================================================================================================

Funciones totales: 5806 | con nombre real en Ghidra: 1708 | con nombre inferido por strings (Clase::Metodo): 61
Strings: 1646 | tablas de punteros a funciones: 26 | funciones con switch grande (>=12 casos): 28

--- Reparto por subsistema (nombre inferido; ver anexo para todas las funciones) ---
   3834 funciones    717997 bytes  Sincronizacion, hilos, memoria y tiempo (infra comun)
    470 funciones    102234 bytes  Usuarios y personajes (CUser): login, stats, movimiento
    418 funciones     87175 bytes  Mundo: mapas, zonas, regiones, portales, clima
    203 funciones     33828 bytes  Red IOCP: aceptacion, workers, UDP, sockets
    189 funciones     21887 bytes  Scripting Lua
    178 funciones     70184 bytes  Configuracion INI, comandos GM y utilidades
    175 funciones      9138 bytes  Sin clasificar (sin strings/APIs ni vecinos clasificados)
    166 funciones     28881 bytes  Servicio Windows, consola, logs y volcados de fallo
    105 funciones     38667 bytes  Items, drops, tienda, mercado, banco, intercambio
     23 funciones      2207 bytes  Base de datos: ODBC/SQL y enlace con DBAgent
     23 funciones      9922 bytes  Quests y NPC
     14 funciones     14384 bytes  Combate, skills, buffs, PvP, duelos, mobs
      8 funciones      5553 bytes  Grupos, gremios y alianzas

NOTA DE FIABILIDAD: la clasificacion "directo" se basa en strings y APIs que usa cada funcion (fiable); "propagado(n)" se deduce de a quien llama / quien la llama (orientativo). Los nombres Clase::Metodo salen de los mensajes de log del propio programa (fiables). Todo lo demas son direcciones sin nombre real.

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Sincronizacion, hilos, memoria y tiempo (infra comun)  (3834 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
005206a9      133   178    10  _free  APIs:GetLastError,HeapFree
00533879       51    41     3  __lock  APIs:EnterCriticalSection
00529428       76    38     2  __calloc_crt  APIs:Sleep
005293e3       69    26     2  __malloc_crt  APIs:Sleep
005205df      202    24     7  _malloc  APIs:HeapAlloc
0051c2b7       81    22     2  __time64  APIs:GetSystemTimeAsFileTime
005204ab       60    14     2  __unlock_file  APIs:LeaveCriticalSection
005285f4      121    12     8  __getptd_noexit  APIs:GetCurrentThreadId,GetLastError,SetLastError
00520438       65    12     2  __lock_file  APIs:EnterCriticalSection
00535027       39    10     1  __unlock_fhandle  APIs:LeaveCriticalSection
00534f87      146     8     6  ___lock_fhandle  APIs:EnterCriticalSection
0052534f      153     7     1  ___removelocaleref  APIs:InterlockedDecrement
005409c6       49     7     3  ___crtInitCritSecAndSpinCount  APIs:InitializeCriticalSectionAndSpinCount
0052000e      524     5    17  _realloc  APIs:GetLastError,HeapAlloc,HeapReAlloc
0052847f       52     5     3  ___set_flsgetvalue  APIs:TlsGetValue,TlsSetValue
00528687      279     4     9  __freefls@4  APIs:InterlockedDecrement
005294c2       82     4     2  __recalloc_crt  APIs:Sleep
00535bb7      790     3     3  ___sbh_free_block  APIs:HeapFree,VirtualFree
00525c87      767     3    13  __setlocale_set_cat  APIs:InterlockedDecrement
00549cb4      438     3    11  __chsize_nolock  APIs:GetLastError,GetProcessHeap,HeapAlloc,HeapFree
0053504e      386     3    11  __alloc_osfhnd  APIs:EnterCriticalSection,LeaveCriticalSection
005252c0      143     3     1  ___addlocaleref  APIs:InterlockedIncrement
0051cf9f       72     3     6  __endthread  APIs:CloseHandle,ExitThread
00520479       50     3     2  __lock_file2  APIs:EnterCriticalSection
005204e7       47     3     2  __unlock_file2  APIs:LeaveCriticalSection
0052ca9d      300     2    11  __getstream  APIs:EnterCriticalSection
00547500      272     2    10  __calloc_impl  APIs:HeapAlloc
0051d0a0      185     2    11  __beginthread  APIs:CreateThread,GetLastError,ResumeThread
0052bd38      152     2     9  ___updatetmbcinfo  APIs:InterlockedDecrement,InterlockedIncrement
00529514      146     2     8  __msize  APIs:HeapSize
005287b6      110     2     4  __freeptd  APIs:TlsGetValue,TlsSetValue
00529474       78     2     2  __realloc_crt  APIs:Sleep
0052845f       26     2     1  ___fls_getvalue@4  APIs:TlsGetValue
0053d01d      930     1    10  ___init_ctype  APIs:GetCPInfo,InterlockedDecrement
0053cd57      710     1     6  ___init_monetary  APIs:InterlockedDecrement
0054a788      527     1    13  __dospawn  APIs:CloseHandle,CreateProcessA,GetExitCodeProcess,GetLastError
0053cacc      458     1     6  ___init_numeric  APIs:InterlockedDecrement
0052c07b      399     1    13  __setmbcp  APIs:InterlockedDecrement,InterlockedIncrement
005258d9      378     1     7  __setlocale_get_all  APIs:InterlockedDecrement
00535f7d      264     1     1  ___sbh_alloc_new_group  APIs:VirtualAlloc
0051e15c      176     1    10  __beginthreadex  APIs:CreateThread,GetLastError
00535ecd      176     1     4  ___sbh_alloc_new_region  APIs:HeapAlloc,HeapFree,HeapReAlloc,VirtualAlloc
0052557f      170     1     9  __free_locale  APIs:InterlockedDecrement
0051e0d9      131     1    11  __threadstartex@4  APIs:ExitThread,GetCurrentThreadId,GetLastError
0051d029      119     1    10  __threadstart@4  APIs:ExitThread,GetLastError
00533730       87     1     2  __mtdeletelocks  APIs:DeleteCriticalSection
00535b39       78     1     1  ___sbh_heap_init  APIs:HeapAlloc
00523fb3       69     1     3  _clock  APIs:GetSystemTimeAsFileTime
005284d0       61     1     3  __mtterm  APIs:TlsFree
0051e05b       60     1     5  __endthreadex  APIs:ExitThread
00523ff8       57     1     2  ___inittime  APIs:GetSystemTimeAsFileTime
005311c0       48     1     1  __heap_init  APIs:HeapCreate
00520565      122     0     5  __heap_alloc  APIs:HeapAlloc
0053c9db      121     0     5  ___init_time  APIs:InterlockedDecrement
0054a02f       76     0     3  __set_fmode  APIs:InterlockedExchange
005293a8       38     0     1  wait_a_bit  APIs:Sleep
004efdc0      238   168     9  "%s %s "  APIs:EnterCriticalSection,GetLocalTime,LeaveCriticalSection
00415480      151    94     4    APIs:EnterCriticalSection,LeaveCriticalSection
00427cf0      313    85     5    APIs:InterlockedDecrement
00401000        8    65     1    APIs:DeleteCriticalSection
  ... y 908 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Usuarios y personajes (CUser): login, stats, movimiento  (470 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
005452f0     2971     2    25  composeDeclaration
004d8210      557     1     8  CGameData::LoadStatus
00541dfc      361     1     5  ___crtMessageBoxA  APIs:GetProcAddress,LoadLibraryA
005439fb      180     1     3  getEnumType
00513630       82    27     2  "upvalue"
00516a40      260    18     8  "chunk has too many syntax levels"
004a4710      277     4     4  "SetInitialState - state[%d] find not"
00518000      125     4     3  "chunk has too many syntax levels"
00414060      749     3    18  "LeaveUser() not where(%), %s"  APIs:EnterCriticalSection,GetTickCount,LeaveCriticalSection
005013a0      452     3     4  "m2exp / (32 - 0) < ta"
00513e50      691     2    11  "%s:%d: %s"
0041a960      408     2     3  "== Zone[%x] Status :"  APIs:EnterCriticalSection,LeaveCriticalSection
005161e0      314     2    10  "ambiguous syntax (function call x new statement)"
0050a590      207     2     9  "no function environment for tail call at level %d"
0047be40     4404     1    32  "Error Char Load : InvenItem type=%d, typeid=%d"  APIs:GetTickCount
00480d20     4203     1    42  "Grow,%d->%d"
00483430     3506     1    29  "%d,(%4.2f,%4.2f,%4.2f)->%d,(%4.2f,%4.2f,%4.2f)"  APIs:GetTickCount,InterlockedExchange,LeaveCriticalSection
004bec40     2383     1    21  "ConditionType : %d "
00474940     1957     1    38  "WHERE_CONNECT Error Packet=%x, Char=%s, Cnt=%d"  APIs:GetTickCount
004a29b0     1418     1     8  "MoveRandom"  APIs:EnterCriticalSection,InitializeCriticalSectionAndSpinCount,LeaveCriticalSection
0040d750     1356     1    25  "connect mgr %d"  APIs:GetPrivateProfileStringA,GetTickCount,Sleep
00402240      742     1     7  "discon mgr ((%d,%d, %I64d,%I64d)"  APIs:InterlockedExchange
004013f0      659     1    12  "m_bReSession ok"  APIs:GetTickCount,InterlockedExchange
00517510      619     1    12  "'%s' expected"
0040d060      560     1     8  "Call save all waiting..."  APIs:GetTickCount,Sleep
00414370      387     0    12  "LeaveUser() not where(%), %s"  APIs:EnterCriticalSection,GetTickCount,LeaveCriticalSection

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Mundo: mapas, zonas, regiones, portales, clima  (418 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
00413b30      847     2    15  CWorld::LoginUser  APIs:EnterCriticalSection,LeaveCriticalSection
0041c700      638     1    16  CZone::EnterUser
004148a0      406     1     7  CWorld::ZoneLeaveUserMoveLocal  APIs:EnterCriticalSection,GetTickCount,LeaveCriticalSection
00456910      405     1    10  CUser::ZoneEnterUserMove  APIs:EnterCriticalSection,InterlockedIncrement,LeaveCriticalSection
00414510      238     1     6  CWorld::WaitUser  APIs:EnterCriticalSection,LeaveCriticalSection
00414600      155     1     6  CWorld::WaitUserFromZone  APIs:EnterCriticalSection,LeaveCriticalSection
004a9f30      446     9     6  "map/set<T> too long"
004b0360      453     8     6  "map/set<T> too long"
004452c0      647     6     9  "invalid map/set<T> iterator"
0043b9d0      647     3     9  "invalid map/set<T> iterator"
0043bf40      647     3     9  "invalid map/set<T> iterator"
004eb7e0      655     2     9  "invalid map/set<T> iterator"
00405030      647     2     9  "invalid map/set<T> iterator"
0040edc0      647     2     9  "invalid map/set<T> iterator"
0040f330      647     2     9  "invalid map/set<T> iterator"
00415ed0      647     2     9  "invalid map/set<T> iterator"
004181d0      647     2     9  "invalid map/set<T> iterator"
0041eca0      647     2     9  "invalid map/set<T> iterator"
0041f1e0      647     2     9  "invalid map/set<T> iterator"
0041f720      647     2     9  "invalid map/set<T> iterator"
004459a0      647     2     9  "invalid map/set<T> iterator"
00451030      647     2     9  "invalid map/set<T> iterator"
00452820      647     2     9  "invalid map/set<T> iterator"
0040de10      546     2     6  "map/set<T> too long"
004ebab0      511     2     6  "map/set<T> too long"
0040f990      495     2     6  "map/set<T> too long"
0040ff00      495     2     6  "map/set<T> too long"
00416b70      495     2     6  "map/set<T> too long"
0041b330      495     2     6  "map/set<T> too long"
0041fe00      495     2     6  "map/set<T> too long"
00420370      495     2     6  "map/set<T> too long"
004208e0      495     2     6  "map/set<T> too long"
00420d00      495     2     6  "map/set<T> too long"
0043ca90      495     2     6  "map/set<T> too long"
0043d000      495     2     6  "map/set<T> too long"
00446fe0      495     2     6  "map/set<T> too long"
00447470      495     2     6  "map/set<T> too long"
00447840      495     2     6  "map/set<T> too long"
00447ce0      495     2     6  "map/set<T> too long"
00448060      495     2     6  "map/set<T> too long"
00451740      495     2     6  "map/set<T> too long"
00452d90      495     2     6  "map/set<T> too long"
0043d540      490     2     6  "map/set<T> too long"
0042de40     6421     1    16  "data/Obelisk.ini"
00482630     3522     1    20  "CharInfo"  APIs:GetTickCount,LeaveCriticalSection
004dcf10     2408     1    13  "data/MobCreate.ini"
0042c100     2253     1     8  "%s map open failed"
0042d3e0     2014     1     8  "SET_ZONE_%d"  APIs:GetPrivateProfileStringA
004aafc0      812     1    10  "invalid map/set<T> iterator"
004aa870      811     1    10  "invalid map/set<T> iterator"
004de8e0      784     1     9  "invalid map/set<T> iterator"
00439ce0      647     1     9  "invalid map/set<T> iterator"
0044aa40      647     1     9  "invalid map/set<T> iterator"
0044ae80      647     1     9  "invalid map/set<T> iterator"
0044b210      647     1     9  "invalid map/set<T> iterator"
0044b5a0      647     1     9  "invalid map/set<T> iterator"
004aac60      647     1     9  "invalid map/set<T> iterator"
004ca810      647     1     9  "invalid map/set<T> iterator"
004135b0      531     1     7  "GetZoneByMapID Error, MapID=%d, ID=%s, Char=%s"  APIs:EnterCriticalSection,LeaveCriticalSection
00439960      495     1     6  "map/set<T> too long"
  ... y 7 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Red IOCP: aceptacion, workers, UDP, sockets  (203 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004e9980      284     6     6  SAcceptor::StartAcception  APIs:SetEvent,WSASocketA,listen,setsockopt
004f2ce0      262     5     8  SUdp::Send  APIs:EnterCriticalSection,GetLastError,LeaveCriticalSection,WSAGetLastError
004f1b70      301     4    11  SWorker::Send  APIs:EnterCriticalSection,InterlockedDecrement,LeaveCriticalSection,WSAGetLastError
004f1a40      302     3    10  SWorker::Recv  APIs:WSAGetLastError,WSARecv
004ef3d0      433     2    12  SAgent::OnAccept  APIs:WSAGetLastError,closesocket,getpeername
004ef600      315     2     9  SAgent::Disconnect
004f28e0      253     2     8  SWorker::RecvPost
004f3010       56     2     3  SUdp::Run  APIs:WaitForSingleObject
004f2440      915     1    18  SWorker::Run  APIs:EnterCriticalSection,GetQueuedCompletionStatus,LeaveCriticalSection,WSAGetLastError
004f1870      449     1    11  SWorker::IOAccept  APIs:EnterCriticalSection,GetLastError,LeaveCriticalSection,setsockopt
004e9c50      310     1     7  SAcceptorEx::StartAcception  APIs:WSASocketA,listen,setsockopt
004f2280      294     1    11  SWorker::IOSend  APIs:EnterCriticalSection,LeaveCriticalSection,WSAGetLastError
004ed9a0      286     1     8  SDispatcher::Run  APIs:EnterCriticalSection,GetLastError,GetQueuedCompletionStatus,LeaveCriticalSection
004f27e0      242     1     9  SWorker::AcceptPost  APIs:EnterCriticalSection,GetLastError,LeaveCriticalSection
004e9ae0      219     1     7  SAcceptor::Run  APIs:WSAAccept,WSAGetLastError,WaitForMultipleObjects,WaitForSingleObject
004f2f60      163     1     4  SUdp::Recv  APIs:inet_ntoa,ntohs,recvfrom
004f2df0      361     0    11  SUdp::Send  APIs:EnterCriticalSection,GetLastError,LeaveCriticalSection,WSAGetLastError
004ed0e0      107   617     3    APIs:closesocket
004ec760       55    89     1    APIs:closesocket
004ec680      120    11     4    APIs:DeleteCriticalSection,closesocket
004ed8b0       66     7     3    APIs:PostQueuedCompletionStatus
00401d00      162     5     7    APIs:WSACleanup
004ed560       64     5     2    APIs:PostQueuedCompletionStatus
004f1570       64     5     2    APIs:PostQueuedCompletionStatus
004ec950      387     4     8    APIs:WSASocketA,closesocket,connect,gethostbyname
00401360       74     4     3    APIs:ntohs
004f0e50      203     3     7    APIs:WSAStartup
004e9900       67     3     3    APIs:CloseHandle,closesocket
004f9970       64     3     2    APIs:PostQueuedCompletionStatus
004f15f0       41     3     1    APIs:CreateIoCompletionPort
004e9be0       25     3     1    APIs:closesocket
00407730      204     2     3    APIs:gethostbyname
004e97a0       64     2     3    APIs:bind,htonl,htons
004ef1b0       19     2     1    APIs:WSASocketA
004ecae0      358     1     6    APIs:WSASocketA,closesocket,connect,htons
004ecda0      266     1     8    APIs:closesocket,connect,htons,ioctlsocket
004f0f90      171     1     1  "SContext=%d(%d/%d) SContextSend=%d(%d/%d) SContextAccept=%d(%d/%d) SPacketBuffer.."
004ed800       94     1     4    APIs:InterlockedIncrement,PostQueuedCompletionStatus
004ed860       66     1     3    APIs:PostQueuedCompletionStatus
004ec7b0       57     1     1    APIs:getpeername
004ec7f0       53     1     1    APIs:getpeername
00408b00       49     1     2    APIs:htons
004ed530       42     1     1    APIs:CreateIoCompletionPort
004f1540       42     1     1    APIs:CreateIoCompletionPort
004ed3d0       32     1     1    APIs:PostQueuedCompletionStatus
004f99b0       25     1     1    APIs:PostQueuedCompletionStatus
004f2b00      245     0     9    APIs:bind,closesocket,htonl,htons
004f9a10       87     0     3    APIs:InterlockedIncrement,PostQueuedCompletionStatus
004e9800       60     0     2    APIs:WSAAccept
004f2c00       45     0     2    APIs:htons,inet_addr
004e9d90       39     0     1    APIs:closesocket
004ea220       39     0     1    APIs:closesocket
004e9840       35     0     1    APIs:closesocket
004f2aa0       27     0     1    APIs:closesocket
004e9750       25     0     1    APIs:closesocket

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Scripting Lua  (189 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004c7510      192     4    10  LuaDispatcher::Call
004c75d0      223     2    10  LuaDispatcher::Call
004c7460      164     2    10  LuaDispatcher::Call
004c76b0      260     1    10  LuaDispatcher::Call
004c73d0      133     1     9  LuaDispatcher::Call
004caf60      297     7     5  "LuaDispatcher<T>::OnError : szError == NULL"
0050b2a0       89     2     6  "Lua function expected"
004c77c0      478     1    15  "LuaMob"
0050b3b0      241     1     7  "newproxy"
004cb180       95     1     4  "LuaMob"
004cb120       92     1     6  "LuaMob"
004cb090       90     1     4  "LuaMob"

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Configuracion INI, comandos GM y utilidades  (178 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
005283e4      114    39     4  __decode_pointer  APIs:GetModuleHandleW,GetProcAddress,TlsGetValue
00528369      114    22     4  __encode_pointer  APIs:GetModuleHandleW,GetProcAddress,TlsGetValue
00526414       48     5     2  __crt_waiting_on_module_handle  APIs:GetModuleHandleW,Sleep
0052850d      207     4    10  __initptd  APIs:GetModuleHandleW,GetProcAddress,InterlockedIncrement
00528830      397     1    13  __mtinit  APIs:GetCurrentThreadId,GetModuleHandleW,GetProcAddress,TlsAlloc
00530f7e      187     1     4  __setargv  APIs:GetModuleFileNameA
0052646d       43     1     2  ___crtCorExitProcess  APIs:GetModuleHandleW,GetProcAddress
00533259       41     1     3  __ms_p5_mp_test_fdiv  APIs:GetModuleHandleA,GetProcAddress
005408af      264     0    11  rand_s  APIs:FreeLibrary,GetLastError,GetProcAddress,InterlockedExchange
0052834f       26     0     2  __crt_wait_module_handle  APIs:GetModuleHandleW
005007f0     2329    19    16  "C:\\cygwin\\home\\D6VAA1\\dev\ ew\\corelib2\\win32\\gmp\\mpn\\generic\ div_qr.c"
004fefc0      709     3    11  "C:\\cygwin\\home\\D6VAA1\\dev\ ew\\corelib2\\win32\\gmp\\mpz\\pprime_p.c"
0040bd70     2709     2    11  ".\\data\\ServerCmd.ini"  APIs:EnterCriticalSection,LeaveCriticalSection,WritePrivateProfileStringA
00411560       90     2     3  ".\\data\\MobID.ini"  APIs:WritePrivateProfileStringA
00409460     8077     1    43  "cmd server info %s "  APIs:EnterCriticalSection,GetPrivateProfileStringA,GetTickCount,InterlockedExchange
005019c0      960     1     9  "C:\\cygwin\\home\\D6VAA1\\dev\ ew\\corelib2\\win32\\gmp\\mpn\\generic\\mul_fft.c"
0040c810      748     1     9  "<Cmd input> %s"  APIs:EnterCriticalSection,LeaveCriticalSection
00480ab0      624     1    13  "%d->%d"
0040d410      414     1    14  ".\\Config\\ps_game.ini"  APIs:GetPrivateProfileStringA
0040d2a0      363     1     7  "GERMANY"  APIs:GetPrivateProfileStringA,gethostbyname
004bd9e0      356     1    10  "data/mob_ai.ini"
0040bba0      311     1     6  ".\\data\\ServerCmd.ini"  APIs:WritePrivateProfileStringA
00427f80      243     1     4  "gm cmd mmakeall ok : %s, %d"
004efaf0      181     1     3    APIs:CreateDirectoryA
004efbb0      181     1     3    APIs:CreateDirectoryA
004114e0      122     1     4  ".\\data\\MobID.ini"  APIs:FindFirstFileA,GetPrivateProfileIntA,WritePrivateProfileStringA
00408ef0       95     1     5  "==================  start game server  ============= "  APIs:GetModuleHandleA,GetTickCount

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Sin clasificar (sin strings/APIs ni vecinos clasificados)  (175 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Servicio Windows, consola, logs y volcados de fallo  (166 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0051b020      296    89     8  __invoke_watson  APIs:GetCurrentProcess,IsDebuggerPresent,SetUnhandledExceptionFilter,TerminateProcess
00528145      410     9    10  __NMSG_WRITE  APIs:GetModuleFileNameA,GetStdHandle,WriteFile
00520229      279     9     7  _abort  APIs:SetUnhandledExceptionFilter,UnhandledExceptionFilter
0051f1c1     1843     2    17  __write_nolock  APIs:GetConsoleCP,GetConsoleMode,GetLastError,WideCharToMultiByte
005321ea      839     1    16  FindHandler
005295b7      582     1     8  __ioinit  APIs:GetFileType,GetStartupInfoA,GetStdHandle,SetHandleCount
004fb7b0      514     1     9  SServiceControl::ServiceStart  APIs:CloseServiceHandle,GetTickCount,OpenSCManagerA,OpenServiceA
00526e35      262     1     6  ___report_gsfailure  APIs:GetCurrentProcess,IsDebuggerPresent,SetUnhandledExceptionFilter,TerminateProcess
0051fc49      197     1     5  __getch_nolock  APIs:GetConsoleMode,ReadConsoleInputA,SetConsoleMode
004fbbf0      122     1     1  SService::StartApplication
004fbfd0      119     1     2  SService::Start  APIs:StartServiceCtrlDispatcherA
0051ae9d       13     6     0  "Unknown exception"
004fb1a0       85     5     3    APIs:CloseServiceHandle,OpenSCManagerA,OpenServiceA
004ee2c0      338     4     5    APIs:GetThreadContext,StackWalk
004f6520      269     3     6  "<Console output> %s"
00408ba0       62     3     0  "shutdown application"
004ee490      810     2    13  " Stack trace(all thread) failed..................... "  APIs:CloseHandle,GetCurrentProcess,GetModuleHandleA,OpenThread
004f6210      764     2    10  "<Console input> %s"  APIs:EnterCriticalSection,LeaveCriticalSection
004f5cc0      411     2     4  "%s(%d) "  APIs:EnterCriticalSection,LeaveCriticalSection
00402120      282     2    11  "server shutdown Connection INFO : %s"  APIs:SetEvent
004edd60      264     2     5  "%s, loaded at 0x%08x - %02d/%02d/%02d %02d:%02d:%02d "  APIs:GetModuleFileNameA
004e22c0     1156     1    16  "Shaiya Session Server"  APIs:GetCurrentDirectoryA,GetLocalTime,SetCurrentDirectoryA
004ee9b0      483     1    15  "Stack trace end.....................  "  APIs:GetCurrentProcess,GetCurrentThread,MoveFileExA,SymCleanup
004ee7d0      468     1    16  "================================================================  "  APIs:CloseHandle,GetCurrentProcess,GetCurrentThread,GetCurrentThreadId
004ee100      447     1     7  "<unknown symbol>"  APIs:SymGetLineFromAddr,SymGetModuleInfo,SymGetSymFromAddr,wsprintfA
004f5e90      395     1     1  "/shutdown"
004fb2c0      202     1     7    APIs:CloseServiceHandle,ControlService,DeleteService,OpenSCManagerA
004e12f0      186     1     5  ".\\Log\\PS_GAME__system.log"  APIs:GetLocalTime
004fb200      184     1     5    APIs:ChangeServiceConfig2A,CloseServiceHandle,CreateServiceA,OpenSCManagerA
004fb9c0      106     1     4    APIs:CloseServiceHandle,ControlService,OpenSCManagerA,OpenServiceA
004eebb0       68     1     1    APIs:SetUnhandledExceptionFilter
004edcf0       24     1     1    APIs:SetUnhandledExceptionFilter
004fb590      227     0     6    APIs:CloseServiceHandle,ControlService,GetTickCount,OpenSCManagerA
004e1240      169     0     5  "%s__%s.log"  APIs:GetLocalTime
004fb3b0      156     0     4    APIs:ChangeServiceConfig2A,CloseServiceHandle,OpenSCManagerA,OpenServiceA
004fba30      106     0     4    APIs:CloseServiceHandle,ControlService,OpenSCManagerA,OpenServiceA
004ee430       79     0     5    APIs:GetCurrentProcess,GetCurrentThread,SymCleanup,SymInitialize

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Items, drops, tienda, mercado, banco, intercambio  (105 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
00440b90      425     7     9  CMarketMgr::AddCharResultMoney  APIs:InterlockedIncrement
00440a50      307     6     8  CMarketMgr::AddCharResultItem
004dbd00      895     2    12  CGameData::LoadProductList
004da950     4564     1    10  CGameData::LoadConstItem
00437960     1629     1     9  CGuildMgr::InitGuildHouseIniFile  APIs:GetPrivateProfileIntA,GetPrivateProfileStringA
00406340     1092     1    12  CClientToDBAgent::PacketMarket  APIs:GetTickCount,InterlockedExchange
004d69f0     1004     1    12  CItemDrop::InitItemCreate
004d7e79      909     1     7  CGameData::LoadBaseItem
004d6df0      884     1    13  CItemDrop::InitRandomItemsCreate
00444410      682     1     9  CMarketMgr::AddConcertMarket
004da720      546     1     8  CGameData::LoadConstMobItem
004d8440      467     1     8  CGameData::LoadExp
00441ca0      383     1     6  CMarketMgr::SearchMarket
004d6700      351     1     4  CItemDrop::InitSequenceItemCreate  APIs:GetPrivateProfileIntA
0043fda0      307     1     8  CMarketMgr::LoadCharResultItem
00441f30      304     1     6  CMarketMgr::SearchCharName
004dc0c0      264     1     6  CGameData::InitItemEnchant  APIs:GetPrivateProfileIntA
00441e20      260     1     6  CMarketMgr::SearchFirstItemID
004d7e20       89     1     3  CGameData::LoadBaseItem
004d7180     1175     0    14  CItemDrop::InitItemCreate
004dc1d0       77     0     3  CGameData::InitItemEnchant
00515c00      621     2    14  "'%s' expected"
004862b0     2503     1    40  "PROTOCOL_MARKET_ITEM_REGISTER CreateMarket Error"  APIs:GetTickCount
0040b500     1682     1    11  ".\\data\\ServerCmd.ini"  APIs:EnterCriticalSection,GetPrivateProfileIntA,GetPrivateProfileStringA,LeaveCriticalSection
0040cb00     1288     1    10  "cmdview killcnt v=%d, s=%d, p=%d, keep"  APIs:EnterCriticalSection,LeaveCriticalSection
00405e00     1285     1    18  "Error Guild Load : BankItem type=%d, typeid=%d"  APIs:EnterCriticalSection,LeaveCriticalSection
004090c0      923     1     1  "/quitt"
004dc21d      242     1     4  "WeaponStep%02d"  APIs:GetPrivateProfileIntA
00515a50      198     1    10  "'%s' expected"

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Base de datos: ODBC/SQL y enlace con DBAgent  (23 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004f8340      301     6     7  SDatabase::GetErrorMsg
004f45d0      111     3     3  SDatabasePool::Reconnect
00405d10      240     1     8  CClientToDBAgent::PacketUserConnect  APIs:EnterCriticalSection,InterlockedIncrement,LeaveCriticalSection
00405bf0      233     1     7  CClientToDBAgent::PacketSystemConnect  APIs:InterlockedExchange
004f9b00      117     1     4  SDBDispatcher::Run  APIs:GetLastError,GetQueuedCompletionStatus
00402580       57     1     2  "connect dbagent %d"

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Quests y NPC  (23 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0042fb50      451     1     8  "npc guard move block map=%d npctype=%d,npctypeid=%d posx=%.3f,posz=.3f"  APIs:InterlockedIncrement
004e0ca0      247     1     8  "data/NpcQuest.SData"
004dc310     2567     0    19  "data/NpcQuest.SData"

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Combate, skills, buffs, PvP, duelos, mobs  (14 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004d8620     3099     1    11  CGameData::LoadConstSkill
004d9240     2912     1    11  CGameData::LoadConstMobSkill
004d9da0     2364     1    12  CGameData::LoadConstMob
00461d10     2508    12    17  "## ReduceDamage Error %s, %d, %s"  APIs:EnterCriticalSection,LeaveCriticalSection
0041ddc0      170     5     5  "LeaveDead( CDead *pDead ) NOT FOUND %d"
00481f50     1701     1    20  "CureEventOn"  APIs:EnterCriticalSection,LeaveCriticalSection
004d7ae0      815     1     5  "data/KillStatus.SData"
004f6630      445     1     9  " . "  APIs:SetConsoleCtrlHandler,Sleep
0041dce0      216     1     5  "DEAD... %d"

----------------------------------------------------------------------------------------------------
[ps_game] SUBSISTEMA: Grupos, gremios y alianzas  (8 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0047fd10     2253     1    21  "NORMAL"  APIs:GetTickCount,LeaveCriticalSection
0047f400     2170     1    20  "NORMAL"  APIs:GetTickCount,LeaveCriticalSection
00438710      439     1    11  "RemoveGuildZeroUser, ID=%d, GuildName=%s"  APIs:EnterCriticalSection,LeaveCriticalSection

====================================================================================================
4. CLIENTE game.exe
====================================================================================================

Funciones totales: 11723 | con nombre real en Ghidra: 708 | con nombre inferido por strings (Clase::Metodo): 101
Strings: 5688 | tablas de punteros a funciones: 0 | funciones con switch grande (>=12 casos): 45

--- Reparto por subsistema (nombre inferido; ver anexo para todas las funciones) ---
   3358 funciones   1188238 bytes  Render 3D: Direct3D, texturas, shaders, modelos
   2546 funciones    159370 bytes  Sin clasificar (sin strings/APIs ni vecinos clasificados)
   1304 funciones    286922 bytes  Sistema: ventana principal, registro, INI, logs
   1167 funciones    316951 bytes  Infra comun: memoria, hilos, tiempo, COM/OLE
    554 funciones    120556 bytes  Archivos y paquetes de datos (Data/, zip, vdisk, SAH)
    507 funciones    100036 bytes  Mundo, mapas y escenas (.WLD, dungeon, zonas)
    431 funciones    189643 bytes  Audio: musica, efectos de sonido, streams
    421 funciones     77073 bytes  Red: conexion, paquetes y manejadores de mensajes del servidor
    415 funciones    170251 bytes  Datos de juego: items, skills, NPC, quests (CDataFile)
    296 funciones    124592 bytes  Efectos visuales y particulas (.EFT)
    292 funciones    116587 bytes  Interfaz de usuario: ventanas, botones, chat, inventario
    211 funciones     75818 bytes  Entrada: teclado, raton, IME
    173 funciones     95106 bytes  Cifrado, CRC y proteccion (gsEnc, Themida/Oreans, NPS)
     48 funciones     17571 bytes  Animacion de modelos (personajes, monstruos, armas)

NOTA DE FIABILIDAD: la clasificacion "directo" se basa en strings y APIs que usa cada funcion (fiable); "propagado(n)" se deduce de a quien llama / quien la llama (orientativo). Los nombres Clase::Metodo salen de los mensajes de log del propio programa (fiables). Todo lo demas son direcciones sin nombre real.

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Render 3D: Direct3D, texturas, shaders, modelos  (3358 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
005d5780      729     8    11  SModel::Load
005d6a40      246     7     6  STexture::Load
005cc000      755     3    15  SDungeonScene::Load
005d6b40      275     2     6  STexture::LoadDetail
005d7230      615     1    13  SWater::Load
00422b90     1463   121    15    APIs:timeGetTime
004dc9a0     2494    76    11  "cancel_button.tga"
006714c6      259    61     8  "DisableD3DXPSGP"  APIs:IsProcessorFeaturePresent
00552860     3047    45    12  "chat_check.tga"
0065def5      213    44     4  "D3DXDoNotMute"  APIs:GetModuleHandleA,GetProcAddress,LoadLibraryA
00517250      244    24     2  "data/interface"
0043fb80      811    16     6    APIs:timeGetTime
004057c0     1021    14     4    APIs:QueryPerformanceCounter,QueryPerformanceFrequency,timeGetTime
0040da10      231    13     9  ".\\SAFile.cpp"
0042e080     1236    11     5  "talk1_close_button.tga"
006a2261     1725    10    14  "double"
00419800     1679     8     5    APIs:timeGetTime
004983d0       27     8     1    APIs:timeGetTime
004d6ee0      941     7     6    APIs:timeGetTime
0053a5d0      868     7     8  "talk1_close_button.tga"
004185a0      525     7     3    APIs:timeGetTime
0040db00      384     7     9  ".\\SAFile.cpp"
004983f0      210     7     4    APIs:timeGetTime
0044f280     1975     6    30  "data/interface"
00612490      224     6     3    APIs:GetTickCount,QueryPerformanceCounter,QueryPerformanceFrequency
00574f90     1648     4    26  "%s000%d.JPG"  APIs:BitBlt,CreateCompatibleBitmap,CreateCompatibleDC,CreateDirectoryA
0042f780      968     4    13  "Data/Item/DDS/reflection.dds"
00439390      739     4     5    APIs:timeGetTime
00527e30     3265     3     3  "data/interface"
004c2c30     2042     3     9  "talk1_close_button.tga"
006e1695     1950     3    10  "too many texture loads and reads from texcoords"
006e6112     1580     3    10  "cannot bind sampler to sampler array, sampler must be bound to %i"
0069023f     1263     3    24  "vs_3_sw"
00466ad0     1086     3     4  "talk1_close_button.tga"
00699c14      867     3     7  "TEXTURE"
0069de20      603     3     4  "const "
0071058c      341     3     3  "internal error: unexpected input register type"
006ef396      193     3     2  "clip not supported in texture shaders"
00516b40      112     3     5  "friend_left_nav.tga"
00537b30      100     3     3  "%d.tga"
0051f3d0     6085     2    10  "data/interface"
00493340     6018     2     5  "data/interface"
0041e240     5050     2    27    APIs:timeGetTime
00514f50     4678     2     6  "cancel_button.tga"
006a3942     2759     2     4  "false"
00514020     2520     2    26  "guild.tga"
0070ddd2     2410     2    14  "constant table info exceeds maximum comment size"
0048f3c0     1940     2     8  "data/interface"
00512c40     1932     2     5  "friend_button.tga"
00522fc0     1800     2    10  "thumb.bmp"
00513940     1758     2     5  "data/interface"
004de480     1719     2     7  "Radar_queststart.tga"
005133d0     1383     2     5  "data/interface"
0051e1d0     1374     2     9  "option_help.tga"
004665c0     1270     2    18  "auction_interest_list.tga"
00490980     1246     2     5  "guild_manager_sort_master.tga"
0067f197     1208     2    22  "d3d9.dll"  APIs:GetModuleHandleA,GetProcAddress,LoadLibraryA
004e1cc0     1045     2    13  "chat_check.tga"
00524f30      946     2     8  "skilltree_.tga"
006e8ee1      867     2    17  "cannot map expression to pixel shader instruction set"
  ... y 165 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Sin clasificar (sin strings/APIs ni vecinos clasificados)  (2546 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Sistema: ventana principal, registro, INI, logs  (1304 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
006050c0      345     7    11  gsSystem::GetCurrentModuleFileName  APIs:GetModuleFileNameA
0061a3c0       75     3     2  gsRegKey::Close  APIs:RegCloseKey
005fd230      627     2    18  gsLogger::Create
005fe540      387     2    13  gsLogManager::CreateLog
00605b40      200     2     6  gsSystem::GetUserNameA  APIs:GetUserNameA
00605c10      200     2     6  gsSystem::GetComputerNameA  APIs:GetComputerNameA
00603950     1922     1    56  gsSystem::_Init  APIs:FreeLibrary,LoadLibraryA
0060aeb0     1388     1    31  gsCommonSDM::Init  APIs:GetModuleHandleA
00605f10      530     1     8  gsSystem::AppVersion
006056b0      392     0    12  gsSystem::GetSystemDir  APIs:SHGetSpecialFolderPathA
006059b0      392     0    12  gsSystem::GetTempDir  APIs:SHGetSpecialFolderPathA
006053d0      368     0    12  gsSystem::GetProgramFilesDir  APIs:SHGetSpecialFolderPathA
00605540      368     0    12  gsSystem::GetWindowsDir  APIs:SHGetSpecialFolderPathA
00605840      368     0    12  gsSystem::GetMyDocumentsDir  APIs:SHGetSpecialFolderPathA
0061ac60      322     0     7  gsRegKey::GetSubValueName  APIs:RegEnumValueA
0061ab30      299     0     8  gsRegKey::GetSubKeyName  APIs:RegEnumKeyA
0061a580      291     0    10  gsRegKey::GetString  APIs:RegQueryValueExA
0061a990      285     0     7  gsRegKey::DeleteAllKey
0061a1c0      251     0     8  gsRegKey::Create  APIs:RegCreateKeyExA
0061a410      192     0     4  gsRegKey::GetBoolean  APIs:RegQueryValueExA
0064dc27      187     0     4  __setargv  APIs:GetModuleFileNameA
0061a4d0      165     0     4  gsRegKey::GetInteger  APIs:RegQueryValueExA
0061a6b0      152     0     4  gsRegKey::GetData  APIs:RegQueryValueExA
0061a750      144     0     4  gsRegKey::SetBoolean  APIs:RegSetValueExA
0061a870      141     0     5  gsRegKey::SetString  APIs:RegSetValueExA
0061a900      131     0     4  gsRegKey::SetData  APIs:RegSetValueExA
0061a7e0      129     0     4  gsRegKey::SetInteger  APIs:RegSetValueExA
0061aab0      119     0     4  gsRegKey::DeleteKey  APIs:RegDeleteValueA
00427e80      233   137     6    APIs:DispatchMessageA,GetMessageA,PeekMessageA,TranslateMessage
004dd4c0      227    23     8  "ErrorMessage"
005453d0       31     8     1    APIs:RegCloseKey
005463c0     1697     5    22  "Delete"  APIs:CharNextA,RegCloseKey,RegCreateKeyExA,RegDeleteValueA
004b2a40      224     4     4  "INTERFACE"  APIs:GetPrivateProfileStringA,WritePrivateProfileStringA
00477350     5846     3    41    APIs:DispatchMessageA,GetAsyncKeyState,GetMessageA,PeekMessageA
0060fde0     2647     3    39  "----------------MiniDumper!----------------"  APIs:CloseHandle,CreateFileA,FreeLibrary,GetCurrentProcess
005453f0      382     3     6    APIs:RegCloseKey,RegEnumKeyExA,RegOpenKeyExA
00604dd0      336     3     7  "**UnKnown Define Code** ?%ld 0x%08X?"  APIs:LoadStringA
0069d57c      304     3     3  "syntax error"
0067b27e      269     3     2  "syntax error : unexpected %s"
00671373      178     3     5  "Software\\Microsoft\\Direct3D"  APIs:GetSystemInfo,RegCloseKey,RegOpenKeyA,RegQueryValueExA
0060da90      163     3     6    APIs:GetPrivateProfileStringA
006712ec       95     3     3  "Software\\Microsoft\\Direct3D"  APIs:RegCloseKey,RegOpenKeyA,RegQueryValueExA
00544d40       85     3     2    APIs:RegCloseKey,RegOpenKeyExA
005762d0     4073     2    25  "Graphic Adapter WHQLLevel     : %d"  APIs:CreateFontA
00546010      919     2    24    APIs:CharNextA,IsDBCSLeadByte,RegSetValueExA,VarUI4FromStr
00407ad0      915     2    11    APIs:DefWindowProcA,DefWindowProcW,DestroyWindow,GetWindowRect
005057c0      224     2     4  "INTERFACE"  APIs:GetPrivateProfileStringA,WritePrivateProfileStringA
0054c750      224     2     6    APIs:CreateWindowExA,FlushInstructionCache,GetCurrentProcess,SetLastError
0061adb0      212     2     6    APIs:RegCloseKey,RegDeleteKeyA,RegEnumKeyA,RegOpenKeyExA
0053cde0      200     2     6  "ALPAH_VALUE"  APIs:GetPrivateProfileStringA,WritePrivateProfileStringA
0053d070      160     2     3  "FALSE"  APIs:GetPrivateProfileStringA
005484a0       81     2     2    APIs:GetWindowLongA,SetWindowLongA
00548450       71     2     2    APIs:SetWindowLongA
00545290       68     2     1    APIs:RegQueryInfoKeyA
00407a40       67     2     3    APIs:DispatchMessageA,PeekMessageA,TranslateMessage
0040d130       61     2     3    APIs:DispatchMessageW,PeekMessageW,TranslateMessage
00409010     5467     1    14  "INTERNAL_TEST_IP"  APIs:GetModuleFileNameA,GetPrivateProfileStringA
00471e60     3280     1    32    APIs:DispatchMessageA,GetMessageA,PeekMessageA,TranslateMessage
004d4940     2013     1    33  "FALSE"  APIs:DispatchMessageA,GetAsyncKeyState,GetMessageA,MessageBoxA
0052ceb0     1927     1    24  "ATTACK_MAGE"
  ... y 57 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Infra comun: memoria, hilos, tiempo, COM/OLE  (1167 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0063524c      133   242    10  _free  APIs:GetLastError,HeapFree
00636e0b      202    62     7  _malloc  APIs:HeapAlloc
0063c573      114    35     4  __decode_pointer  APIs:GetModuleHandleW,GetProcAddress,TlsGetValue
00643e13       51    33     3  __lock  APIs:EnterCriticalSection
0063cd77       76    24     2  __calloc_crt  APIs:Sleep
0063cd32       69    23     2  __malloc_crt  APIs:Sleep
006376ac       60    14     2  __unlock_file  APIs:LeaveCriticalSection
00637639       65    12     2  __lock_file  APIs:EnterCriticalSection
0063c4f8      114    11     4  __encode_pointer  APIs:GetModuleHandleW,GetProcAddress,TlsGetValue
00642cf1      146     8     6  ___lock_fhandle  APIs:EnterCriticalSection
00642d91       39     8     1  __unlock_fhandle  APIs:LeaveCriticalSection
00637c72      524     7    17  _realloc  APIs:GetLastError,HeapAlloc,HeapReAlloc
0063d81c      153     5     1  ___removelocaleref  APIs:InterlockedDecrement
0064450b       49     4     3  ___crtInitCritSecAndSpinCount  APIs:InitializeCriticalSectionAndSpinCount
00649f9e      790     3     3  ___sbh_free_block  APIs:HeapFree,VirtualFree
0063e028      767     3    13  __setlocale_set_cat  APIs:InterlockedDecrement
00631d26      156     3     5  __close_nolock  APIs:CloseHandle,GetLastError
0063d78d      143     3     1  ___addlocaleref  APIs:InterlockedIncrement
0063ce11       82     3     2  __recalloc_crt  APIs:Sleep
0063c60e       52     3     3  ___set_flsgetvalue  APIs:TlsGetValue,TlsSetValue
00632173       48     3     2  __crt_waiting_on_module_handle  APIs:GetModuleHandleW,Sleep
0064537f      300     2    11  __getstream  APIs:EnterCriticalSection
0063c816      279     2     9  __freefls@4  APIs:InterlockedDecrement
0064d4bc      272     2    10  __calloc_impl  APIs:HeapAlloc
0063c69c      207     2    10  __initptd  APIs:GetModuleHandleW,GetProcAddress,InterlockedIncrement
0063d187      152     2     9  ___updatetmbcinfo  APIs:InterlockedDecrement,InterlockedIncrement
0063ce63      146     2     8  __msize  APIs:HeapSize
0063cdc3       78     2     2  __realloc_crt  APIs:Sleep
02b11600       54     2     2  entry  APIs:VirtualProtect
0063767a       50     2     2  __lock_file2  APIs:EnterCriticalSection
006376e8       47     2     2  __unlock_file2  APIs:LeaveCriticalSection
00655cf2       16     2     1  __Mtxinit  APIs:InitializeCriticalSection
00655d12       16     2     1  __Mtxlock  APIs:EnterCriticalSection
00655d22       16     2     1  __Mtxunlock  APIs:LeaveCriticalSection
0064f3af      930     1    10  ___init_ctype  APIs:GetCPInfo,InterlockedDecrement
0064f0e9      710     1     6  ___init_monetary  APIs:InterlockedDecrement
0064ee91      458     1     6  ___init_numeric  APIs:InterlockedDecrement
006507ff      438     1    11  __chsize_nolock  APIs:GetLastError,GetProcessHeap,HeapAlloc,HeapFree
0063d48c      399     1    13  __setmbcp  APIs:InterlockedDecrement,InterlockedIncrement
00642db8      386     1    11  __alloc_osfhnd  APIs:EnterCriticalSection,LeaveCriticalSection
0063dc7a      378     1     7  __setlocale_get_all  APIs:InterlockedDecrement
0064a364      264     1     1  ___sbh_alloc_new_group  APIs:VirtualAlloc
0064a2b4      176     1     4  ___sbh_alloc_new_region  APIs:HeapAlloc,HeapFree,HeapReAlloc,VirtualAlloc
00655f4e      160     1     5  __AllocStdCallThunk_cmn  APIs:GetProcessHeap,HeapAlloc,VirtualAlloc,VirtualFree
0063c945      110     1     4  __freeptd  APIs:TlsGetValue,TlsSetValue
006560f6      100     1     4  AtlWinModuleTerm  APIs:DeleteCriticalSection,UnregisterClassA
00655e5b       44     1     2  __FreeStdCallThunk_cmn  APIs:GetProcessHeap,HeapFree
0063c5ee       26     1     1  ___fls_getvalue@4  APIs:TlsGetValue
0072be20      818     0     4  __ValidateEH3RN  APIs:VirtualQuery
0063706c      238     0     8  __resetstkoflw  APIs:GetModuleHandleW,GetProcAddress,GetSystemInfo,VirtualAlloc
0064de19      150     0     5  ___security_init_cookie  APIs:GetCurrentProcessId,GetCurrentThreadId,GetSystemTimeAsFileTime,GetTickCount
0064edd3      121     0     5  ___init_time  APIs:InterlockedDecrement
00550120      609   250     2    APIs:GetTickCount
005849e0       42    38     3    APIs:CloseHandle,WaitForSingleObjectEx
00643d39       23    34     1    APIs:LeaveCriticalSection
006c5e3f      234    22     2    APIs:VirtualAlloc,VirtualFree
0045cba0     3454    20    16    APIs:GetTickCount
005cf0f0      128    19     3    APIs:CloseHandle
0056c830      975    18    15    APIs:WaitForSingleObject,timeGetTime
005ebc50      138    12     6    APIs:GetTickCount
  ... y 102 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Archivos y paquetes de datos (Data/, zip, vdisk, SAH)  (554 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
00617750      565    23    12  gsFile::Open
006139c0      212    21     8  gsFileDir::PopDirectory
006330f9      133    14     5  __lseeki64_nolock  APIs:GetLastError,SetFilePointer
006161f0      416    13    11  gsFileUtil::Load
004085d0       87    12     2  gsFileUtil::FileLength
00616390      275    10     7  gsFileUtil::Save
005c5a40      246     9     5  SFile::Open
00612be0      471     8    16  gsFileDir::MakeDirectory
00631ea5      117     5     5  __lseek_nolock  APIs:GetLastError,SetFilePointer
00612ba0       57     5     3  gsFileDir::ChangeDirectory
00613240      202     4     6  gsFileDir::CopyOneFile  APIs:CopyFileA
00633554     1474     3    10  __read_nolock  APIs:GetLastError,MultiByteToWideChar,ReadFile
00629e30      374     3     5  gsZip::DeCompress
00629fb0       67     3     2  gsZip::CompressNoHeader
0062a000       67     3     2  gsZip::DeCompressNoHeader
006380d8     1843     2    17  __write_nolock  APIs:GetConsoleCP,GetConsoleMode,GetLastError,WideCharToMultiByte
00621ef0      464     2    11  gsArchiveManager::Load
00629cc0      353     2     6  gsZip::Compress
0063b2b0      301     2     8  __findfirst64i32  APIs:FindFirstFileA,GetLastError
0063b3e0      300     2     8  __findnext64i32  APIs:FindNextFileA,GetLastError
0064456b      266     2     8  __fullpath  APIs:GetFullPathNameA,GetLastError
00644cf4      201     2     6  __getdrive  APIs:GetCurrentDirectoryA
0062f280     1840     1    43  gsZipArchive::ArchiveUpdate
006431a6     1820     1    19  __tsopen_nolock  APIs:CloseHandle,CreateFileA,GetFileType,GetLastError
0062cfb0     1666     1    42  gsVdiskArchive::ArchiveUpdate
0062c7d0     1138     1    22  gsVdiskArchive::Load
0062e9f0     1138     1    22  gsZipArchive::Load
0062d640     1120     1    31  gsVdiskArchive::ArchiveOptimize
0062f9b0     1120     1    31  gsZipArchive::ArchiveOptimize
0062eeb0      598     1    15  gsZipArchive::Open
00622180      557     1    16  gsArchiveManager::Open
0062bce0      500     1    12  gsFileArchive::Open
0062cc90      418     1    10  gsVdiskArchive::Open
0063aca4      312     1    12  __chdir  APIs:GetCurrentDirectoryA,GetLastError,SetCurrentDirectoryA,SetEnvironmentVariableA
0063a8e6      311     1     9  __getdcwd_nolock  APIs:GetFullPathNameA,GetLastError
00618700      258     1     7  gsMemFile::Save
00629bc0      167     1     2  gsZip::GetCompressHeader
00619140      137     1     3  gsLookFile::Open
00617990       96     1     2  gsFile::Save
00629c70       79     1     2  gsZip::IsZip
006536ab       31     1     1  ___initconout  APIs:CreateFileA
00620d60     3766     0    37  gsArchiveManager::_Init
0062a350     1812     0    30  gsZip::Pack
0062b0d0     1631     0    28  gsZip::PackVDisk
0062aa70     1622     0    27  gsZip::UnPack
0062b730     1375     0    24  gsZip::UnPackVDisk
00611130     1035     0    21  gsXml::Open
006223c0      362     0     6  gsArchiveManager::Open
00629ad0      229     0     7  gsZip::GetCompressHeaderFile
0040d6b0      555    44     6  "safopen"
00632676     1087     4    23    APIs:FileTimeToLocalFileTime,FileTimeToSystemTime,FindClose,FindFirstFileA
005c8c20      553     2     6  ".\\SAFile.cpp"
006709e0      318     2    10    APIs:CreateFileA,CreateFileMappingA,CreateFileW,GetFileSize
0040e270      790     1    15  "framework"
0058cde0      784     1     8  "data/cloak/emblem/emblemfront.dat"
005d2b90      525     1     6  "safopen"
0067755c      505     1     9  "syntax error"  APIs:GetFullPathNameA
00677139      433     1     6  "failed to open source file: '%s'"  APIs:GetFullPathNameA,WideCharToMultiByte
007418d0       43     1     3  "gsFile"
00741900       43     1     3  "gsMemFile"
  ... y 1 funciones mas de clasificacion directa (ver anexo)

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Mundo, mapas y escenas (.WLD, dungeon, zonas)  (507 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004edc10     2486     6     5  CPlayerData::GetMapName
00574a90      674    58     4  "Player x:%3.3f y:%3.3f z:%3.3f"
00422110      506    18     6  "map/set<T> too long"
0056d080      701    17     9  "invalid map/set<T> iterator"
00600c30     1121    16    15  "map/set<T> too long"
00601450     1121    16    15  "map/set<T> too long"
00623690     1121    16    15  "map/set<T> too long"
0055f950      520     9     6  "map/set<T> too long"
00561b20      506     9     6  "map/set<T> too long"
005aeec0      506     9     6  "map/set<T> too long"
005539b0      506     8     6  "map/set<T> too long"
00560990      506     8     6  "map/set<T> too long"
0057cd80      737     4     9  "invalid map/set<T> iterator"
005feac0     1121     3    15  "map/set<T> too long"
0061bf10     1121     3    15  "map/set<T> too long"
0062e220     1121     3    15  "map/set<T> too long"
00626330     1983     2    21  "invalid map/set<T> iterator"
0053c500      882     2    10  "invalid map/set<T> iterator"
0045d940      377     2    10  "data/world"
00700e20      360     2     9  "cannot map general loop to this instruction set"
006e122f      343     2     3  "internal error: InputRemap component matchup failed"
004de3a0      209     2     4  "data/interface/MiniMap"
00602f60     1983     1    21  "invalid map/set<T> iterator"
0061ca60     1983     1    21  "invalid map/set<T> iterator"
00625940     1983     1    21  "invalid map/set<T> iterator"
00475030     1455     1    18  "data/world"  APIs:DispatchMessageA,GetMessageA,PeekMessageA,TranslateMessage
006e5c3e     1236     1    10  "cannot match to texreg2ar or texreg2gb instruction because cannot have input mod.."
0055fe30      841     1     9  "invalid map/set<T> iterator"
004d8700      814     1     7  "data/world/%d.wld"
004da5b0      763     1     9  "invalid map/set<T> iterator"
004daac0      709     1    10  "invalid map/set<T> iterator"
0055fb60      709     1    10  "invalid map/set<T> iterator"
00561d20      709     1    10  "invalid map/set<T> iterator"
005af0c0      701     1     9  "invalid map/set<T> iterator"
006e1386      303     1     2  "internal error: InputRemap component matchup failed"

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Audio: musica, efectos de sonido, streams  (431 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0045ad20     3761     5    33  CWorldMgr::LoadWorld
005d27e0      461     3     9  SWaveFile::Open
005cf490      278     1     9  SMusic::CreateStream
005aa620      531    34     1  "ef_dmg_transf01.wav"
0041cad0      310    24     4  "ch_viw_die.wav"
0041abc0     3878    23    20  "ch_viw_die.wav"
0041aaa0      138    12     2  "ch_levup001.wav"
004e8440      912    11     2  "ui_armor023.wav"
00429390      355     5     8  "ui_challenge02.wav"
0041a990      260     4     5  "ef_dmg_transf01.wav"  APIs:GetTickCount
00434200      134     4     4  "Rain.wav"
004c65a0       65     4     1  "ui_paper001.wav"
0056bf80      135     3     3  "bgm_battle02.wav"  APIs:timeGetTime
0042fb80     1000     2     5  "ui_itemdrop1.wav"
0041a6f0      649     2     6  "ef_dmg_transf01.wav"
004c6550       65     2     1  "ui_paper001.wav"
0049f2f0    25168     1   279  "SHOW_INTERFACE"  APIs:GetTickCount,WritePrivateProfileStringA,timeGetTime
005b2d40     9359     1    43  "ef_in_spin01.wav"  APIs:GetTickCount
005b5ad0     8425     1    54  "ef_in_spin01.wav"  APIs:GetTickCount
0049e270     2543     1    31  "ui_paper001.wav"
0056d630     1959     1     3  "ch_hit_knuckle002.wav"
004d5940     1583     1    11  "ui_ask.wav"  APIs:timeGetTime
0056de20     1054     1     1  "run_baslk_wa03.wav"
005970e0      821     1    15  "ch_levup001.wav"
00406ca0      773     1     8  "FALSE"  APIs:GetPrivateProfileStringA
00428b60      716     1     9  "bgm_vs.wav"
00429100      584     1     8  "bgm_vs.wav"
005a07b0      564     1     7  "ui_rapis001.wav"  APIs:GetTickCount
004d8b00      551     1     8  "ui_paper001.wav"
004f8ae0      536     1    10  "ui_paper001.wav"
00595e70      399     1     4  "ef_dmg_transf01.wav"
0056c080      380     1     5  "bgm_battle02.wav"
00434d04      357     1    12  "bgm_title.wav"
005ae180      314     1     5  "ef_in_atrbu01.wav"  APIs:GetTickCount
0059d6d0      207     1     5  "ui_news001.wav"
0056bd30      165     1     5  "data/sound"
004e1700      155     1     5  "ui_rapis001.wav"  APIs:GetTickCount

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Red: conexion, paquetes y manejadores de mensajes del servidor  (421 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0050ca10     1755     2    32  CSelectServer::OnSelect  APIs:DispatchMessageA,GetMessageA,PeekMessageA,TranslateMessage
00598dc0      374     1    11  CNetWork::PacketError  APIs:wsprintfA
005ea9a0      310   266     9  "Socket"  APIs:MessageBoxA,WSAAsyncSelect,WSAGetLastError,send
005ea860      314    15     9  "Socket"  APIs:MessageBoxA,WSAAsyncSelect,WSAGetLastError,send
004d1970     2213     7    15  "LOGIN"  APIs:GetPrivateProfileStringA,WritePrivateProfileStringA
005de840       22     5     3    APIs:closesocket
005de670      237     4     7    APIs:WSAAsyncSelect,connect,htons,inet_addr
004d2b50     1533     3    18  "LOGIN"  APIs:DispatchMessageA,GetMessageA,PeekMessageA,TranslateMessage
004d2220     1197     1     7  "FALSE"  APIs:WritePrivateProfileStringA
007aa000      389     1     7  "data/world"
005de780      136     1     4  "Send Error!!!----OnWrite()"  APIs:MessageBoxA,WSAAsyncSelect,send
007aab51      127     1     3  "data/entity/building"

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Datos de juego: items, skills, NPC, quests (CDataFile)  (415 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0046df70     2458     2    18  CDataFile::LoadSkillData
0046d030     2576     1    19  CDataFile::LoadItemData
0046da40     1319     1    20  CDataFile::LoadMonData
0046ed80     1156     1    18  CDataFile::LoadSetItemData
0046e910     1123     1    18  CDataFile::LoadCashData
0046f220      884     1    17  CDataFile::LoadDualLayerClothesData
0070b0f6      338     6     5  "Constant variable '%s' bound to register greater than 8191 (%d requested)"
00607750     4238     4     5  "[gsCommon]"
00431550     1111     3    19  "data/Effect"
00587c00      873     2    11  "Data/Character/Wing/ANI"
00517b90       20     2     0  "SHEET_ITEM_POS_X"
00522b00       20     2     0  "SHEET_QUEST_POS_Y"
005247a0       20     2     0  "SHEET_SKILL_POS_Y"
004fb720       18     2     0  "QUESTMINI_POS_Y"
00517bb0       18     2     0  "SHEET_ITEM_POS_X"
00522b20       18     2     0  "SHEET_QUEST_POS_Y"
005247c0       18     2     0  "SHEET_SKILL_POS_Y"
0047ffd0    26201     1   126  "/chatcolor off"
004e5920     5995     1     4  "data/Npc/GuildHouse.SData"
00406110     2958     1     5  "SKILLWNDLOCK"  APIs:GetPrivateProfileStringA
0048a230     2591     1    19  "%s/%s"
00499e30     2422     1    20  "npc : %d "
0049c290     1931     1    24  "npc : %d "
006c7a2d      843     1    11  "Sampler variable '%s' does not specify the sampler type.  Explicit sampler types.."
0047aba0      519     1     1  "DEATH"
0055e740      339     1     7  "CriticalHitDamage"
0043e0a0      241     1     1  "LEVELUP"  APIs:WritePrivateProfileStringA
005eb750      134     1     3  "SendUnionParty_RequestByName"
005eb670       98     1     3  "SendUnionParty_Request"

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Efectos visuales y particulas (.EFT)  (296 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
00697b91      624     4     5  ID3DXEffectCompiler::CompileEffect
00697e01     1884     1    20  ID3DXEffectCompiler::CompileEffect
00589fd0     1253     1    11  CEffectModel::Load
0058b9b0     2718    19    16  "data/Effect/DDS"
0055d260     1035     6     9  "data/effect/dds/%s"
00695bed      714     6     2  "ID3DXEffectCompiler: Unexpected component type"
00696358     1199     5     5  "ID3DXEffectCompiler: Arrays must be either numeric, structure, string or shader"
005880d0      263     5     5  "data/Effect"  APIs:CloseHandle,CreateThread,WaitForSingleObjectEx
0069a2bf      604     3    12  "ID3DXEffectCompiler: Error initializing annotation type"
0069687f     2891     2     9  "ID3DXEffectCompiler: Error initializing assignment type"
004296a0      371     2     7  "data/Effect"
0042ba00     8827     1    17  "data/Effect"
00562640     3804     1    25  "data/Effect"  APIs:MessageBoxA
0069c2fe     1749     1    17  "ID3DXEffectCompiler: There was a problem getting variable type"
004321d0     1467     1    15  "data/Effect"  APIs:timeGetTime
00431c40     1411     1    15  "data/Effect"  APIs:timeGetTime
00432790     1411     1    15  "data/Effect"  APIs:timeGetTime
00432d20     1411     1    15  "data/Effect"  APIs:timeGetTime
0069d036     1330     1    12  "ID3DXEffectCompiler: There was an error initializing the compiler"
0055db30     1118     1     7  "data/effect/Weapon.Seff"
0055d670     1093     1     9  "data/effect/dds/%s"
00697598      764     1     1  "ID3DXEffectCompiler: Unexpected value type of state '%s' (internal error)"
0069c9d3      633     1    14  "ID3DXEffectCompiler: There was a problem getting annotations"
0069cdab      622     1    12  "ID3DXEffectCompiler: There was a problem getting annotations"
006973ca      462     1     2  "ID3DXEffectCompiler: State '%s' was assigned an unsupported value"
005638a0      431     1     9  "ERROR"  APIs:MessageBoxA
00530ed0      323     1     2  "SLOTEFFECT_RECTANGLE_ROTATE.tga"
006aab3a       70     1     0  "D3DX Effect Compiler"

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Interfaz de usuario: ventanas, botones, chat, inventario  (292 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
004daff0     4440     1    20  gsFileUtil::FileLength
00604450     1791     1    24  gs_Interior::QueryOSInfo  APIs:FreeLibrary,GetCurrentProcess,GetProcAddress,GetUserDefaultLangID
00650aaa      361     1     5  ___crtMessageBoxA  APIs:GetProcAddress,LoadLibraryA
00550020      177     9     5    APIs:CreateCompatibleDC,CreateDCA,DeleteDC,GetTextExtentPoint32A
0043f010     2860     6    16  "data/interface"
00574630     1116     4     6    APIs:GetDC,GetDeviceGammaRamp,ReleaseDC
00573160      524     3     7    APIs:GetDC,GetDeviceGammaRamp,ReleaseDC,SetDeviceGammaRamp
00506900     1219     2     6  "RevolverAdd6.tga"  APIs:GetPrivateProfileStringA
006f2acb      811     2     2  "need dictionary"
00490e60      631     2     6  "data/interface/icon"
004fe170      578     2     5  "FALSE"  APIs:GetPrivateProfileStringA
0054c870      463     2     6    APIs:GetClassInfoExA,LoadCursorA
0047c580      258     2     6  "FALSE"  APIs:WritePrivateProfileStringA
00506dd0      242     2     4  "VERTICAL"  APIs:WritePrivateProfileStringA
004fe3c0      220     2     2  "FALSE"  APIs:WritePrivateProfileStringA
004ddaa0      196     2     4  "data/interface/MiniMap"
004b0c40      187     2     5  "data/interface/icon"
00547a10      126     2     5    APIs:GetDC,GetDeviceCaps,MulDiv,ReleaseDC
004b0bc0      123     2     4  "data/interface/icon"
004df230       20     2     0  "MINIMAP_POS_X"
004fcb40       20     2     0  "QUICKSLOTPOTION_POS_Y"
004df250       18     2     0  "MINIMAP_POS_X"
004fcb60       18     2     0  "QUICKSLOTPOTION_POS_Y"
00722db0     7810     1     7  "incorrect header check"
00487590     5924     1    33  "data/interface"  APIs:GetAsyncKeyState,GetTickCount,LoadCursorA,SetCursor
00478a30     3302     1    11  "character_navi.tga"
006738cb     1853     1    22  "ScriptString_pSize"  APIs:CreateCompatibleDC,CreateFontIndirectA,CreateFontIndirectW,GetCharacterPlacementA
00674b7a     1077     1     8    APIs:DeleteObject,MoveToEx,SelectObject,SetTextAlign
0059b1d0      898     1     7  "NORMAL"
0047bea0      741     1    10  "/chatcolor off"
00548b50      494     1    12    APIs:BeginPaint,BitBlt,CreateCompatibleBitmap,CreateCompatibleDC
00549f80      468     1    16    APIs:GetDC,GetDesktopWindow,GetDeviceCaps,GetObjectA
00673706      453     1     5    APIs:DeleteDC,DeleteObject,SelectObject
0047a7b0      435     1     6  "FALSE"  APIs:GetPrivateProfileStringA
004d7b50      388     1     6  "%d.tga"
004d8140      320     1     5  "%d.tga"
00574500      301     1     4    APIs:DeleteObject
00604c60      273     1     7  "DISPLAY"  APIs:CreateDCA,DeleteDC,EnumDisplayMonitors,GetDeviceCaps
00524840      258     1     3  "data/interface/icon"
00673198      249     1     3    APIs:GetObjectA,GetObjectW,MultiByteToWideChar
00547fd0      237     1     8    APIs:CreateCompatibleBitmap,CreateCompatibleDC,DeleteDC,DeleteObject
004236e0      222     1     4    APIs:SetCursor
00564240      217     1     7  "ShowReadingWindow"  APIs:FreeLibrary,GetProcAddress,LoadLibraryA
00423280      155     1     1    APIs:LoadCursorA
005f45e0      145     1     4  "BUTTON"  APIs:CreateWindowExA,SetWindowLongA,WSAStartup
005480c0      137     1     4    APIs:BitBlt,DeleteDC,GetClientRect,ReleaseDC
00673117      129     1     1    APIs:GetObjectA
00547990      126     1     5    APIs:GetDC,GetDeviceCaps,MulDiv,ReleaseDC
00574100       96     1     2    APIs:GetTextExtentPoint32A
00574160       96     1     2    APIs:GetTextExtentPoint32A
00548e20       88     1     2    APIs:GetDC,ReleaseDC
00573380       58     1     3    APIs:GetDC,ReleaseDC,SetDeviceGammaRamp
00670b6c       14     1     1    APIs:DeleteObject

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Entrada: teclado, raton, IME  (211 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
00643ab3      410     8    10  __NMSG_WRITE  APIs:GetModuleFileNameA,GetStdHandle,WriteFile
004dc5c0      218    37     5    APIs:GetAsyncKeyState
006129c0      114    13     5  "No Time"
0042dcd0      552    11     4    APIs:GetAsyncKeyState
00563bc0      901     9     9    APIs:ClientToScreen,GetCursorPos,GetFocus,ScreenToClient
0051b220     3215     6     4  "WEAPONEFF"  APIs:WritePrivateProfileStringA
00539ae0      581     6     7    APIs:GetAsyncKeyState
00476e10     1343     4     9    APIs:GetAsyncKeyState
00564f80      142     4     6    APIs:GetKeyboardLayout
006a49a2      432     3     8  "Stmts"
004adc30     2610     2    33    APIs:GetAsyncKeyState
00510770     2107     2    26    APIs:GetAsyncKeyState
00510fb0     1693     2    23    APIs:GetAsyncKeyState
00564020      531     2     7  "MSSCIPYA.IME"  APIs:CompareStringA
005644a0      530     2    10    APIs:GetKeyboardLayout,GetLocaleInfoA
00486660     3843     1    33  "%s %s"  APIs:GetTickCount
004ce0b0     3033     1    31    APIs:GetAsyncKeyState
0050e190     2459     1    31    APIs:GetAsyncKeyState
006a5439     2341     1    24  "Stmts"
00406fb0     2075     1     4  "FALSE"  APIs:GetPrivateProfileStringA
0068635b     1688     1    10  "loop does not appear to terminate in a timely manner (%d iterations)"
006a2c4e      880     1    13  "Value"
005675d0      732     1    10    APIs:GetKeyboardLayout
0051aa70      513     1     4    APIs:GetAsyncKeyState
0051a890      465     1     4    APIs:GetAsyncKeyState
006a4c20      169     1     4  "matrix dimensions must be literal scalar expressions"
006a4b9a      134     1     4  "vector dimension must be between 1 and %u"
006a4cc9      121     1     4  "array dimensions must be literal scalar expressions"
00474540       50     1     3    APIs:GetAsyncKeyState

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Cifrado, CRC y proteccion (gsEnc, Themida/Oreans, NPS)  (173 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0060e920      312     3     8  gsEnc::Encrypt
0060ea60      312     3     8  gsEnc::Decrypt
0060e490      155     3     5  gsEnc::SetUserKey
0060e530      680     1     8  gsEnc::SetUserKey
0060ee60      233     0     7  gsEnc::Encrypt
0060ef50      233     0     7  gsEnc::Decrypt
0060eba0      172     0     5  gsEnc::Encrypt
0060ec50      172     0     5  gsEnc::Decrypt
0060ed00      162     0     4  gsEnc::Encrypt
0060edb0      162     0     4  gsEnc::Decrypt
0060e7e0      154     0     3  gsEnc::Encrypt
0060e880      154     0     3  gsEnc::Decrypt
006f374c      137    14     4  "CRC error"
00700452     1666     6     8  "maximum iterator register index exceeded - Try reducing number of loops and dept.."
00700162      375     6     3  "Inconsistent semantic definition: %s and %s"
0070ee30     3009     5    20  "d3d9.dll"  APIs:GetModuleHandleA,GetProcAddress,LoadLibraryA
00606d70     2323     5     2  "GS_FACILITY_COMMON"
0070b3a4      564     4     6  "Invalid %s semantics - POSITIONT0"
00700b10      555     3     8  "centroid"
006c909f       86     3     3  "%s semantic '%s'"
0068dcd1     2741     2    15  "'%s': output parameter '%s' never assigned a value"
006a633e     3762     1    53  "internal error: out of memory"
006e707a     1139     1     9  "COLOR"
006a449d      897     1    15  "Stmts"
006ef48f      465     1     6  "color"
00745c78       18     1     2  "NPS.dll"  APIs:LoadLibraryA

----------------------------------------------------------------------------------------------------
[game] SUBSISTEMA: Animacion de modelos (personajes, monstruos, armas)  (48 funciones)
----------------------------------------------------------------------------------------------------
Funciones clave (clasificacion directa, las mas referenciadas primero; lista completa en el anexo):
direccion   bytes xrefs llama  nombre / pista
0044fa50     1724     2     8  CWorldMgr::LoadCharacterData
005d3030      679     1     7  SMeshAnimation::Load
005d4e70      329     4     7  "Load False %s"
00585fc0     3597     2     1  "data/Character/Vile"
0057aff0      558     2     2  "data/character/vile/3dc/viwm_shadow.3DC"
005bd440      658     1     3  "%d_viwm.pc"
00579ce0      616     1     2  "data/character/vile/3dc/viwm_shadow.3DC"
00584a30      426     1     5  "viwm_action.ALT"  APIs:CloseHandle,CreateThread,WaitForSingleObjectEx
00584890      320     1     2  "viwm_action.ALT"

====================================================================================================
5. PROTOCOLO DE RED: CATALOGO DE PAQUETES (fuente: headers del repo shaiya-episode-6)
====================================================================================================
Formato: opcode  struct  [direccion]  campos. "incoming" = el servidor RECIBE (cliente->servidor); "outgoing" = el servidor ENVIA (servidor->cliente). Marcador [ps_game:HHHHHHHH] = el opcode aparece como case en el switch de esa direccion de ps_game.exe; [game:HHHHHHHH] idem en game.exe.

## TP_MAIN.h
  -     TP_MAIN_COMMAND  [estructura]
  -     TP_MAIN  [estructura]
        Array<uint8_t, 2044> command
  -     TP_MAIN_PTR  [estructura]
        explicit TP_MAIN_PTR(TP_MAIN* ptr)
        : m_ptr{ ptr }
        {
        }
        template<class T>
        operator T* () const
        {
        return reinterpret_cast<T*>(m_ptr)
        }
        TP_MAIN* operator->() const
        {
        return m_ptr
        }
        private:
        TP_MAIN* m_ptr{ nullptr }

## dbAgent/DBQuickUnit.h
  -     DBAgentQuickUnit  [estructura]
        uint8_t quickBar
        uint8_t quickSlot
        uint8_t bag
        uint16_t number

## dbAgent/incoming/0400.h
0x0409  DBAgentCharRenameIncoming  [entrante al servidor] [ps_game:0047b3a0->FUN_004ed0e0]
        uint32_t billingId
        uint32_t charId
        String<21> charName
0x040A  DBAgentCharDeleteIncoming  [entrante al servidor] [ps_game:0047b3a0->?]
        uint32_t billingId
        uint32_t charId
0x040B  DBAgentCharRestoreIncoming  [entrante al servidor] [ps_game:0047b3a0->FUN_004ed0e0]
        uint32_t billingId
        uint32_t charId
0x0410  DBAgentCharNameAvailableIncoming  [entrante al servidor]
        uint32_t billingId
        String<21> name
        constexpr static int baseLength = 6

## dbAgent/incoming/0600.h
0x0601  DBAgentSetLevelUpIncoming  [entrante al servidor]
        uint32_t billingId
        uint16_t level
        uint32_t exp
        uint16_t statusPoints
        uint16_t skillPoints
        uint16_t strength
        uint16_t dexterity
        uint16_t intelligence
        uint16_t wisdom
        uint16_t reaction
        uint16_t luck
        uint16_t health
        uint16_t mana
        uint16_t stamina
0x0602  DBAgentSetExpIncoming  [entrante al servidor] [ps_game:00406960->FUN_004ef590] [game:005f1e10->FUN_005e2310]
        uint32_t billingId
        uint32_t exp
0x0603  DBAgentSetMoneyIncoming  [entrante al servidor] [ps_game:00406960->FUN_004e9aa0] [game:005f1e10->FUN_005e2340]
        uint32_t billingId
        uint32_t money
0x0604  DBAgentSetStatusUpIncoming  [entrante al servidor] [ps_game:00406960->FUN_004e9980] [game:005f1e10->FUN_005e23c0]
        uint32_t billingId
        uint16_t statusPoints
        uint16_t strength
        uint16_t dexterity
        uint16_t recovery
        uint16_t intelligence
        uint16_t wisdom
        uint16_t luck
  -     DBAgentSetStatusExtType  [entrante al servidor]
        Honor = 1,
        Vg, Cg, Og, Ig
0x0605  DBAgentSetStatusExtIncoming  [entrante al servidor] [ps_game:00406960->FUN_004ed2d0] [game:005f1e10->FUN_005e23f0]
        uint32_t billingId
        DBAgentSetStatusExtType statusType
        uint16_t value
0x0606  DBAgentSetEnergyIncoming  [entrante al servidor] [game:005f1e10->FUN_005e2480]
        uint32_t billingId
        uint16_t health
        uint16_t mana
        uint16_t stamina
0x0607  DBAgentSetMapPosIncoming  [entrante al servidor] [game:005f1e10->FUN_005e2540]
        uint32_t billingId
        uint16_t mapId
        uint16_t direction
        float x
        float y
        float z
0x0609  DBAgentSetQuickSlotIncoming  [entrante al servidor] [game:005f1e10->FUN_005e3620]
        uint32_t billingId
        uint8_t quickSlotCount
        Array<DBAgentQuickUnit, 128> quickSlotList
        constexpr static int baseLength = 7
0x060A  DBAgentSetLevelIncoming  [entrante al servidor]
        uint32_t billingId
        uint32_t level
0x060B  DBAgentSetBankMoneyIncoming  [entrante al servidor] [game:005f1e10->FUN_005e1eb0]
        uint32_t billingId
        uint32_t bankMoney
  -     DBAgentSetKillCountByIndex  [entrante al servidor]
        Kills,
        Deaths,
        Wins,
        Losses
0x060C  DBAgentSetKillCountIncoming  [entrante al servidor] [game:005f1e10->FUN_005e1f80]
        uint32_t billingId
        DBAgentSetKillCountByIndex byIndex
        uint32_t value
0x060D  DBAgentSetGrowIncoming  [entrante al servidor] [game:005f1e10->FUN_005e2090]
        uint32_t billingId
        uint32_t grow
0x060E  DBAgentSetStatusPointIncoming  [entrante al servidor] [game:005f1e10->FUN_005e2150]
        uint32_t billingId
        uint32_t statusPoints
0x060F  DBAgentSetSkillPointIncoming  [entrante al servidor] [game:005f1e10->FUN_005e2200]
        uint32_t billingId
        uint32_t skillPoints

## dbAgent/incoming/0700.h
0x0702  DBAgentItemDropIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        uint8_t count
0x0704  DBAgentItemBagToBankIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t srcCount
        uint8_t destSlot
        uint8_t destCount
0x0705  DBAgentItemBankToBagIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t srcSlot
        uint8_t srcCount
        uint8_t destBag
        uint8_t destSlot
        uint8_t destCount
0x0706  DBAgentItemBankToBankIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t srcSlot
        uint8_t srcCount
        uint8_t destSlot
        uint8_t destCount
0x0707  DBAgentItemSetCountIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        uint8_t count
0x0709  DBAgentItemGemRemoveIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        uint16_t quality
        uint32_t money
0x0711  DBAgentItemGemUpdateIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        Gems gems
        uint32_t money
0x0715  DBAgentItemGemRemovePosIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        uint8_t gemPos
        uint16_t quality
        uint32_t money
0x0716  DBAgentItemLapisianAddIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        uint32_t money
        CraftName craftName
0x0717  DBAgentItemCraftUpdateIncoming  [entrante al servidor]
        uint32_t billingId
        uint8_t bag
        uint8_t slot
        CraftName craftName

## dbAgent/incoming/0E00.h
0x0E03  DBAgentPointItemGiftSendIncoming  [entrante al servidor] [game:005f1e10->FUN_005e4f40]
        uint32_t billingId
        String<21> targetName
        String<21> productCode
        uint32_t purchasePoints
        time32_t purchaseDate
        uint32_t purchaseNumber
0x0E06  DBAgentPointReloadIncoming  [entrante al servidor] [game:005f1e10->FUN_005e5070]
        uint32_t billingId
0x0E0A  DBAgentPointUpdateIncoming  [entrante al servidor]
        uint32_t billingId

## dbAgent/outgoing/0400.h
0x0403  DBAgentCharListOutgoing  [servidor->cliente] [ps_game:0047b3a0->FUN_004ed0e0] [game:005f1e10->FUN_005e0ab0]
        uint32_t billingId
        bool withCountry
        uint8_t characterCount
        Array<DBCharacterT, 5> characterList
        constexpr static int baseLength = 8
  -     DBAgentCharCreateResult  [servidor->cliente]
        Success,
        Failure
0x0404  DBAgentCharCreateOutgoing  [servidor->cliente] [ps_game:0047b3a0->FUN_004ed0e0] [game:005f1e10->FUN_005e0b00]
        uint32_t billingId
        DBAgentCharCreateResult result
0x0409  DBAgentCharRenameOutgoing  [servidor->cliente] [ps_game:0047b3a0->FUN_004ed0e0]
        uint32_t billingId
        uint8_t result
        uint32_t charId
        String<21> oldCharName
        String<21> newCharName
0x040A  DBAgentCharDeleteOutgoing  [servidor->cliente] [ps_game:0047b3a0->?]
        uint32_t billingId
        uint32_t charId
0x040B  DBAgentCharRestoreOutgoing  [servidor->cliente] [ps_game:0047b3a0->FUN_004ed0e0]
        uint32_t billingId
        uint32_t charId
0x0410  DBAgentCharNameAvailableOutgoing  [servidor->cliente]
        uint32_t billingId
        bool available

## dbAgent/outgoing/0E00.h
0x0E06  DBAgentPointReloadOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5070]
        uint32_t billingId
        uint32_t points
0x0E08  DBAgentPointGetOutgoing  [servidor->cliente]
        uint32_t billingId
        uint32_t points

## game/BankUnit.h
  -     BankUnit_EP5  [estructura]
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint16_t quality
        Gems gems
        uint8_t count
        CraftName craftName
  -     BankUnit_EP6_4  [estructura]
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint16_t quality
        Gems gems
        uint8_t count
        time32_t fromDate
        time32_t toDate
        CraftName craftName

## game/BillingItemUnit.h
  -     BillingItemUnit  [estructura]
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count

## game/BillingProductList.h
  -     BillingProductList  [estructura]
        String<21> productCode
        String<51> productName
        uint32_t buyPoints

## game/GetInfoItemType.h
  -     GetInfoItemType  [estructura]
        uint8_t type
        uint8_t typeId
        uint8_t enchantStep

## game/GetInfoItemUnit.h
  -     GetInfoItemUnit_EP5  [estructura]
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint16_t quality
        Gems gems
        CraftName craftName

## game/GuildBankUnit.h
  -     GuildBankUnit  [estructura]
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint16_t quality
        Gems gems
        uint8_t count
        CraftName craftName

## game/GuildJoinUserUnit.h
  -     GuildJoinUserUnit  [estructura]
        uint32_t charId
        uint16_t level
        Job job
        String<21> charName

## game/ItemUnit.h
  -     ItemUnit  [estructura]
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint16_t quality
        Gems gems
        uint8_t count
        CraftName craftName

## game/MyShopUnit.h
  -     MyShopUnit_EP5  [estructura]
        uint8_t shopSlot
        uint32_t money
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        Gems gems
        CraftName craftName
  -     MyShopUnit_EP6_4  [estructura]
        uint8_t shopSlot
        uint32_t money
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        time32_t fromDate
        time32_t toDate
        Gems gems
        CraftName craftName

## game/PointItemUnit.h
  -     PointItemUnit_EP5  [estructura]
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
  -     PointItemUnit_EP6_4  [estructura]
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
        time32_t fromDate
        time32_t toDate

## game/PointLogUnit.h
  -     PointLogUnit  [estructura]
        String<21> productCode
        time32_t purchaseDate
        uint32_t purchasePoints

## game/PointStoredItemUnit.h
  -     PointStoredItemUnit  [estructura]
        uint8_t npcSlot
        uint8_t type
        uint8_t typeId
        uint8_t count

## game/QuestItemUnit.h
  -     QuestItemUnit  [estructura]
        uint8_t count
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId

## game/QuickUnit.h
  -     QuickUnit  [estructura]
        uint8_t quickBar
        uint8_t quickSlot
        uint8_t bag
        uint16_t number

## game/RewardItemUnit.h
  -     RewardItemUnit  [estructura]
        uint32_t minutes
        uint8_t type
        uint8_t typeId
        uint8_t count

## game/incoming/0100.h
0x0102  GameCharCreateIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint8_t slot
        Family family
        Grow grow
        uint8_t hair
        uint8_t face
        uint8_t size
        Job job
        Sex sex
        String<21> charName
0x0103  GameCharDeleteIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->FUN_006785db] [game:005ab4e0->?]
        uint32_t charId
0x0104  GameCharEnterWorldIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint32_t charId
0x0107  GameCharLeaveWorldIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
0x010B  GameCharQuickSlotIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint8_t quickSlotCount
        Array<QuickUnit, 128> quickSlotList
0x010E  GameCharRenameIncoming  [cliente->servidor] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint32_t charId
        String<21> charName
0x010F  GameCharRestoreIncoming  [cliente->servidor] [ps_game:00516890->?] [game:006a7694->?] [game:006a633e->?]
        uint32_t charId
0x0119  GameCharNameAvailableIncoming  [cliente->servidor] [ps_game:00516890->?] [game:006a7694->?] [game:006a633e->?]
        String<21> name

## game/incoming/0200.h
0x0204  GameItemBagToBagIncoming  [cliente->servidor] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005dfac0]
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t destBag
        uint8_t destSlot
        uint32_t npcId
0x0205  GameItemGetIncoming  [cliente->servidor] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005e0180]
        uint32_t objectId
0x0206  GameItemDropIncoming  [cliente->servidor] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005e0300]
        uint8_t bag
        uint8_t slot
        uint8_t count
0x0208  GameUserStatusUpIncoming  [cliente->servidor] [ps_game:00476070->FUN_004ed0e0] [game:005f1e10->FUN_005e03d0]
        uint16_t strength
        uint16_t dexterity
        uint16_t reaction
        uint16_t intelligence
        uint16_t wisdom
        uint16_t luck
0x0209  GameUserSkillGetIncoming  [cliente->servidor] [ps_game:00476070->FUN_004933f0] [game:005f1e10->FUN_005e0460]
        uint16_t skillId
        uint8_t skillLv
0x020A  GameUserPortalUseIncoming  [cliente->servidor] [ps_game:00476070->?] [game:005f1e10->FUN_005ea380]
        uint8_t portalIndex
0x020C  GameUserGateKeeperUseIncoming  [cliente->servidor] [ps_game:00476070->FUN_0041d4a0] [game:005f1e10->FUN_005e7ba0]
        uint32_t npcId
        uint8_t gateIndex
0x0218  GameStatusResultInfoIncoming  [cliente->servidor] [ps_game:00476070->FUN_0049d240] [game:005f1e10->FUN_005e82d0]
0x0219  GameStatusResultKillIncoming  [cliente->servidor] [ps_game:00476070->FUN_0049cfc0] [game:005f1e10->FUN_005e8320]
0x021A  GameStatusResultDeathIncoming  [cliente->servidor] [ps_game:00476070->FUN_0049d0f0] [game:005f1e10->FUN_005e8370]
0x0226  GameUserBodyChangeIncoming  [cliente->servidor] [ps_game:00476070->?] [game:005f1e10->FUN_005e1330]
        uint8_t bag
        uint8_t slot
        uint8_t hair
        uint8_t face
        uint8_t size
        Sex sex
0x0233  GameMovePvPZoneIncoming_EP7  [cliente->servidor]
0x0245  GameMovePvPZoneIncoming_EP8  [cliente->servidor]
        uint16_t mapId

## game/incoming/0300.h
0x0302  GameGetInfoUserHealthIncoming  [cliente->servidor] [game:005f1e10->FUN_005e08a0]
        uint32_t targetId
0x0305  GameGetInfoMobHealthIncoming  [cliente->servidor] [game:005f1e10->FUN_005e0970]
        uint32_t targetId
0x0307  GameGetInfoUserItemsIncoming  [cliente->servidor] [game:005f1e10->FUN_005e07e0]
        uint32_t targetId
0x030A  GetInfoNpcIncoming  [cliente->servidor]

## game/incoming/0500.h
0x0501  GameCharMoveIncoming  [cliente->servidor] [ps_game:00478490->FUN_0049af30] [ps_game:0047be40->?]
        uint8_t motion
        uint16_t direction
        float x
        float y
        float z
0x0502  GameCharAttackUserIncoming  [cliente->servidor] [ps_game:00478490->FUN_0049b250] [ps_game:0047be40->FUN_004059b0] [game:005f1e10->FUN_005e0cf0]
        uint32_t targetId
0x0503  GameCharAttackMobIncoming  [cliente->servidor] [ps_game:00478490->FUN_0049b250] [ps_game:0047be40->FUN_004059b0] [game:005f1e10->FUN_005e0d80]
        uint32_t targetId
0x0506  GameCharMotionIncoming  [cliente->servidor] [ps_game:00478490->FUN_0049afb0] [ps_game:0047be40->?] [game:005f1e10->FUN_005e0ee0]
        MotionType motionType
  -     GameCharRebirthType  [cliente->servidor]
        NearestTown = 2,
        LeaderResurrect,
        KillSoulByItem,
        KillSoulByItemNoMove
0x0553  GameCharRebirthIncoming  [cliente->servidor] [ps_game:00478490->FUN_00467f60]
        GameCharRebirthType rebirthType
0x0554  GameItemRepairIncoming  [cliente->servidor] [ps_game:00478490->FUN_00456610] [game:005f1e10->FUN_005e0c60]
        uint8_t bag
        uint8_t slot
        uint32_t npcId
0x0556  GameTownMoveIncoming  [cliente->servidor] [ps_game:00478490->FUN_0049dd00]
0x055A  GameTownMoveScrollIncoming  [cliente->servidor]
        uint8_t bag
        uint8_t slot
        uint8_t gateIndex

## game/incoming/0700.h
0x0703  GameShopSellIncoming  [cliente->servidor]
        uint8_t bag
        uint8_t slot
        uint8_t count
        uint32_t npcId

## game/incoming/0800.h
0x0803  GameCloakInfoIncoming  [cliente->servidor] [game:005f1e10->FUN_005e94f0]
        uint8_t bag
        uint8_t slot
        CloakInfo cloakInfo
0x0805  GameLapisianAddIncoming_EP5  [cliente->servidor] [game:005f1e10->FUN_005e33d0]
        uint8_t lapisianBag
        uint8_t lapisianSlot
        uint8_t materialBag
        uint8_t materialSlot
        uint8_t materialCount
        uint8_t itemBag
        uint8_t itemSlot
0x0805  GameLapisianAddIncoming_EP6  [cliente->servidor] [game:005f1e10->FUN_005e33d0]
        uint8_t lapisianBag
        uint8_t lapisianSlot
        uint8_t materialBag
        uint8_t materialSlot
        uint8_t materialCount
        uint8_t itemBag
        uint8_t itemSlot
        bool itemProtect
0x0805  GameLapisianAddIncoming_EP6_4  [cliente->servidor] [game:005f1e10->FUN_005e33d0]
        uint8_t lapisianBag
        uint8_t lapisianSlot
        uint8_t materialBag
        uint8_t materialSlot
        uint8_t materialCount
        uint8_t itemBag
        uint8_t itemSlot
        bool itemProtect
        uint32_t npcId
0x0806  GameItemComposeIncoming_EP5  [cliente->servidor] [game:005f1e10->FUN_005e2bc0]
        uint8_t runeBag
        uint8_t runeSlot
        uint8_t itemBag
        uint8_t itemSlot
0x0806  GameItemComposeIncoming_EP6_4  [cliente->servidor] [game:005f1e10->FUN_005e2bc0]
        uint8_t runeBag
        uint8_t runeSlot
        uint8_t itemBag
        uint8_t itemSlot
        uint32_t npcId
0x0807  GameItemRemakeIncoming_EP5  [cliente->servidor] [ps_game:00406960->FUN_00413a50] [game:005f1e10->FUN_005e2c40]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
0x0807  GameItemRemakeIncoming_EP6_4  [cliente->servidor] [ps_game:00406960->FUN_00413a50] [game:005f1e10->FUN_005e2c40]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
        uint32_t npcId
0x0808  GameItemRemake2Incoming  [cliente->servidor] [ps_game:00406960->FUN_00413a90] [game:005f1e10->FUN_005e3200]
        uint8_t bag
        uint8_t slot
0x080B  GameItemGemComposeIncoming_EP5  [cliente->servidor] [game:005f1e10->?]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
        uint8_t vialBag
        uint8_t vialSlot
        uint8_t vialCount
0x080B  GameItemGemComposeIncoming_EP6_4  [cliente->servidor] [game:005f1e10->?]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
        uint8_t vialBag
        uint8_t vialSlot
        uint8_t vialCount
        uint32_t npcId
0x080C  GameItemLapisianComposeIncoming_EP5  [cliente->servidor] [ps_game:00406960->FUN_00414c70] [game:005f1e10->FUN_005e2db0]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
        uint8_t vialBag
        uint8_t vialSlot
        uint8_t vialCount
0x080C  GameItemLapisianComposeIncoming_EP6_4  [cliente->servidor] [ps_game:00406960->FUN_00414c70] [game:005f1e10->FUN_005e2db0]
        uint8_t bag1
        uint8_t bag2
        uint8_t bag3
        uint8_t slot1
        uint8_t slot2
        uint8_t slot3
        uint8_t vialBag
        uint8_t vialSlot
        uint8_t vialCount
        uint32_t npcId
0x080D  GameUpperRuneComposeIncoming_EP5  [cliente->servidor] [ps_game:00406960->FUN_00419a70] [game:005f1e10->FUN_005e2f20]
        uint8_t runeBag
        uint8_t runeSlot
        uint8_t vialBag
        uint8_t vialSlot
0x080D  GameUpperRuneComposeIncoming_EP6_4  [cliente->servidor] [ps_game:00406960->FUN_00419a70] [game:005f1e10->FUN_005e2f20]
        uint8_t runeBag
        uint8_t runeSlot
        uint8_t vialBag
        uint8_t vialSlot
        uint32_t npcId
0x080E  GameItemLapisianRemakeIncoming  [cliente->servidor] [game:005f1e10->FUN_005e3090]
        uint8_t cubeBag
        uint8_t cubeSlot
        uint8_t lapisianType
        uint8_t lapisianTypeId
0x0811  GameItemAbilityMoveIncoming  [cliente->servidor] [ps_game:00406960->FUN_004388d0]
        uint8_t cubeBag
        uint8_t cubeSlot
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t destBag
        uint8_t destSlot
        uint8_t catalystBag
        uint8_t catalystSlot
0x0830  GameChaoticSquareResultIncoming  [cliente->servidor]
        uint8_t squareBag
        uint8_t squareSlot
0x0831  GameChaoticSquareRecipeIncoming  [cliente->servidor] [game:005f1e10->FUN_005e2850]
        uint8_t resultType
        uint8_t resultTypeId
        uint32_t index
0x0832  GameItemSynthesisIncoming  [cliente->servidor] [game:005f1e10->?]
        uint8_t squareBag
        uint8_t squareSlot
        uint32_t money
        uint32_t index
        uint8_t hammerBag
        uint8_t hammerSlot
0x0833  GameItemFreeSynthesisIncoming  [cliente->servidor] [game:005f1e10->FUN_005e28f0]
        uint8_t squareBag
        uint8_t squareSlot
        uint32_t money
        uint8_t hammerBag
        uint8_t hammerSlot
        Array<uint8_t, 24> materialType
        Array<uint8_t, 24> materialTypeId
        Array<uint8_t, 24> materialCount

## game/incoming/0900.h
0x0902  GameQuestStartIncoming  [cliente->servidor] [game:005f1e10->FUN_005e3760]
        uint32_t npcId
        uint16_t questId
0x0903  GameQuestEndIncoming  [cliente->servidor] [game:005f1e10->FUN_005e37b0]
        uint32_t npcId
        uint16_t questId
0x0907  GameQuestEndSelectIncoming  [cliente->servidor] [game:005f1e10->FUN_005e3930]
        uint16_t questId
        uint8_t resultIndex
0x0908  GameQuestQuitIncoming  [cliente->servidor]
        uint16_t questId

## game/incoming/0A00.h
0x0A01  GameExchangeRequestIncoming  [cliente->servidor]
        uint32_t targetId
0x0A0A  GameExchangeConfirmIncoming  [cliente->servidor] [game:005f1e10->FUN_005e4bc0]
        bool confirmed

## game/incoming/0B00.h
0x0B0F  GamePartySetDivTypeIncoming  [cliente->servidor] [ps_game:004752b0->FUN_0044e110] [game:005f1e10->FUN_005e8a10]
        DivType divType
0x0B10  GamePartySetAutoJoinIncoming  [cliente->servidor] [ps_game:004752b0->FUN_0044e110] [game:005f1e10->FUN_005e8a40]
        bool isAutoJoin
0x0B1C  GamePartyBossMapPosIncoming  [cliente->servidor] [game:005f1e10->FUN_005e49d0]
        uint32_t x
        uint32_t y
        UnionType partyType

## game/incoming/1100.h
0x1101  GameChatNormalIncoming  [cliente->servidor]
        uint8_t messageLength
        String<128> message
0x1102  GameChatSendToIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5180]
        String<21> senderName
        uint8_t messageLength
        String<128> message
0x1103  GameChatTradeIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5250]
        uint8_t messageLength
        String<128> message
0x1104  GameChatGuildIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5310]
        uint8_t messageLength
        String<128> message
0x1105  GameChatPartyIncoming  [cliente->servidor] [game:005f1e10->FUN_005e53d0]
        uint8_t messageLength
        String<128> message
0x1111  GameChatZoneIncoming  [cliente->servidor] [game:005f1e10->FUN_005e57d0]
        uint8_t messageLength
        String<128> message
0x1112  GameChatUnionIncoming  [cliente->servidor] [game:005f1e10->FUN_005e7610]
        uint8_t messageLength
        String<128> message

## game/incoming/1F00.h
0x1F04  GameRewardItemGetIncoming  [cliente->servidor]

## game/incoming/2200.h
0x2202  GameFriendRequestIncoming  [cliente->servidor] [game:005f1e10->FUN_005deb00]
        String<21> charName
0x2205  GameFriendRemoveIncoming  [cliente->servidor] [game:005f1e10->FUN_005e7790]
        uint32_t charId
0x2206  GameFriendMemoIncoming  [cliente->servidor] [game:005f1e10->FUN_005e77c0]
        uint32_t charId
        uint8_t memoLength
        String<51> memo
0x2209  GameBlockAddIncoming  [cliente->servidor] [game:005f1e10->FUN_005e7960]
        String<21> charName
0x220A  GameBlockRemoveIncoming  [cliente->servidor] [game:005f1e10->FUN_005e79c0]
        uint32_t charId
0x220B  GameBlockMemoIncoming  [cliente->servidor] [game:005f1e10->FUN_005e79f0]
        uint32_t charId
        uint8_t memoLength
        String<51> memo

## game/incoming/2500.h
0x2501  GamePvPGuildRequestIncoming  [cliente->servidor]
        uint32_t senderId
  -     GamePvPGuildAnswerResult  [cliente->servidor]
        Rejected,
        Accepted,
        CannotRequest,
        DidNotRespond
0x2502  GamePvPGuildAnswerIncoming  [cliente->servidor] [game:005f1e10->FUN_005e8580]
        GamePvPGuildAnswerResult result

## game/incoming/2600.h
0x2602  GamePointBuyIncoming  [cliente->servidor] [game:005f1e10->FUN_005e97c0]
        String<21> productCode
0x2603  GamePointGiftSendIncoming  [cliente->servidor] [game:005f1e10->FUN_005e91b0]
        String<21> productCode
        String<21> targetName
0x2605  GamePointRequest  [cliente->servidor] [game:005f1e10->FUN_005e9ab0]
0x2607  GamePointStoredItemGetIncoming  [cliente->servidor] [game:005f1e10->FUN_005e9150]
        uint8_t npcSlot

## game/incoming/B100.h
0xB102  GameBillingItemBankToBagIncoming  [cliente->servidor] [game:005f1e10->FUN_005e9060]
        uint8_t npcSlot
        uint32_t npcId

## game/incoming/F100.h
0xF101  GameAdminChatNormalIncoming  [cliente->servidor]
        uint8_t messageLength
        String<128> message
0xF102  GameAdminChatSendToIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5920]
        String<21> senderName
        uint8_t messageLength
        String<128> message
0xF103  GameAdminChatTradeIncoming  [cliente->servidor] [game:005f1e10->FUN_005e59f0]
        uint8_t messageLength
        String<128> message
0xF104  GameAdminChatGuildIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5ab0]
        uint8_t messageLength
        String<128> message
0xF105  GameAdminChatPartyIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5b70]
        uint8_t messageLength
        String<128> message
0xF106  GameAdminNotifyIncoming  [cliente->servidor] [game:005f1e10->FUN_005e5c10]
        uint16_t messageLength
        String<2000> message

## game/incoming/F800.h
0xF801  GameAdminCmdCCharCureIncoming  [cliente->servidor]
        String<21> charName
0xF804  GameAdminCmdCCharKickIncoming  [cliente->servidor] [game:005f1e10->FUN_005dea70]
        String<21> charName

## game/incoming/F900.h
0xF904  GameAdminCmdDMoveCharIncoming  [cliente->servidor] [game:005f1e10->FUN_005e6240]
        String<21> charName
0xF908  GameAdminCmdDNoticeToIncoming  [cliente->servidor] [game:005f1e10->FUN_005e64f0]
        String<21> targetName
        uint8_t messageLength
        String<128> message
0xF90B  GameAdminCmdDNoticeIncoming  [cliente->servidor] [game:005f1e10->FUN_005e6670]
        uint16_t unknown
        uint8_t messageLength
        String<128> message

## game/incoming/FA00.h
0xFA08  GameAdminCmdEFindCharIncoming  [cliente->servidor] [ps_game:00483430->FUN_00414d40] [game:005f1e10->FUN_005e5e60]
        String<21> charName
0xFA0D  GameAdminCmdEChatBanEnableIncoming  [cliente->servidor] [ps_game:00483430->FUN_00414ce0] [game:005f1e10->FUN_005dea10]
        uint16_t unknown{ 0 }
        String<21> charName
0xFA0E  GameAdminCmdEChatBanDisableIncoming  [cliente->servidor] [ps_game:00483430->FUN_00414ce0] [game:005f1e10->FUN_005dea20]
        String<21> charName
0xFA0F  GameAdminCmdEMoveBanEnableIncoming  [cliente->servidor] [ps_game:00483430->FUN_00414ce0] [game:005f1e10->FUN_005dea30]
        uint16_t unknown{ 0 }
        String<21> charName
0xFA10  GameAdminCmdEMoveBanDisableIncoming  [cliente->servidor] [ps_game:00483430->FUN_00414ce0] [game:005f1e10->FUN_005dea40]
        String<21> charName

## game/outgoing/0100.h
0x0101  GameCharListOutgoing  [servidor->cliente] [ps_game:00516890->?] [game:006a7694->?] [game:006a633e->?]
        uint8_t slot
        CharacterT character
0x0104  GameUserEnterWorldOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint32_t objectId
0x0107  GameUserLeaveWorldOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint32_t objectId
0x0109  GameCharCountryOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        Country country
        Grow maxGrow
  -     GameCharRenameResult  [servidor->cliente]
        Success = 1,
        Failure
0x010E  GameCharRenameOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        GameCharRenameResult result
0x0114  GameCharServerTimeOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        time32_t time
0x0115  GameCharServerTimeOffsetOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        time32_t time
0x0116  GameWeaponStepOutgoing  [servidor->cliente] [ps_game:00516890->?] [game:006a7694->?] [game:006a633e->?]
        Array<uint16_t, 21> weaponStep
0x0117  GameGuildCharNameOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        uint32_t objectId
        String<21> charName
0x0119  GameCharNameAvailableOutgoing  [servidor->cliente] [ps_game:00516890->?] [game:006a7694->?] [game:006a633e->?]
        bool available
0x0122  GameSystemMessageOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->FUN_0069eb7e]
        bool32_t isNotification
        uint32_t messageNumber

## game/outgoing/0200.h
0x0204  GameItemBagToBagOutgoing  [servidor->cliente] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005dfac0]
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t srcType
        uint8_t srcTypeId
        uint8_t srcCount
        uint16_t srcQuality
        Gems srcGems
        CraftName srcCraftName
        uint8_t destBag
        uint8_t destSlot
        uint8_t destType
        uint8_t destTypeId
        uint8_t destCount
        uint16_t destQuality
        Gems destGems
        CraftName destCraftName
        } GameItemBagToBankOutgoing, GameItemBankToBankOutgoing
        #pragma pack(pop)
        #pragma pack(push, 1)
        struct GameItemBankToBagOutgoing
        {
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t srcType
        uint8_t srcTypeId
        uint8_t srcCount
        uint16_t srcQuality
        Gems srcGems
        CraftName srcCraftName
        uint8_t destBag
        uint8_t destSlot
        uint8_t destType
        uint8_t destTypeId
        uint8_t destCount
        uint16_t destQuality
        Gems destGems
        CraftName destCraftName
        uint32_t money
0x0205  GameItemGetOutgoing  [servidor->cliente] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005e0180]
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        Gems gems
        CraftName craftName
0x0206  GameItemDropOutgoing  [servidor->cliente] [ps_game:00476070->FUN_00456610] [game:005f1e10->FUN_005e0300]
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
  -     GameUserSkillGetResult  [servidor->cliente]
        Success,
        NotEnoughPoints,
        LevelTooLowToLearn,
        UnableToLearn
0x0209  GameUserSkillGetOutgoing  [servidor->cliente] [ps_game:00476070->FUN_004933f0] [game:005f1e10->FUN_005e0460]
        GameUserSkillGetResult result
        uint8_t number
        uint16_t skillId
        uint8_t skillLv
  -     GameUserPortalUseResult  [servidor->cliente]
        GuildInstance,
        GuildRankingBattleInactive,
        GuildRankingBattleAlreadyJoined,
        GuildRankAbove30thRequired,
        PartyInstance,
        GuildRankingBattleJoin,
        GuildHouseNotPurchased,
        GuildHouse5DayWaitTime,
        GuildHouseMaintenanceFeeNotPaid,
        PartyInstanceClosed,
        PartyMinimumCountRequired,
        FailedToEnter,
        FailedToJoinGoddessBattle,
0x020A  GameUserPortalUseOutgoing  [servidor->cliente] [ps_game:00476070->?] [game:005f1e10->FUN_005ea380]
        uint8_t portalIndex
        GameUserPortalUseResult result
0x020B  GameUserSetMapPosOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0590]
        uint32_t objectId
        uint16_t mapId
        float x
        float y
        float z
0x020C  GameUserGateKeeperUseOutgoing  [servidor->cliente] [ps_game:00476070->FUN_0041d4a0] [game:005f1e10->FUN_005e7ba0]
        bool success
        uint32_t money
  -     GameUserKillCountByIndex  [servidor->cliente]
        Kills,
        Deaths,
        Wins,
        Losses
0x020E  GameUserKillCountOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0670]
        GameUserKillCountByIndex byIndex
        uint32_t value
0x0210  GameUserSetRunOutgoing  [servidor->cliente] [ps_game:00476070->FUN_004ed0e0] [game:005f1e10->FUN_005e04d0]
        bool enabled
0x0213  GameUserSetMoneyOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0560]
        uint32_t money
0x0218  GameStatusResultInfoOutgoing  [servidor->cliente] [ps_game:00476070->FUN_0049d240] [game:005f1e10->FUN_005e82d0]
        uint8_t killLv
        uint8_t deathLv
0x0219  GameStatusResultKillOutgoing  [servidor->cliente] [ps_game:00476070->FUN_0049cfc0] [game:005f1e10->FUN_005e8320]
        bool success
        uint8_t statusPoints
0x021A  GameStatusResultDeathOutgoing  [servidor->cliente] [ps_game:00476070->FUN_0049d0f0] [game:005f1e10->FUN_005e8370]
        bool success
        uint32_t money
0x0221  GameUserItemCastOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e87a0]
        uint32_t objectId
0x0226  GameUserBodyChangeOutgoing  [servidor->cliente] [ps_game:00476070->?] [game:005f1e10->FUN_005e1330]
        uint32_t objectId
        uint8_t hair
        uint8_t face
        uint8_t size
        Sex sex
0x0229  GameRevengeMarkOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0710]
        uint32_t charId
        uint32_t killCount
0x022E  GameItemDurationOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e2aa0]
        uint8_t bag
        uint8_t slot
        time32_t fromDate
        time32_t toDate
        uint32_t unknown
  -     GameItemExpireNoticeType  [servidor->cliente]
        DeletedFromInventory = 883,
        DeletedFromWarehouse,
        MinutesLeftInventory,
        MinutesLeftWarehouse,
        HoursLeftInventory,
        HoursLeftWarehouse
0x022F  GameItemExpireNoticeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e2b50]
        uint8_t type
        uint8_t typeId
        uint8_t time
        GameItemExpireNoticeType noticeType
0x0230  GameCharHonorOutgoing  [servidor->cliente] [game:005f1e10->FUN_005df740]
        uint16_t honor

## game/outgoing/0300.h
0x0302  GameGetInfoUserHealthOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e08a0]
        uint32_t objectId
        uint32_t maxHealth
        uint32_t health
0x0303  GameGetInfoUserShapeOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005df8c0]
        uint32_t objectId
        bool dead
        uint8_t motion
        Country country
        Family family
        uint8_t hair
        uint8_t face
        uint8_t size
        Job job
        Sex sex
        PartyType partyType
        Grow grow
        uint32_t kills
        Array<GetInfoItemType, 8> equipment
        String<21> charName
        CloakInfo cloakInfo
        String<25> guildName
0x0303  GameGetInfoUserShapeOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005df8c0]
        uint32_t objectId
        bool dead
        uint8_t motion
        Country country
        Family family
        uint8_t hair
        uint8_t face
        uint8_t size
        Job job
        Sex sex
        PartyType partyType
        Grow grow
        uint32_t kills
        Array<GetInfoItemType, 17> equipment
        String<21> charName
        CloakInfo cloakInfo
        String<25> guildName
0x0305  GameGetInfoMobHealthOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0970]
        uint32_t objectId
        uint32_t health
0x0307  GameGetInfoUserItemsOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e07e0]
        uint8_t itemCount
        Array<GetInfoItemUnit_EP5, 13> itemList
        constexpr static int baseLength = 3
0x0307  GameGetInfoUserItemsOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e07e0]
        uint8_t itemCount
        Array<GetInfoItemUnit_EP5, 17> itemList
        constexpr static int baseLength = 3

## game/outgoing/0400.h
  -     GameItemZoneEnterType  [servidor->cliente]
        UserDrop = 1,
        MobDrop
0x0401  GameItemZoneEnterOutgoing  [servidor->cliente] [ps_game:0047b3a0->?]
        uint32_t objectId
        GameItemZoneEnterType enterType
        uint8_t type
        uint8_t typeId
        uint8_t count
        float x
        float y
        float z
0x0402  GameItemZoneLeaveOutgoing  [servidor->cliente] [ps_game:0047b3a0->?] [game:005f1e10->FUN_005e0a80]
        uint32_t objectId

## game/outgoing/0500.h
0x0501  GameCharMoveOutgoing  [servidor->cliente] [ps_game:00478490->FUN_0049af30] [ps_game:0047be40->?]
        uint32_t objectId
        uint8_t motion
        uint16_t direction
        float x
        float y
        float z
  -     GameCharAttackResult  [servidor->cliente]
        Normal,
        Critical,
        Miss,
        Failed,
        SuccessBuff,
        TooFarAway,
        NotEnoughMPSP,
        WrongEquipment,
        PreviousSkillRequired,
        CooldownNotOver,
        CannotAttack,
        WrongTarget,
        TooFastAttack
0x0502  GameCharAttackUserOutgoing  [servidor->cliente] [ps_game:00478490->FUN_0049b250] [ps_game:0047be40->FUN_004059b0] [game:005f1e10->FUN_005e0cf0]
        GameCharAttackResult result
        uint32_t objectId
        uint32_t targetId
        uint16_t targetDmgHP
        uint16_t targetDmgSP
        uint16_t targetDmgMP
0x0503  GameCharAttackMobOutgoing  [servidor->cliente] [ps_game:00478490->FUN_0049b250] [ps_game:0047be40->FUN_004059b0] [game:005f1e10->FUN_005e0d80]
        GameCharAttackResult result
        uint32_t objectId
        uint32_t targetId
        uint16_t targetDmgHP
        uint16_t targetDmgSP
        uint16_t targetDmgMP
  -     GameUserDeathKillerType  [servidor->cliente]
        User = 1,
        Mob,
        Npc
0x0504  GameUserDeathOutgoing  [servidor->cliente] [ps_game:0047be40->FUN_0041bb30] [game:005f1e10->FUN_005e0e10]
        uint32_t objectId
        GameUserDeathKillerType killerType
        uint32_t killerId
0x0505  GameUserRecoverOutgoing  [servidor->cliente] [ps_game:0047be40->FUN_0041bb30] [game:005f1e10->FUN_005e0e70]
        uint32_t objectId
        int32_t health
        int32_t mana
        int32_t stamina
0x0506  GameCharMotionOutgoing  [servidor->cliente] [ps_game:00478490->FUN_0049afb0] [ps_game:0047be40->?] [game:005f1e10->FUN_005e0ee0]
        uint32_t objectId
        MotionType motionType
0x0507  GameCharEquipmentOutgoing  [servidor->cliente] [ps_game:0047be40->FUN_004119b0] [game:005f1e10->FUN_005e1040]
        uint32_t objectId
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t enchantStep
        CloakInfo cloakInfo
0x050A  GameCharItemUseOutgoing  [servidor->cliente] [ps_game:00478490->FUN_00456610] [ps_game:0047be40->?] [game:005f1e10->FUN_005e12a0]
        uint32_t objectId
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
  -     GameCharMaxEnergyType  [servidor->cliente]
        HP, SP, MP
0x050B  GameCharMaxEnergyOutgoing  [servidor->cliente] [ps_game:0047be40->?] [game:005f1e10->FUN_005e13b0]
        uint32_t objectId
        GameCharMaxEnergyType type
        int32_t value
0x050C  GameCharUseSPMPOutgoing  [servidor->cliente] [ps_game:0047be40->?] [game:005f1e10->FUN_005e1410]
        int32_t stamina
        int32_t mana
0x050D  GameCharSkillSetOutgoing  [servidor->cliente] [ps_game:0047be40->?] [game:005f1e10->FUN_005e1460]
        uint32_t objectId
        uint16_t skillId
        uint8_t skillLv
0x050E  GameCharSkillRemoveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e14c0]
        uint32_t objectId
0x050F  GameUserSkillKeepOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e14f0]
        uint32_t objectId
        uint16_t skillId
        uint8_t skillLv
        uint16_t health
        uint16_t mana
        uint16_t stamina
0x0511  GameCharSkillUseOutgoing_EP5  [servidor->cliente] [ps_game:00478490->FUN_00493ef0] [game:005f1e10->FUN_005e15f0]
        uint8_t targetType
        uint32_t senderId
        uint32_t targetId
        uint16_t skillId
        uint8_t skillLv
        uint16_t health
        uint16_t stamina
        uint16_t mana
0x0511  GameCharSkillUseOutgoing_EP6  [servidor->cliente] [ps_game:00478490->FUN_00493ef0] [game:005f1e10->FUN_005e15f0]
        uint8_t targetType
        uint32_t senderId
        uint32_t targetId
        uint16_t skillId
        uint8_t skillLv
        uint16_t health
        uint16_t stamina
        uint16_t mana
        ToggleType toggleType
0x051D  GameCharShapeOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e3bf0]
        uint32_t objectId
        ShapeType shapeType
0x051D  GameCharShapeOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e3bf0]
        uint32_t objectId
        ShapeType shapeType
        uint32_t vehicleType
        uint32_t vehicleTypeId
0x0521  GameUserRecoverSetOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7560]
        int32_t health
        int32_t mana
        int32_t stamina
0x0522  GameUserKillInfoOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e75c0]
        uint32_t objectId
        uint32_t kills
0x0526  GameUserStatusOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e0f30]
        int32_t strength
        int32_t reaction
        int32_t intelligence
        int32_t wisdom
        int32_t dexterity
        int32_t luck
        int32_t minAttackPower
        int32_t maxAttackPower
        int32_t minMagicPower
        int32_t maxMagicPower
        int32_t defense
        int32_t resistance
0x0554  GameItemRepairOutgoing  [servidor->cliente] [ps_game:00478490->FUN_00456610] [game:005f1e10->FUN_005e0c60]
        uint8_t bag
        uint8_t slot
        uint32_t money

## game/outgoing/0600.h
0x0605  GameMobAttackCharOutgoing  [servidor->cliente] [ps_game:00406960->FUN_004ed2d0] [game:005f1e10->FUN_005e23f0]
        uint8_t damageType
        uint32_t objectId
        uint32_t targetId
        uint16_t health
        uint16_t mana
        uint16_t stamina
0x0610  GameMobRecoverOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e1e60]
        uint32_t objectId
        uint32_t healthAdd

## game/outgoing/0700.h
0x0703  GameShopSellOutgoing  [servidor->cliente]
        uint8_t result
        uint8_t bag
        uint8_t slot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint32_t money
0x0711  GameCharBankOutgoing_EP5  [servidor->cliente]
        uint32_t bankMoney
        uint8_t itemCount
        Array<BankUnit_EP5, 50> itemList
        constexpr static int baseLength = 7
0x0711  GameCharBankOutgoing_EP6_4  [servidor->cliente]
        uint32_t bankMoney
        uint8_t itemCount
        Array<BankUnit_EP6_4, 40> itemList
        constexpr static int baseLength = 7

## game/outgoing/0800.h
0x0803  GameCloakInfoAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e94f0]
        bool success
        uint8_t bag
        uint8_t slot
        CloakInfo cloakInfo
        uint32_t money
0x0804  GameCloakInfoRemoveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9590]
        uint8_t bag
        uint8_t slot
  -     GameLapisianAddResult  [servidor->cliente]
        Failure,
        Success
0x0805  GameLapisianAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e33d0]
        GameLapisianAddResult result
        uint8_t lapisianBag
        uint8_t lapisianSlot
        uint8_t lapisianCount
        uint8_t materialBag
        uint8_t materialSlot
        uint8_t materialCount
        uint8_t itemBag
        uint8_t itemSlot
        uint32_t money
        CraftName craftName
  -     GameItemComposeResult  [servidor->cliente]
        Success,
        Failure
0x0806  GameItemComposeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e2bc0]
        GameItemComposeResult result
        uint8_t bag
        uint8_t slot
        CraftName craftName
  -     GameItemRemakeResult  [servidor->cliente]
        Success,
        Failure,
        Failure_MakeTypeQ,
        Failure_MakeTypeB,
0x0807  GameItemRemakeOutgoing  [servidor->cliente] [ps_game:00406960->FUN_00413a50] [game:005f1e10->FUN_005e2c40]
        GameItemRemakeResult result
        ItemUnit newItem
0x0808  GameItemRemake2Outgoing  [servidor->cliente] [ps_game:00406960->FUN_00413a90] [game:005f1e10->FUN_005e3200]
        GameItemRemakeResult result
0x080B  GameItemGemComposeOutgoing  [servidor->cliente] [game:005f1e10->?]
        GameItemRemakeResult result
        ItemUnit newItem
0x080C  GameItemLapisianComposeOutgoing  [servidor->cliente] [ps_game:00406960->FUN_00414c70] [game:005f1e10->FUN_005e2db0]
        GameItemRemakeResult result
        ItemUnit newItem
  -     GameUpperRuneComposeResult  [servidor->cliente]
        Success,
        NotImplemented,
        Failure
0x080D  GameUpperRuneComposeOutgoing  [servidor->cliente] [ps_game:00406960->FUN_00419a70] [game:005f1e10->FUN_005e2f20]
        GameUpperRuneComposeResult result
        ItemUnit newItem
  -     GameItemLapisianRemakeResult  [servidor->cliente]
        Success,
        Failure = 3,
0x080E  GameItemLapisianRemakeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e3090]
        GameItemLapisianRemakeResult result
        ItemUnit newItem
  -     GameItemAbilityMoveResult  [servidor->cliente]
        Success,
        Failure
0x0811  GameItemAbilityMoveOutgoing  [servidor->cliente] [ps_game:00406960->FUN_004388d0]
        GameItemAbilityMoveResult result
        uint8_t srcBag
        uint8_t srcSlot
        uint8_t destBag
        uint8_t destSlot
0x0830  GameChaoticSquareResultOutgoing  [servidor->cliente]
        Array<uint8_t, 10> resultType
        Array<uint8_t, 10> resultTypeId
        uint32_t fortuneMoney
0x0831  GameChaoticSquareRecipeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e2850]
        uint32_t chance
        Array<uint8_t, 24> materialType
        uint8_t resultType
        Array<uint8_t, 24> materialTypeId
        uint8_t resultTypeId
        Array<uint8_t, 24> materialCount
        uint8_t resultCount
  -     GameItemSynthesisResult  [servidor->cliente]
        Success = 1,
        Failure
0x0832  GameItemSynthesisOutgoing  [servidor->cliente] [game:005f1e10->?]
        GameItemSynthesisResult result
0x0833  GameItemFreeSynthesisOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e28f0]
        GameItemSynthesisResult result

## game/outgoing/0900.h
0x0902  GameQuestStartOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e3760]
        uint32_t npcId
        uint16_t questId
0x0903  GameQuestEndOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e37b0]
        uint32_t npcId
        uint16_t questId
        bool success
        uint8_t resultIndex
        uint32_t exp
        uint32_t money
        uint8_t itemBag
        uint8_t itemSlot
        uint8_t itemType
        uint8_t itemTypeId
0x0903  GameQuestEndOutgoing_EP6  [servidor->cliente] [game:005f1e10->FUN_005e37b0]
        uint32_t npcId
        uint16_t questId
        bool success
        uint8_t resultIndex
        uint32_t exp
        uint32_t money
        Array<QuestItemUnit, 3> itemList
0x0907  GameQuestEndSelectOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e3930]
        uint16_t questId

## game/outgoing/0A00.h
0x0A01  GameExchangeRequestOutgoing  [servidor->cliente]
        uint32_t targetId
  -     GameExchangeAnswerResult  [servidor->cliente]
        Accepted,
        Rejected
0x0A02  GameExchangeAnswerOutgoing  [servidor->cliente]
        GameExchangeAnswerResult result
0x0A06  GameExchangeAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e96b0]
        uint8_t bag
        uint8_t slot
        uint8_t count
        uint8_t destSlot
0x0A09  GameExchangeAddDestOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e4c10]
        uint8_t destSlot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        Gems gems
        CraftName craftName
0x0A09  GameExchangeAddDestOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e4c10]
        uint8_t destSlot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        time32_t fromDate
        time32_t toDate
        Gems gems
        CraftName craftName
  -     GameExchangeConfirmType  [servidor->cliente]
        User = 1,
        ExchangeUser
0x0A0A  GameExchangeConfirmOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e4bc0]
        GameExchangeConfirmType type
        bool confirmed

## game/outgoing/0B00.h
0x0B0F  GamePartySetDivTypeOutgoing  [servidor->cliente] [ps_game:004752b0->FUN_0044e110] [game:005f1e10->FUN_005e8a10]
        DivType divType
0x0B10  GamePartySetAutoJoinOutgoing  [servidor->cliente] [ps_game:004752b0->FUN_0044e110] [game:005f1e10->FUN_005e8a40]
        bool isAutoJoin
0x0B1C  GamePartyBossMapPosOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e49d0]
        uint32_t x
        uint32_t y
        UnionType partyType

## game/outgoing/0D00.h
  -     GameGuildUserStatusType  [servidor->cliente]
        Quit = 102,
        Expelled,
        EnterWorld,
        LeaveWorld,
        EnterRankBattle,
        AuthLv1 = 201,
        AuthLv2,
        AuthLv3,
        AuthLv4,
        AuthLv5,
        AuthLv6,
        AuthLv7,
        AuthLv8,
        AuthLv9
0x0D0C  GameGuildUserStatusOutgoing  [servidor->cliente] [ps_game:00484fc0->FUN_00431eb0] [game:005f1e10->FUN_005e6d10]
        GameGuildUserStatusType statusType
        uint32_t charId
0x0D17  GameGuildJoinListAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e70d0]
        GuildJoinUserUnit joinUser
0x0D29  GameGuildBankItemListOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9ae0]
        uint8_t itemCount
        Array<GuildBankUnit, 50> itemList
        constexpr static int baseLength = 3

## game/outgoing/0E00.h
0x0E01  GameNpcZoneEnterOutgoing  [servidor->cliente]
        uint32_t objectId
        uint8_t npcType
        uint16_t npcTypeId
        float x
        float y
        float z
        uint16_t direction
0x0E02  GameNpcZoneLeaveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e4f10]
        uint32_t objectId
0x0E03  GameNpcMoveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e4f40]
        uint32_t objectId
        uint8_t motion
        float x
        float y
        float z

## game/outgoing/1100.h
0x1101  GameChatNormalOutgoing  [servidor->cliente]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0x1102  GameChatSendToOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5180]
        bool toSender
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 25
        constexpr int length() const { return baseLength + this->messageLength; }
0x1103  GameChatTradeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5250]
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 24
        constexpr int length() const { return baseLength + this->messageLength; }
0x1104  GameChatGuildOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5310]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0x1105  GameChatPartyOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e53d0]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0x1106  GameChatErrorOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5470]
        uint8_t result{ 1 }
0x1108  GameChatAllOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5540]
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 24
        constexpr int length() const { return baseLength + this->messageLength; }
0x1111  GameChatZoneOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e57d0]
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 24
        constexpr int length() const { return baseLength + this->messageLength; }
0x1112  GameChatUnionOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7610]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }

## game/outgoing/1F00.h
  -     GameRewardItemGetResult  [servidor->cliente]
        Success,
        Failure // 7188
0x1F01  GameRewardItemGetResultOutgoing  [servidor->cliente]
        GameRewardItemGetResult result
        uint32_t messageNumber
        uint32_t value; // <v>
  -     GameRewardItemMedalResult  [servidor->cliente]
        Bronze, // 7189
        Silver, // 7190
        Gold // 7191
0x1F02  GameRewardItemMedalOutgoing  [servidor->cliente]
        GameRewardItemMedalResult result
        uint8_t unknown1
        uint8_t unknown2
0x1F03  GameRewardItemListOutgoing  [servidor->cliente]
        uint32_t itemCount
        Array<RewardItemUnit, 20> itemList
        constexpr static int baseLength = 6
0x1F04  GameRewardItemGetOutgoing  [servidor->cliente]
        uint32_t unknown{ 0 }
0x1F05  GameRewardItemListIndexOutgoing  [servidor->cliente]
        uint32_t index
        uint32_t unknown{ 0 }
0x1F06  GameRewardItemEventEndedOutgoing  [servidor->cliente]

## game/outgoing/2200.h
  -     GameFriendAnswerResult  [servidor->cliente]
        Rejected,
        Accepted,
        NotFound
0x2203  GameFriendAnswerOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e76f0]
        GameFriendAnswerResult result
0x2204  GameFriendAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7720]
        uint32_t objectId
        Job job
        String<21> charName
0x2205  FriendRemoveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7790]
        uint32_t objectId
0x2206  GameFriendMemoOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e77c0]
        uint32_t objectId
        uint8_t memoLength
        String<51> memo
0x2209  GameBlockAddOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7960]
        uint32_t objectId
        String<21> charName
0x220A  GameBlockRemoveOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e79c0]
        uint32_t objectId
0x220B  GameBlockMemoOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e79f0]
        uint32_t objectId
        uint8_t memoLength
        String<51> memo
  -     GameBlockAnswerResult  [servidor->cliente]
        Failure,
        Success
0x220E  GameBlockAnswerOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e7a80]
        GameBlockAnswerResult result

## game/outgoing/2300.h
0x230B  GameMyShopBuyListOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e7f70]
        uint8_t itemCount
        Array<MyShopUnit_EP5, 20> itemList
        constexpr static int baseLength = 3
0x230B  GameMyShopBuyListOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e7f70]
        uint8_t itemCount
        Array<MyShopUnit_EP6_4, 20> itemList
        constexpr static int baseLength = 3

## game/outgoing/2400.h
0x240D  GamePvPExcAddDestOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e4c10]
        uint8_t destSlot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        Gems gems
        CraftName craftName
0x240D  GamePvPExcAddDestOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e4c10]
        uint8_t destSlot
        uint8_t type
        uint8_t typeId
        uint8_t count
        uint16_t quality
        time32_t fromDate
        time32_t toDate
        Gems gems
        CraftName craftName

## game/outgoing/2500.h
0x2501  GamePvPGuildRequestOutgoing  [servidor->cliente]
        uint32_t senderId
        uint32_t targetId
  -     GamePvPGuildAnswerResult  [servidor->cliente]
        Rejected,
        Accepted,
        CannotRequest,
        DidNotRespond
0x2502  GamePvPGuildAnswerOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e8580]
        GamePvPGuildAnswerResult result
        uint32_t charId

## game/outgoing/2600.h
  -     GamePointBuyResult  [servidor->cliente]
        Success,
        ProductCodeDoesNotExist,
        NotEnoughPoints,
        NotEnoughSlots
0x2602  GamePointBuyOutgoing_EP5  [servidor->cliente] [game:005f1e10->FUN_005e97c0]
        GamePointBuyResult result
        uint32_t remainingPoints
        PointLogUnit log
        uint8_t itemCount
        Array<PointItemUnit_EP5, 24> itemList
        constexpr static int baseLength = 37
0x2602  GamePointBuyOutgoing_EP6_4  [servidor->cliente] [game:005f1e10->FUN_005e97c0]
        GamePointBuyResult result
        uint32_t remainingPoints
        PointLogUnit log
        uint8_t itemCount
        Array<PointItemUnit_EP6_4, 24> itemList
        constexpr static int baseLength = 37
  -     GamePointGiftSendResult  [servidor->cliente]
        Success,
        CharNameDoesNotExist,
        SameAccount,
        Full,
        NotEnoughSlots,
        InsertError,
        ProductCodeDoesNotExist,
        PointUpdateError,
        LogError,
        ProcessBusy,
        NotEnoughPoints
0x2603  GamePointGiftSendOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e91b0]
        GamePointGiftSendResult result
        String<21> targetName
        uint32_t remainingPoints
        PointLogUnit log
0x2605  GamePointOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9ab0]
        uint32_t points
0x2606  GamePointStoredItemListOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e90c0]
        uint8_t itemCount
        Array<PointStoredItemUnit, 240> itemList
        constexpr static int baseLength = 3
0x2607  GamePointStoredItemGetOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9150]
        uint8_t npcSlot
        uint8_t bag
        uint8_t slot

## game/outgoing/B100.h
0xB101  GameBillingItemListOutgoing  [servidor->cliente]
        uint8_t itemCount
        Array<BillingItemUnit, 240> itemList
        constexpr static int baseLength = 3
0xB102  GameBillingItemGetOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9060]
        uint8_t npcSlot
        uint8_t bag
        uint8_t slot
0xB103  GameBillingServiceTypeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e93c0]
        uint8_t serviceType
        time32_t expireTime
0xB105  GameBillingLogoutTimeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9440]
        time32_t time
0xB106  GameBillingProductListOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e9470]
        uint8_t itemCount
        Array<BillingProductList, 128> itemList
        constexpr static int baseLength = 3

## game/outgoing/F100.h
0xF101  GameAdminChatNormalOutgoing  [servidor->cliente]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0xF102  GameAdminChatSendToOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5920]
        bool toSender
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 25
        constexpr int length() const { return baseLength + this->messageLength; }
0xF103  GameAdminChatTradeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e59f0]
        String<21> senderName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 24
        constexpr int length() const { return baseLength + this->messageLength; }
0xF104  GameAdminChatGuildOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5ab0]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0xF105  GameAdminChatPartyOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5b70]
        uint32_t senderId
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 7
        constexpr int length() const { return baseLength + this->messageLength; }
0xF106  GameAdminNotifyOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e5c10]
        uint16_t messageLength
        String<2000> message
        constexpr static int baseLength = 4
        constexpr int length() const { return baseLength + this->messageLength; }

## game/outgoing/F500.h
0xF501  GameAdminCmdErrorOutgoing  [servidor->cliente]
        uint16_t errorType

## game/outgoing/F700.h
  -     GameAdminCmdBSetStatusType  [servidor->cliente]
        Grow,
        Level,
        Money,
        StatusPoints,
        SkillPoints,
        Str,
        Dex,
        Rec,
        Int,
        Luc,
        Wis,
        Hg,
        Vg,
        Cg,
        Og,
        Ig,
        Exp,
        Kills,
        Deaths
0xF701  GameAdminCmdBSetStatusOutgoing  [servidor->cliente] [ps_game:00480d20->FUN_00414d40]
        GameAdminCmdBSetStatusType type
        uint32_t value

## game/outgoing/F900.h
0xF908  GameAdminCmdDNoticeToOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e64f0]
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 3
        constexpr int length() const { return baseLength + this->messageLength; }
0xF90B  GameAdminCmdDNoticeOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e6670]
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 3
        constexpr int length() const { return baseLength + this->messageLength; }

## gameLog/GameLogItem.h
  -     GameLogItem  [estructura]
        uint64_t uniqueId
        uint32_t itemId
        String<32> itemName
        Gems gems
        time32_t makeTime
        CraftName craftName

## gameLog/GameLogItemCompose.h
  -     GameLogItemCompose  [estructura]
        uint64_t composeUniqueId
        uint32_t composeItemId
        CraftName oldCraftName

## gameLog/GameLogItemDrop.h
  -     GameLogItemDrop  [estructura]
        uint8_t bag
        uint8_t slot
        uint8_t count

## gameLog/GameLogItemGet.h
  -     GameLogItemGetType  [estructura]
        ItemCreate = 1,
        ItemRemake
  -     GameLogItemGet  [estructura]
        GameLogItemGetType getType
        uint8_t count

## gameLog/GameLogItemRemake.h
  -     GameLogItemRemake  [estructura]
        uint64_t deleteUniqueId1
        uint64_t deleteUniqueId2
        uint64_t deleteUniqueId3

## gameLog/GameLogMain.h
  -     GameLogMain  [estructura]
        uint32_t billingId
        String<32> username
        uint32_t charId
        String<21> charName
        uint16_t level
        uint32_t exp
        uint16_t mapId
        float x
        float y
        float z
        time32_t actionTime

## gameLog/GameLogQuest.h
  -     GameLogQuest  [estructura]
        uint16_t questId
        String<32> questName

## gameLog/GameLogQuestEnd.h
  -     GameLogQuestEnd  [estructura]
        bool success
        uint32_t money
        uint32_t itemId
        uint8_t itemCount
        String<32> itemName

## gameLog/incoming/0400.h
  -     GameLogItemGetIncoming  [entrante al servidor]
        GameLogItemGet packet{ 0x401 }
  -     GameLogItemDropIncoming  [entrante al servidor]
        GameLogItemDrop packet{ 0x402 }
  -     GameLogItemComposeIncoming  [entrante al servidor]
        GameLogItemCompose packet{ 0x427 }
  -     GameLogItemRemakeIncoming  [entrante al servidor]
        GameLogItemRemake packet{ 0x429 }

## gameLog/incoming/0500.h
  -     GameLogQuestEndIncoming  [entrante al servidor]
        GameLogQuestEnd packet{ 0x502 }

## gameLog/incoming/0900.h
  -     GameLogChatType  [entrante al servidor]
        Normal = 1,
        To,
        Guild,
        Party,
        Trade = 5,
        All = 5,
        Shout,
        Zone
0x0901  GameLogChatAIncoming  [entrante al servidor] [game:005f1e10->FUN_005e36e0]
        uint32_t billingId
        uint32_t charId
        uint16_t mapId
        GameLogChatType chatType
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 14
        constexpr int length() const { return baseLength + this->messageLength; }
0x0902  GameLogChatBIncoming  [entrante al servidor] [game:005f1e10->FUN_005e3760]
        uint32_t billingId
        uint32_t charId
        uint16_t mapId
        GameLogChatType chatType
        String<21> targetName
        uint8_t messageLength
        String<128> message
        constexpr static int baseLength = 35
        constexpr int length() const { return baseLength + this->messageLength; }

## gameLog/incoming/0A00.h
  -     GameLogBossMobActionType  [entrante al servidor]
        None,
        Attack,
        Damage,
        Heal,
        Death,
        DebuffAdd,
        DebuffRemove,
        ItemDrop,
        MoneyDrop
0x0A04  GameLogBossMobIncoming  [entrante al servidor] [game:005f1e10->FUN_005e4b90]
        uint32_t mapId
        float x
        float y
        float z
        GameLogBossMobActionType actionType
        String<32> bossName; // Text1
        String<32> charName; // Text3
        String<32> skillName; // Text4
        uint32_t damage
        uint32_t health

## gameLog/incoming/0C00.h
0x0C01  GameLogAdminCmdAIncoming  [entrante al servidor]
        uint32_t billingId
        String<32> username
        uint32_t charId
        String<21> charName
        uint16_t mapId
        float x
        float y
        float z
        AuthStatus authStatus
        String<32> cmdName
0x0C02  GameLogAdminCmdBIncoming  [entrante al servidor] [game:005f1e10->FUN_005e4660]
        uint32_t billingId
        String<32> username
        uint32_t charId
        String<21> charName
        uint16_t mapId
        float x
        float y
        float z
        AuthStatus authStatus
        String<32> cmdName
        String<21> targetName
0x0C03  GameLogAdminCmdCIncoming  [entrante al servidor] [game:005f1e10->FUN_005e46c0]
        uint32_t billingId
        String<32> username
        uint32_t charId
        String<21> charName
        uint16_t mapId
        float x
        float y
        float z
        AuthStatus authStatus
        String<32> cmdName
        String<21> targetName
        String<256> cmdInfo

## login/incoming/A100.h
0xA102  LoginIncoming  [cliente->servidor] [game:005f1e10->FUN_005e3e10]
        String<32> username
        String<16> password

## login/incoming/A200.h
0xA202  LoginSelectServerIncoming  [cliente->servidor]
        uint8_t serverId
        uint32_t clientVersion

## login/outgoing/A100.h
  -     LoginResult  [servidor->cliente]
0xA102  LoginOutgoing  [servidor->cliente] [game:005f1e10->FUN_005e3e10]
        LoginResult result
        uint32_t billingId
        AuthStatus authStatus
        Array<uint8_t, 16> sessionKey

## login/outgoing/A200.h
0xA202  LoginSelectServerOutgoing  [servidor->cliente]
        uint8_t serverId
        uint32_t ipv4

## session/incoming/1B00.h
0x1B03  SessionMgrPreBuyProductIncoming  [entrante al servidor]
        uint32_t billingId
        String<32> username
        String<21> productCode
        String<21> targetName
        uint32_t purchasePoints
        uint32_t ipv4

## session/outgoing/0100.h
0x0105  SessionSetPayLetterOutgoing  [servidor->cliente] [game:006a7694->?] [game:006a633e->?] [game:005ab4e0->?]
        bool enable

====================================================================================================
6. DESPACHADORES (switch) ENCONTRADOS EN LOS .EXE: caso -> funcion invocada
====================================================================================================
Cada bloque es una funcion con un switch grande, decompilada en ANEXO_D_decompilados\<programa>\<direccion>.c. La sangria indica nivel de anidacion (switch dentro de switch = grupo de opcode -> subcodigo). Los valores >= 0x100 suelen ser opcodes completos de 16 bits.

##### ps_game.exe: 28 funciones con switch

[ps_game] 00409460  tabla_salto=49  tamano=8077B  casos=48  rango=0x0..0x44  
      case 0x0 -> FUN_004f0f90 <Red IOCP: aceptacion, workers,>
      case 0x1 -> FUN_004eab00 <Sincronizacion, hilos, memoria>
      case 0x2 -> FUN_004e9aa0 <Sincronizacion, hilos, memoria>
      case 0x3 -> FUN_004ef590 <Sincronizacion, hilos, memoria>
      case 0x4 -> (inline)
      case 0x5 -> FUN_00414e00 <Sincronizacion, hilos, memoria>
      case 0x6 -> FUN_004e9aa0 <Sincronizacion, hilos, memoria>
      case 0x7 -> FUN_004e9980 <Red IOCP: aceptacion, workers,>
      case 0x8 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x9 -> FUN_00414c90 <Sincronizacion, hilos, memoria>
      case 0xA -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0xB -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xC -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> (inline)
      case 0x1A -> (inline)
      case 0x1F -> FUN_004e1670 <Configuracion INI, comandos GM>
      case 0x22 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x25 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x30 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x32 -> (inline)
      case 0x33 -> (inline)
      case 0x34 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x35 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x36 -> (inline)
      case 0x37 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x38 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x39 -> (inline)
      case 0x3A -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x3B -> FUN_00407b50 <Sincronizacion, hilos, memoria>
      case 0x3C -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x3D -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x3E -> (inline)
      case 0x3F -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x40 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>
      case 0x43 -> (inline)
      case 0x44 -> FUN_0051ba99 <Mundo: mapas, zonas, regiones,>

[ps_game] 00495570  tabla_salto=49  tamano=1083B  casos=49  rango=0x1..0x31  
      case 0x1 -> FUN_00490830 <Sincronizacion, hilos, memoria>
      case 0x2 -> FUN_00490a70 <Sincronizacion, hilos, memoria>
      case 0x3 -> FUN_00490960 <Sincronizacion, hilos, memoria>
      case 0x4 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x5 -> FUN_00490830 <Sincronizacion, hilos, memoria>
      case 0x6 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x7 -> FUN_00490a70 <Sincronizacion, hilos, memoria>
      case 0x8 -> FUN_00490960 <Sincronizacion, hilos, memoria>
      case 0x9 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> FUN_00491600 <Sincronizacion, hilos, memoria>
      case 0x11 -> FUN_00491600 <Sincronizacion, hilos, memoria>
      case 0x12 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x13 -> (inline)
      case 0x14 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x15 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x16 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x17 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x18 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x19 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1A -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1B -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1C -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1D -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1E -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x1F -> FUN_00460e40 <Sincronizacion, hilos, memoria>
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> (inline)
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x29 -> (inline)
      case 0x2A -> (inline)
      case 0x2B -> (inline)
      case 0x2C -> (inline)
      case 0x2D -> (inline)
      case 0x2E -> (inline)
      case 0x2F -> (inline)
      case 0x30 -> (inline)
      case 0x31 -> FUN_00490830 <Sincronizacion, hilos, memoria>

[ps_game] 00510600  tabla_salto=38  tamano=4222B  casos=38  rango=0x0..0x25  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> FUN_0050fc80 <Scripting Lua>
      case 0x6 -> FUN_0050fc80 <Scripting Lua>
      case 0x7 -> FUN_0050fd70 <Scripting Lua>
      case 0x8 -> FUN_0050e730 <Scripting Lua>
      case 0x9 -> FUN_0050fd70 <Scripting Lua>
      case 0xA -> FUN_0050c320 <Scripting Lua>
      case 0xB -> FUN_0050fc80 <Scripting Lua>
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> FUN_0050c3d0 <Usuarios y personajes (CUser):>
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> FUN_00510260 <Usuarios y personajes (CUser):>
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> FUN_00510050 <Scripting Lua>
      case 0x19 -> FUN_005100e0 <Scripting Lua>
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> FUN_0050d280 <Usuarios y personajes (CUser):>
      case 0x1D -> FUN_0050d280 <Usuarios y personajes (CUser):>
      case 0x1E -> (inline)
      case 0x1F -> (inline)
      case 0x20 -> FUN_0050f9e0 <Sincronizacion, hilos, memoria>
      case 0x21 -> FUN_0050d450 <Usuarios y personajes (CUser):>
      case 0x22 -> (inline)
      case 0x23 -> FUN_00512a30 <Sincronizacion, hilos, memoria>
      case 0x24 -> FUN_005128a0 <Usuarios y personajes (CUser):>
      case 0x25 -> FUN_0050cba0 <Usuarios y personajes (CUser):>

[ps_game] 0053f1db  tabla_salto=32  tamano=5632B  casos=31  rango=0x1..0x1f  _memcmp
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> (inline)
      case 0x19 -> (inline)
      case 0x1E -> (inline)
      case 0x1F -> (inline)

[ps_game] 00472da0  tabla_salto=28  tamano=6438B  casos=33  rango=0x0..0x4a  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x0 -> FUN_00490da0 <Sincronizacion, hilos, memoria>
      case 0x11 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x19 -> (inline)
      case 0x1E -> FUN_00419890 <Sincronizacion, hilos, memoria>
      case 0x1F -> (inline)
      case 0x20 -> (inline)
      case 0x21 -> FUN_0048fbc0 <Sincronizacion, hilos, memoria>
      case 0x22 -> FUN_0048f710 <Sincronizacion, hilos, memoria>
      case 0x23 -> FUN_004728e0 <Sincronizacion, hilos, memoria>
      case 0x26 -> FUN_004728e0 <Sincronizacion, hilos, memoria>
      case 0x27 -> FUN_00472880 <Sincronizacion, hilos, memoria>
      case 0x28 -> (inline)
      case 0x29 -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0x2A -> FUN_004d7690 <Sincronizacion, hilos, memoria>
      case 0x2B -> FUN_00492fe0 <Sincronizacion, hilos, memoria>
      case 0x2E -> FUN_004728e0 <Sincronizacion, hilos, memoria>
      case 0x2F -> FUN_00472880 <Sincronizacion, hilos, memoria>
      case 0x30 -> FUN_00472880 <Sincronizacion, hilos, memoria>
      case 0x31 -> FUN_00472880 <Sincronizacion, hilos, memoria>
      case 0x32 -> FUN_00464ff0 <Usuarios y personajes (CUser):>
      case 0x33 -> FUN_004ed2d0 <Sincronizacion, hilos, memoria>
      case 0x38 -> FUN_00472880 <Sincronizacion, hilos, memoria>
      case 0x3B -> (inline)
      case 0x44 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0x46 -> FUN_0048f710 <Sincronizacion, hilos, memoria>
      case 0x49 -> FUN_0041b8c0 <Sincronizacion, hilos, memoria>
      case 0x4A -> FUN_00472880 <Sincronizacion, hilos, memoria>

[ps_game] 00483430  tabla_salto=24  tamano=3506B  casos=23  rango=0xfa01..0xfa1b  
      case 0xFA01 -> FUN_004913e0 <Sincronizacion, hilos, memoria>
      case 0xFA02 -> FUN_004913e0 <Sincronizacion, hilos, memoria>
      case 0xFA05 -> FUN_004807a0 <Usuarios y personajes (CUser):>
      case 0xFA06 -> FUN_004807a0 <Usuarios y personajes (CUser):>
      case 0xFA07 -> FUN_00414d40 <Grupos, gremios y alianzas>
      case 0xFA08 -> FUN_00414d40 <Grupos, gremios y alianzas>
      case 0xFA09 -> FUN_00414d40 <Grupos, gremios y alianzas>
      case 0xFA0A -> (inline)
      case 0xFA0B -> FUN_00414cc0 <Sincronizacion, hilos, memoria>
      case 0xFA0C -> FUN_00480770 <Usuarios y personajes (CUser):>
      case 0xFA0D -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xFA0E -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xFA0F -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xFA10 -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xFA11 -> FUN_0042fd40 <Usuarios y personajes (CUser):>
      case 0xFA12 -> (inline)
      case 0xFA13 -> FUN_004388f0 <Sincronizacion, hilos, memoria>
      case 0xFA14 -> FUN_004388f0 <Sincronizacion, hilos, memoria>
      case 0xFA15 -> FUN_004388f0 <Sincronizacion, hilos, memoria>
      case 0xFA18 -> FUN_00429b00 <Sincronizacion, hilos, memoria>
      case 0xFA19 -> (inline)
      case 0xFA1A -> FUN_00441f30 <Items, drops, tienda, mercado,>
      case 0xFA1B -> FUN_004388f0 <Sincronizacion, hilos, memoria>

[ps_game] 00476070  tabla_salto=22  tamano=6483B  casos=26  rango=0x3..0x227  
      case 0x204 -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x205 -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x206 -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x208 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x209 -> FUN_004933f0 <Sincronizacion, hilos, memoria>
      case 0x20A -> (inline)
      case 0x227 -> FUN_00430260 <Sincronizacion, hilos, memoria>
        case 0x3 -> FUN_0042fa40 <Sincronizacion, hilos, memoria>
        case 0x4 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
        case 0x5 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
        case 0x6 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0x20C -> FUN_0041d4a0 <Sincronizacion, hilos, memoria>
      case 0x210 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x212 -> FUN_0049ace0 <Sincronizacion, hilos, memoria>
      case 0x214 -> FUN_0048f710 <Sincronizacion, hilos, memoria>
      case 0x215 -> FUN_0048fbc0 <Sincronizacion, hilos, memoria>
      case 0x216 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x218 -> FUN_0049d240 <Red IOCP: aceptacion, workers,>
      case 0x219 -> FUN_0049cfc0 <Red IOCP: aceptacion, workers,>
      case 0x21A -> FUN_0049d0f0 <Red IOCP: aceptacion, workers,>
      case 0x21C -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0x21D -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0x21E -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0x220 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x224 -> FUN_00414d80 <Sincronizacion, hilos, memoria>
      case 0x226 -> (inline)

[ps_game] 004752b0  tabla_salto=21  tamano=3410B  casos=21  rango=0xb02..0xb1b  
      case 0xB02 -> FUN_00475250 <Red IOCP: aceptacion, workers,>
      case 0xB03 -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0xB05 -> (inline)
      case 0xB0D -> FUN_0044f5f0 <Sincronizacion, hilos, memoria>
      case 0xB06 -> FUN_0044e260 <Sincronizacion, hilos, memoria>
      case 0xB07 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB09 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB0C -> (inline)
      case 0xB0E -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB0F -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB10 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB11 -> FUN_00414ce0 <Sincronizacion, hilos, memoria>
      case 0xB12 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB13 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB14 -> FUN_00475280 <Red IOCP: aceptacion, workers,>
      case 0xB15 -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0xB16 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB17 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB18 -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB1A -> FUN_0044e110 <Sincronizacion, hilos, memoria>
      case 0xB1B -> FUN_004d5250 <Sincronizacion, hilos, memoria>

[ps_game] 004b5a70  tabla_salto=21  tamano=269B  casos=20  rango=0x7..0x22  
      case 0x7 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x8 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x9 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x10 -> FUN_004a1050 <Sincronizacion, hilos, memoria>
      case 0x11 -> FUN_004a1050 <Sincronizacion, hilos, memoria>
      case 0x14 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x15 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x16 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x17 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x18 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x19 -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1A -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1B -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1C -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1D -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1E -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x1F -> FUN_004a0db0 <Sincronizacion, hilos, memoria>
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> (inline)

[ps_game] 00480d20  tabla_salto=19  tamano=4203B  casos=38  rango=0x0..0xf70f  
      case 0xF701 -> FUN_00414d40 <Grupos, gremios y alianzas>
        case 0x0 -> FUN_0047abe0 <Usuarios y personajes (CUser):>
        case 0x1 -> FUN_00464ff0 <Usuarios y personajes (CUser):>
          case 0x0 -> (inline)
          case 0x1 -> (inline)
          case 0x2 -> (inline)
          case 0x3 -> (inline)
          case 0x4 -> (inline)
          case 0x5 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
        case 0x2 -> FUN_0047aae0 <Sincronizacion, hilos, memoria>
        case 0x3 -> FUN_0047ac60 <Usuarios y personajes (CUser):>
        case 0x4 -> FUN_0047aca0 <Usuarios y personajes (CUser):>
        case 0x5 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0x6 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0x7 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0x8 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0x9 -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0xA -> FUN_00460e40 <Sincronizacion, hilos, memoria>
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> FUN_00464ff0 <Usuarios y personajes (CUser):>
        case 0x11 -> (inline)
        case 0x12 -> (inline)
      case 0xF702 -> FUN_004059b0 <Sincronizacion, hilos, memoria>
      case 0xF703 -> FUN_00414db0 <Sincronizacion, hilos, memoria>
      case 0xF704 -> FUN_00408c00 <Usuarios y personajes (CUser):>
      case 0xF705 -> FUN_00408c00 <Usuarios y personajes (CUser):>
      case 0xF706 -> FUN_004e9980 <Red IOCP: aceptacion, workers,>
      case 0xF707 -> FUN_004e9aa0 <Sincronizacion, hilos, memoria>
      case 0xF708 -> FUN_00480770 <Usuarios y personajes (CUser):>
      case 0xF709 -> FUN_00414c90 <Sincronizacion, hilos, memoria>
      case 0xF70C -> FUN_00424450 <Sincronizacion, hilos, memoria>
      case 0xF70D -> FUN_00424450 <Sincronizacion, hilos, memoria>
      case 0xF70E -> FUN_00425430 <Sincronizacion, hilos, memoria>
      case 0xF70F -> FUN_00408c00 <Usuarios y personajes (CUser):>

[ps_game] 00494140  tabla_salto=18  tamano=1445B  casos=17  rango=0x45..0x62  
      case 0x45 -> FUN_004977b0 <Sincronizacion, hilos, memoria>
      case 0x52 -> (inline)
      case 0x53 -> (inline)
      case 0x55 -> (inline)
      case 0x56 -> (inline)
      case 0x57 -> (inline)
      case 0x58 -> FUN_004913e0 <Sincronizacion, hilos, memoria>
      case 0x59 -> FUN_0041cfd0 <Sincronizacion, hilos, memoria>
      case 0x5A -> FUN_00461570 <Sincronizacion, hilos, memoria>
      case 0x5B -> FUN_00495570 <Sincronizacion, hilos, memoria>
      case 0x5C -> (inline)
      case 0x5D -> FUN_00496880 <Sincronizacion, hilos, memoria>
      case 0x5E -> FUN_004630e0 <Sincronizacion, hilos, memoria>
      case 0x5F -> FUN_004630e0 <Sincronizacion, hilos, memoria>
      case 0x60 -> (inline)
      case 0x61 -> FUN_004564c0 <Sincronizacion, hilos, memoria>
      case 0x62 -> (inline)

[ps_game] 00406960  tabla_salto=18  tamano=3398B  casos=21  rango=0x602..0x81b  
          case 0x602 -> FUN_004ef590 <Sincronizacion, hilos, memoria>
          case 0x603 -> FUN_004e9aa0 <Sincronizacion, hilos, memoria>
          case 0x604 -> FUN_004e9980 <Red IOCP: aceptacion, workers,>
          case 0x605 -> FUN_004ed2d0 <Sincronizacion, hilos, memoria>
          case 0x802 -> FUN_00414b20 <Sincronizacion, hilos, memoria>
          case 0x807 -> FUN_00413a50 <Sincronizacion, hilos, memoria>
          case 0x808 -> FUN_00413a90 <Sincronizacion, hilos, memoria>
          case 0x809 -> FUN_00414b20 <Sincronizacion, hilos, memoria>
          case 0x80C -> FUN_00414c70 <Sincronizacion, hilos, memoria>
          case 0x80D -> FUN_00419a70 <Sincronizacion, hilos, memoria>
          case 0x80F -> FUN_00414b20 <Sincronizacion, hilos, memoria>
          case 0x810 -> FUN_004388d0 <Sincronizacion, hilos, memoria>
          case 0x811 -> FUN_004388d0 <Sincronizacion, hilos, memoria>
          case 0x812 -> FUN_00414c70 <Sincronizacion, hilos, memoria>
          case 0x813 -> FUN_004388d0 <Sincronizacion, hilos, memoria>
          case 0x814 -> FUN_00414c70 <Sincronizacion, hilos, memoria>
          case 0x815 -> FUN_004388d0 <Sincronizacion, hilos, memoria>
          case 0x816 -> FUN_00414c70 <Sincronizacion, hilos, memoria>
          case 0x817 -> FUN_00419bc0 <Sincronizacion, hilos, memoria>
          case 0x818 -> FUN_00419430 <Sincronizacion, hilos, memoria>
          case 0x81B -> FUN_0040bba0 <Configuracion INI, comandos GM>

[ps_game] 004862b0  tabla_salto=18  tamano=2503B  casos=17  rango=0x1c01..0x1c17  
      case 0x1C01 -> FUN_00441ca0 <Items, drops, tienda, mercado,>
      case 0x1C02 -> FUN_00441e20 <Items, drops, tienda, mercado,>
      case 0x1C03 -> FUN_00442060 <Items, drops, tienda, mercado,>
      case 0x1C04 -> FUN_00442140 <Red IOCP: aceptacion, workers,>
      case 0x1C05 -> FUN_004423d0 <Red IOCP: aceptacion, workers,>
      case 0x1C06 -> FUN_00442620 <Sincronizacion, hilos, memoria>
      case 0x1C07 -> FUN_004427f0 <Sincronizacion, hilos, memoria>
      case 0x1C08 -> (inline)
      case 0x1C09 -> FUN_00442b20 <Sincronizacion, hilos, memoria>
      case 0x1C0A -> FUN_00442fc0 <Sincronizacion, hilos, memoria>
      case 0x1C0B -> FUN_00443730 <Items, drops, tienda, mercado,>
      case 0x1C0C -> FUN_00443e90 <Sincronizacion, hilos, memoria>
      case 0x1C0D -> FUN_00443ff0 <Red IOCP: aceptacion, workers,>
      case 0x1C14 -> FUN_00444220 <Red IOCP: aceptacion, workers,>
      case 0x1C15 -> FUN_00444410 <Items, drops, tienda, mercado,>
      case 0x1C16 -> FUN_00446460 <Items, drops, tienda, mercado,>
      case 0x1C17 -> FUN_00446420 <Items, drops, tienda, mercado,>

[ps_game] 00484fc0  tabla_salto=17  tamano=4667B  casos=20  rango=0x34..0xd35  
      case 0xD03 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD04 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD05 -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0xD06 -> FUN_0041c6e0 <Sincronizacion, hilos, memoria>
      case 0xD07 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0xD08 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD09 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD0A -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD0C -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD20 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0xD21 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD22 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD23 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD25 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD34 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
      case 0xD35 -> FUN_00431eb0 <Sincronizacion, hilos, memoria>
                case 0x34 -> (inline)
                case 0x35 -> (inline)
                case 0x36 -> (inline)
                case 0x37 -> (inline)

[ps_game] 00516890  tabla_salto=16  tamano=117B  casos=15  rango=0x25..0x11b  
      case 0x25 -> (inline)
      case 0x2A -> (inline)
      case 0x2B -> (inline)
      case 0x2D -> (inline)
      case 0x2F -> (inline)
      case 0x3C -> (inline)
      case 0x3E -> (inline)
      case 0x5E -> (inline)
      case 0x101 -> (inline)
      case 0x10F -> (inline)
      case 0x116 -> (inline)
      case 0x118 -> (inline)
      case 0x119 -> (inline)
      case 0x11A -> (inline)
      case 0x11B -> (inline)

[ps_game] 00494760  tabla_salto=16  tamano=1059B  casos=16  rango=0x51..0x62  
      case 0x51 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x52 -> (inline)
      case 0x53 -> (inline)
      case 0x55 -> (inline)
      case 0x56 -> (inline)
      case 0x57 -> (inline)
      case 0x58 -> (inline)
      case 0x61 -> FUN_004913e0 <Sincronizacion, hilos, memoria>
      case 0x59 -> (inline)
      case 0x5A -> FUN_00461570 <Sincronizacion, hilos, memoria>
      case 0x5B -> FUN_00495570 <Sincronizacion, hilos, memoria>
      case 0x5C -> (inline)
      case 0x5E -> FUN_00462940 <Sincronizacion, hilos, memoria>
      case 0x5F -> FUN_004629d0 <Sincronizacion, hilos, memoria>
      case 0x60 -> (inline)
      case 0x62 -> (inline)

[ps_game] 004d9da0  tabla_salto=16  tamano=2364B  casos=16  rango=0x0..0xf  CGameData::LoadConstMob
            case 0x0 -> (inline)
            case 0x1 -> (inline)
            case 0x2 -> (inline)
            case 0x3 -> (inline)
            case 0x4 -> (inline)
            case 0x5 -> (inline)
            case 0x6 -> (inline)
            case 0x7 -> (inline)
            case 0x8 -> (inline)
            case 0x9 -> (inline)
            case 0xA -> (inline)
            case 0xB -> (inline)
            case 0xC -> (inline)
            case 0xD -> (inline)
            case 0xE -> (inline)
            case 0xF -> (inline)

[ps_game] 00478490  tabla_salto=15  tamano=3311B  casos=14  rango=0x501..0x559  
      case 0x501 -> FUN_0049af30 <Sincronizacion, hilos, memoria>
      case 0x502 -> FUN_0049b250 <Sincronizacion, hilos, memoria>
      case 0x503 -> FUN_0049b250 <Sincronizacion, hilos, memoria>
      case 0x506 -> FUN_0049afb0 <Sincronizacion, hilos, memoria>
      case 0x50A -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x511 -> FUN_00493ef0 <Sincronizacion, hilos, memoria>
      case 0x517 -> FUN_0049b250 <Sincronizacion, hilos, memoria>
      case 0x552 -> FUN_0041dcc0 <Sincronizacion, hilos, memoria>
      case 0x553 -> FUN_00467f60 <Sincronizacion, hilos, memoria>
      case 0x554 -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x555 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x556 -> FUN_0049dd00 <Sincronizacion, hilos, memoria>
      case 0x557 -> FUN_00456610 <Sincronizacion, hilos, memoria>
      case 0x559 -> FUN_00472b80 <Sincronizacion, hilos, memoria>

[ps_game] 0050ecf0  tabla_salto=15  tamano=1093B  casos=18  rango=0x2..0x25  
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x8 -> (inline)
      case 0x5 -> (inline)
      case 0x7 -> (inline)
      case 0xB -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> FUN_0050ec70 <Usuarios y personajes (CUser):>
      case 0x1E -> (inline)
      case 0x1F -> (inline)
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> FUN_0050ec70 <Usuarios y personajes (CUser):>

[ps_game] 0051a520  tabla_salto=15  tamano=515B  casos=15  rango=0x0..0xe  
      case 0x0 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x1 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x2 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x3 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x4 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x5 -> FUN_0051a250 <Usuarios y personajes (CUser):>
      case 0x6 -> FUN_00519cf0 <Usuarios y personajes (CUser):>
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> FUN_00519860 <Usuarios y personajes (CUser):>
      case 0xE -> FUN_00519860 <Usuarios y personajes (CUser):>

[ps_game] 0047be40  tabla_salto=13  tamano=4404B  casos=14  rango=0x501..0x510  
      case 0x501 -> (inline)
      case 0x502 -> FUN_004059b0 <Sincronizacion, hilos, memoria>
      case 0x503 -> FUN_004059b0 <Sincronizacion, hilos, memoria>
      case 0x504 -> FUN_0041bb30 <Sincronizacion, hilos, memoria>
      case 0x505 -> FUN_0041bb30 <Sincronizacion, hilos, memoria>
      case 0x506 -> (inline)
      case 0x507 -> FUN_004119b0 <Sincronizacion, hilos, memoria>
      case 0x508 -> (inline)
      case 0x509 -> (inline)
      case 0x50B -> (inline)
      case 0x50A -> (inline)
      case 0x50C -> (inline)
      case 0x50D -> (inline)
      case 0x510 -> FUN_0044cc40 <Sincronizacion, hilos, memoria>

[ps_game] 00538f46  tabla_salto=13  tamano=636B  casos=13  rango=0x3e8..0x3f4  ___libm_error_support
      case 0x3E8 -> (inline)
      case 0x3E9 -> (inline)
      case 0x3EA -> (inline)
      case 0x3EB -> (inline)
      case 0x3EC -> (inline)
      case 0x3ED -> (inline)
      case 0x3EE -> (inline)
      case 0x3EF -> (inline)
      case 0x3F0 -> (inline)
      case 0x3F1 -> (inline)
      case 0x3F2 -> (inline)
      case 0x3F3 -> (inline)
      case 0x3F4 -> (inline)

[ps_game] 00494eb0  tabla_salto=13  tamano=1644B  casos=15  rango=0x3d..0x5a  
      case 0x3D -> FUN_00495b60 <Sincronizacion, hilos, memoria>
      case 0x3E -> (inline)
      case 0x43 -> FUN_00495570 <Sincronizacion, hilos, memoria>
      case 0x3F -> FUN_0045a150 <Sincronizacion, hilos, memoria>
      case 0x40 -> FUN_00491600 <Sincronizacion, hilos, memoria>
      case 0x41 -> FUN_00491600 <Sincronizacion, hilos, memoria>
      case 0x42 -> FUN_00491600 <Sincronizacion, hilos, memoria>
      case 0x44 -> FUN_004629d0 <Sincronizacion, hilos, memoria>
      case 0x46 -> (inline)
      case 0x4A -> (inline)
      case 0x4B -> (inline)
      case 0x4C -> (inline)
      case 0x4E -> FUN_00496a60 <Sincronizacion, hilos, memoria>
      case 0x4F -> FUN_00496d90 <Sincronizacion, hilos, memoria>
      case 0x5A -> FUN_00491600 <Sincronizacion, hilos, memoria>

[ps_game] 0052e053  tabla_salto=12  tamano=1735B  casos=11  rango=0x0..0xb  ___strgtold12_l
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xB -> (inline)

[ps_game] 00463dc0  tabla_salto=12  tamano=2632B  casos=11  rango=0x0..0xb  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x5 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)

[ps_game] 00459490  tabla_salto=12  tamano=3163B  casos=11  rango=0x0..0xb  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x5 -> FUN_005250c0 <Sincronizacion, hilos, memoria>
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)

[ps_game] 0047b3a0  tabla_salto=12  tamano=2292B  casos=16  rango=0x0..0x40c  
      case 0x401 -> (inline)
      case 0x402 -> (inline)
      case 0x403 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
            case 0x0 -> (inline)
            case 0x1 -> (inline)
            case 0x2 -> (inline)
            case 0x3 -> (inline)
      case 0x404 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x405 -> FUN_00438b00 <Sincronizacion, hilos, memoria>
      case 0x406 -> FUN_00438b00 <Sincronizacion, hilos, memoria>
      case 0x407 -> FUN_004ed2d0 <Sincronizacion, hilos, memoria>
      case 0x408 -> FUN_0047ad70 <Sincronizacion, hilos, memoria>
      case 0x409 -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x40A -> (inline)
      case 0x40B -> FUN_004ed0e0 <Red IOCP: aceptacion, workers,>
      case 0x40C -> (inline)

[ps_game] 00468370  tabla_salto=12  tamano=457B  casos=20  rango=0x0..0xd  
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> FUN_00468100 <Sincronizacion, hilos, memoria>
        case 0x6 -> FUN_00468120 <Sincronizacion, hilos, memoria>
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)

##### game.exe: 45 funciones con switch

[game] 006a7694  tabla_salto=293  tamano=3691B  casos=293  rango=0x1..0x125  
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> (inline)
        case 0x19 -> (inline)
        case 0x1A -> (inline)
        case 0x1B -> (inline)
        case 0x1C -> (inline)
        case 0x1D -> (inline)
        case 0x1E -> (inline)
        case 0x1F -> (inline)
        case 0x20 -> (inline)
        case 0x21 -> (inline)
        case 0x22 -> (inline)
        case 0x23 -> (inline)
        case 0x24 -> (inline)
        case 0x25 -> (inline)
        case 0x26 -> (inline)
        case 0x27 -> (inline)
        case 0x28 -> (inline)
        case 0x29 -> (inline)
        case 0x2A -> (inline)
        case 0x2B -> (inline)
        case 0x2C -> (inline)
        case 0x2D -> (inline)
        case 0x2E -> (inline)
        case 0x2F -> (inline)
        case 0x30 -> (inline)
        case 0x31 -> (inline)
        case 0x32 -> (inline)
        case 0x33 -> (inline)
        case 0x34 -> (inline)
        case 0x35 -> (inline)
        case 0x36 -> (inline)
        case 0x37 -> (inline)
        case 0x38 -> (inline)
        case 0x39 -> (inline)
        case 0x3A -> (inline)
        case 0x3B -> (inline)
        case 0x3C -> (inline)
        case 0x3D -> (inline)
        case 0x3E -> (inline)
        case 0x3F -> (inline)
        case 0x40 -> (inline)
        case 0x41 -> (inline)
        case 0x42 -> (inline)
        case 0x43 -> (inline)
        case 0x44 -> (inline)
        case 0x45 -> (inline)
        case 0x46 -> (inline)
        case 0x47 -> (inline)
        case 0x48 -> (inline)
        case 0x49 -> (inline)
        case 0x4A -> (inline)
        case 0x4B -> (inline)
        case 0x4C -> (inline)
        case 0x4D -> (inline)
        case 0x4E -> (inline)
        case 0x4F -> (inline)
        case 0x50 -> (inline)
        case 0x51 -> (inline)
        case 0x52 -> (inline)
        case 0x53 -> (inline)
        case 0x54 -> (inline)
        case 0x55 -> (inline)
        case 0x56 -> (inline)
        case 0x57 -> (inline)
        case 0x58 -> (inline)
        case 0x59 -> (inline)
        case 0x5A -> (inline)
        case 0x5B -> (inline)
        case 0x5C -> (inline)
        case 0x5D -> (inline)
        case 0x5E -> (inline)
        case 0x5F -> (inline)
        case 0x60 -> (inline)
        case 0x61 -> (inline)
        case 0x62 -> (inline)
        case 0x63 -> (inline)
        case 0x64 -> (inline)
        case 0x65 -> (inline)
        case 0x66 -> (inline)
        case 0x67 -> (inline)
        case 0x68 -> (inline)
        case 0x69 -> (inline)
        case 0x6A -> (inline)
        case 0x6B -> (inline)
        case 0x6C -> (inline)
        case 0x6D -> (inline)
        case 0x6E -> (inline)
        case 0x6F -> (inline)
        case 0x70 -> (inline)
        case 0x71 -> (inline)
        case 0x72 -> (inline)
        case 0x73 -> (inline)
        case 0x74 -> (inline)
        case 0x75 -> (inline)
        case 0x76 -> (inline)
        case 0x77 -> (inline)
        case 0x78 -> (inline)
        case 0x79 -> (inline)
        case 0x7A -> (inline)
        case 0x7B -> (inline)
        case 0x7C -> (inline)
        case 0x7D -> (inline)
        case 0x7E -> (inline)
        case 0x7F -> (inline)
        case 0x80 -> (inline)
        case 0x81 -> (inline)
        case 0x82 -> (inline)
        case 0x83 -> (inline)
        case 0x84 -> (inline)
        case 0x85 -> (inline)
        case 0x86 -> (inline)
        case 0x87 -> (inline)
        case 0x88 -> (inline)
        case 0x89 -> (inline)
        case 0x8A -> (inline)
        case 0x8B -> (inline)
        case 0x8C -> (inline)
        case 0x8D -> (inline)
        case 0x8E -> (inline)
        case 0x8F -> (inline)
        case 0x90 -> (inline)
        case 0x91 -> (inline)
        case 0x92 -> (inline)
        case 0x93 -> (inline)
        case 0x94 -> (inline)
        case 0x95 -> (inline)
        case 0x96 -> (inline)
        case 0x97 -> (inline)
        case 0x98 -> (inline)
        case 0x99 -> (inline)
        case 0x9A -> (inline)
        case 0x9B -> (inline)
        case 0x9C -> (inline)
        case 0x9D -> (inline)
        case 0x9E -> (inline)
        case 0x9F -> (inline)
        case 0xA0 -> (inline)
        case 0xA1 -> (inline)
        case 0xA2 -> (inline)
        case 0xA3 -> (inline)
        case 0xA4 -> (inline)
        case 0xA5 -> (inline)
        case 0xA6 -> (inline)
        case 0xA7 -> (inline)
        case 0xA8 -> (inline)
        case 0xA9 -> (inline)
        case 0xAA -> (inline)
        case 0xAB -> (inline)
        case 0xAC -> (inline)
        case 0xAD -> (inline)
        case 0xAE -> (inline)
        case 0xAF -> (inline)
        case 0xB0 -> (inline)
        case 0xB1 -> (inline)
        case 0xB2 -> (inline)
        case 0xB3 -> (inline)
        case 0xB4 -> (inline)
        case 0xB5 -> (inline)
        case 0xB6 -> (inline)
        case 0xB7 -> (inline)
        case 0xB8 -> (inline)
        case 0xB9 -> (inline)
        case 0xBA -> (inline)
        case 0xBB -> (inline)
        case 0xBC -> (inline)
        case 0xBD -> (inline)
        case 0xBE -> (inline)
        case 0xBF -> (inline)
        case 0xC0 -> (inline)
        case 0xC1 -> (inline)
        case 0xC2 -> (inline)
        case 0xC3 -> (inline)
        case 0xC4 -> (inline)
        case 0xC5 -> (inline)
        case 0xC6 -> (inline)
        case 0xC7 -> (inline)
        case 0xC8 -> (inline)
        case 0xC9 -> (inline)
        case 0xCA -> (inline)
        case 0xCB -> (inline)
        case 0xCC -> (inline)
        case 0xCD -> (inline)
        case 0xCE -> (inline)
        case 0xCF -> (inline)
        case 0xD0 -> (inline)
        case 0xD1 -> (inline)
        case 0xD2 -> (inline)
        case 0xD3 -> (inline)
        case 0xD4 -> (inline)
        case 0xD5 -> (inline)
        case 0xD6 -> (inline)
        case 0xD7 -> (inline)
        case 0xD8 -> (inline)
        case 0xD9 -> (inline)
        case 0xDA -> (inline)
        case 0xDB -> (inline)
        case 0xDC -> (inline)
        case 0xDD -> (inline)
        case 0xDE -> (inline)
        case 0xDF -> (inline)
        case 0xE0 -> (inline)
        case 0xE1 -> (inline)
        case 0xE2 -> (inline)
        case 0xE3 -> (inline)
        case 0xE4 -> (inline)
        case 0xE5 -> (inline)
        case 0xE6 -> (inline)
        case 0xE7 -> (inline)
        case 0xE8 -> (inline)
        case 0xE9 -> (inline)
        case 0xEA -> (inline)
        case 0xEB -> (inline)
        case 0xEC -> (inline)
        case 0xED -> (inline)
        case 0xEE -> (inline)
        case 0xEF -> (inline)
        case 0xF0 -> (inline)
        case 0xF1 -> (inline)
        case 0xF2 -> (inline)
        case 0xF3 -> (inline)
        case 0xF4 -> (inline)
        case 0xF5 -> (inline)
        case 0xF6 -> (inline)
        case 0xF7 -> (inline)
        case 0xF8 -> (inline)
        case 0xF9 -> (inline)
        case 0xFA -> (inline)
        case 0xFB -> (inline)
        case 0xFC -> (inline)
        case 0xFD -> (inline)
        case 0xFE -> (inline)
        case 0xFF -> (inline)
        case 0x100 -> (inline)
        case 0x101 -> (inline)
        case 0x102 -> (inline)
        case 0x103 -> (inline)
        case 0x104 -> (inline)
    ... 33 casos mas en el .c

[game] 006a633e  tabla_salto=159  tamano=3762B  casos=293  rango=0x0..0x128  
      case 0x0 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x1 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x2 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0x12 -> (inline)
      case 0x14 -> (inline)
      case 0x21 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> (inline)
      case 0x28 -> (inline)
      case 0x2A -> (inline)
      case 0x2D -> (inline)
      case 0x2E -> (inline)
      case 0x2F -> (inline)
      case 0x30 -> (inline)
      case 0x4E -> (inline)
      case 0x51 -> (inline)
      case 0x56 -> (inline)
      case 0x59 -> (inline)
      case 0x5F -> (inline)
      case 0x61 -> (inline)
      case 0x64 -> (inline)
      case 0x65 -> (inline)
      case 0x66 -> (inline)
      case 0x68 -> (inline)
      case 0x6B -> (inline)
      case 0x6E -> (inline)
      case 0x79 -> (inline)
      case 0x80 -> (inline)
      case 0x86 -> (inline)
      case 0x8C -> (inline)
      case 0x93 -> (inline)
      case 0x97 -> (inline)
      case 0x9E -> (inline)
      case 0xA7 -> (inline)
      case 0xA8 -> (inline)
      case 0xA9 -> (inline)
      case 0xAA -> (inline)
      case 0xAD -> (inline)
      case 0xB5 -> (inline)
      case 0xB7 -> (inline)
      case 0xB9 -> (inline)
      case 0xBC -> (inline)
      case 0xBD -> (inline)
      case 0xBE -> (inline)
      case 0xBF -> (inline)
      case 0xC0 -> (inline)
      case 0xC7 -> (inline)
      case 0xD4 -> (inline)
      case 0xD5 -> (inline)
      case 0xD6 -> (inline)
      case 0xDB -> (inline)
      case 0xE1 -> (inline)
      case 0xE3 -> (inline)
      case 0xE7 -> (inline)
      case 0xEA -> (inline)
      case 0xEF -> (inline)
      case 0xF2 -> (inline)
      case 0xF4 -> (inline)
      case 0xF6 -> (inline)
      case 0xFD -> (inline)
      case 0x102 -> (inline)
      case 0x104 -> (inline)
      case 0x105 -> (inline)
      case 0x106 -> (inline)
      case 0x108 -> (inline)
      case 0x109 -> (inline)
      case 0x10B -> (inline)
      case 0x10D -> (inline)
      case 0x10F -> (inline)
      case 0x111 -> (inline)
      case 0x118 -> (inline)
      case 0x119 -> (inline)
      case 0x121 -> (inline)
      case 0x3 -> (inline)
      case 0x52 -> (inline)
      case 0x62 -> (inline)
      case 0x6C -> (inline)
      case 0x7A -> (inline)
      case 0x8D -> (inline)
      case 0x94 -> (inline)
      case 0x9F -> (inline)
      case 0x107 -> (inline)
      case 0x4 -> (inline)
      case 0x2C -> (inline)
      case 0x4A -> (inline)
      case 0x58 -> (inline)
      case 0x5C -> (inline)
      case 0x5E -> (inline)
      case 0x67 -> (inline)
      case 0x74 -> (inline)
      case 0x75 -> (inline)
      case 0x78 -> (inline)
      case 0x88 -> (inline)
      case 0x8F -> (inline)
      case 0x96 -> (inline)
      case 0x9A -> (inline)
      case 0xA0 -> (inline)
      case 0xB3 -> (inline)
      case 0xB6 -> (inline)
      case 0xB8 -> (inline)
      case 0xCC -> (inline)
      case 0x101 -> (inline)
      case 0x117 -> (inline)
      case 0xB -> (inline)
      case 0x15 -> (inline)
      case 0x81 -> FUN_0069db45 <Sistema: ventana principal, re>
      case 0xC -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xD -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xE -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xF -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x10 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x11 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x13 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x16 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x17 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x18 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x19 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x1A -> (inline)
      case 0x1D -> FUN_006c6486 <Cifrado, CRC y proteccion (gsE>
      case 0x1E -> FUN_006a0df9 <Cifrado, CRC y proteccion (gsE>
      case 0x1F -> FUN_006a49a2 <Entrada: teclado, raton, IME>
      case 0x20 -> FUN_006a49a2 <Entrada: teclado, raton, IME>
      case 0x22 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x23 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x26 -> FUN_006a2261 <Render 3D: Direct3D, texturas,>
      case 0x27 -> FUN_006a2261 <Render 3D: Direct3D, texturas,>
      case 0x29 -> FUN_0069f719 <Cifrado, CRC y proteccion (gsE>
      case 0x2B -> FUN_006a4cc9 <Entrada: teclado, raton, IME>
      case 0x31 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x32 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x33 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x34 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x35 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x36 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x37 -> FUN_006a4b9a <Entrada: teclado, raton, IME>
      case 0x38 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x39 -> FUN_006a4c20 <Entrada: teclado, raton, IME>
      case 0x3A -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3B -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3C -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3D -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3E -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3F -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x40 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x41 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x42 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x43 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x44 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x45 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x46 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x47 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x48 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x49 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x4B -> (inline)
      case 0x5D -> (inline)
      case 0x76 -> (inline)
      case 0x89 -> (inline)
      case 0x90 -> (inline)
      case 0x9B -> (inline)
      case 0x4C -> (inline)
      case 0x4D -> FUN_006a4b52 <Entrada: teclado, raton, IME>
      case 0x4F -> FUN_0069f719 <Cifrado, CRC y proteccion (gsE>
      case 0x50 -> (inline)
      case 0x53 -> (inline)
      case 0x63 -> (inline)
      case 0x8B -> (inline)
      case 0x9D -> (inline)
      case 0x54 -> (inline)
      case 0x55 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x57 -> FUN_006c5f9d <Cifrado, CRC y proteccion (gsE>
      case 0x5A -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x5B -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x60 -> (inline)
      case 0x69 -> (inline)
      case 0x7B -> (inline)
      case 0x6A -> FUN_006c5f9d <Cifrado, CRC y proteccion (gsE>
      case 0x6D -> FUN_006a5439 <Entrada: teclado, raton, IME>
      case 0x6F -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x70 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x71 -> FUN_0069ec4e <Cifrado, CRC y proteccion (gsE>
      case 0x72 -> FUN_0069d973 <Cifrado, CRC y proteccion (gsE>
      case 0x73 -> FUN_006a449d <Cifrado, CRC y proteccion (gsE>
      case 0x77 -> (inline)
      case 0x7C -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x7D -> FUN_006a0df9 <Cifrado, CRC y proteccion (gsE>
      case 0x82 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x83 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x84 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x85 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x87 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x8A -> FUN_0069d7dc <Cifrado, CRC y proteccion (gsE>
      case 0x8E -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x91 -> FUN_0069d7dc <Cifrado, CRC y proteccion (gsE>
      case 0x92 -> FUN_0069ec4e <Cifrado, CRC y proteccion (gsE>
      case 0x95 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x98 -> (inline)
      case 0x99 -> (inline)
      case 0x9C -> (inline)
      case 0xA1 -> (inline)
      case 0xB4 -> FUN_0069e73b <Cifrado, CRC y proteccion (gsE>
      case 0xA2 -> (inline)
      case 0xA3 -> FUN_006a5385 <Cifrado, CRC y proteccion (gsE>
      case 0xA4 -> (inline)
      case 0xA5 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xA6 -> FUN_0069e79d <Cifrado, CRC y proteccion (gsE>
      case 0xAB -> (inline)
      case 0xAE -> FUN_0069e820 <Cifrado, CRC y proteccion (gsE>
      case 0xAC -> (inline)
      case 0xAF -> FUN_0069e820 <Cifrado, CRC y proteccion (gsE>
      case 0xB0 -> (inline)
      case 0xB1 -> FUN_006a381b <Cifrado, CRC y proteccion (gsE>
      case 0xB2 -> FUN_0069d7dc <Cifrado, CRC y proteccion (gsE>
      case 0xBA -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xBB -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0xC1 -> (inline)
      case 0xC2 -> FUN_0069ff33 <Cifrado, CRC y proteccion (gsE>
      case 0xC3 -> (inline)
      case 0xC4 -> FUN_006a004b <Cifrado, CRC y proteccion (gsE>
      case 0xC5 -> FUN_006a00cf <Cifrado, CRC y proteccion (gsE>
      case 0xC6 -> FUN_006a291e <Cifrado, CRC y proteccion (gsE>
      case 0xC8 -> (inline)
      case 0xC9 -> (inline)
      case 0xCA -> FUN_006a5d5e <Render 3D: Direct3D, texturas,>
      case 0xCB -> FUN_0069e371 <Cifrado, CRC y proteccion (gsE>
      case 0xCD -> (inline)
      case 0xCE -> (inline)
      case 0xCF -> FUN_006a072e <Cifrado, CRC y proteccion (gsE>
      case 0xD0 -> (inline)
      case 0xD1 -> FUN_006a0868 <Cifrado, CRC y proteccion (gsE>
      case 0xD2 -> FUN_006a6176 <Cifrado, CRC y proteccion (gsE>
      case 0xD3 -> FUN_006a0942 <Cifrado, CRC y proteccion (gsE>
      case 0xD7 -> FUN_006a4d42 <Cifrado, CRC y proteccion (gsE>
      case 0xD8 -> FUN_006a029d <Cifrado, CRC y proteccion (gsE>
      case 0xD9 -> (inline)
      case 0xDA -> (inline)
      case 0xDC -> (inline)
      case 0xDD -> (inline)
      case 0xDE -> (inline)
      case 0xDF -> (inline)
      case 0xE0 -> (inline)
      case 0xE2 -> FUN_006a2a25 <Entrada: teclado, raton, IME>
      case 0xE4 -> (inline)
      case 0xE5 -> (inline)
      case 0xE6 -> (inline)
      case 0xE8 -> (inline)
      case 0xE9 -> (inline)
      case 0xEB -> (inline)
      case 0xEC -> (inline)
      case 0xED -> (inline)
      case 0xEE -> (inline)
      case 0xF0 -> (inline)
      case 0xF1 -> (inline)
      case 0xF3 -> (inline)
      case 0xF5 -> (inline)
    ... 33 casos mas en el .c

[game] 005ab4e0  tabla_salto=127  tamano=1406B  casos=372  rango=0x1d..0x19f  
      case 0x1D -> (inline)
      case 0x22 -> (inline)
      case 0x25 -> (inline)
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x29 -> (inline)
      case 0x2D -> (inline)
      case 0x37 -> (inline)
      case 0x39 -> (inline)
      case 0x40 -> (inline)
      case 0x43 -> (inline)
      case 0x50 -> (inline)
      case 0x5D -> (inline)
      case 0x89 -> (inline)
      case 0x96 -> (inline)
      case 0x98 -> (inline)
      case 0x9A -> (inline)
      case 0xA4 -> (inline)
      case 0xA5 -> (inline)
      case 0xA6 -> (inline)
      case 0xA7 -> (inline)
      case 0x119 -> (inline)
      case 0x1E -> (inline)
      case 0x1F -> (inline)
      case 0x5B -> (inline)
      case 0x85 -> (inline)
      case 0x189 -> (inline)
      case 0x18B -> (inline)
      case 0x19C -> (inline)
      case 0x21 -> (inline)
      case 0x9F -> (inline)
      case 0xA9 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x2A -> (inline)
      case 0x2C -> (inline)
      case 0x2E -> (inline)
      case 0x19D -> (inline)
      case 0x2F -> (inline)
      case 0x30 -> (inline)
      case 0x31 -> (inline)
      case 0x3C -> (inline)
      case 0x32 -> (inline)
      case 0x33 -> (inline)
      case 0x136 -> (inline)
      case 0x13A -> (inline)
      case 0x13B -> (inline)
      case 0x34 -> (inline)
      case 0x35 -> (inline)
      case 0x36 -> (inline)
      case 0x3A -> (inline)
      case 0x3B -> (inline)
      case 0x3D -> (inline)
      case 0x3E -> (inline)
      case 0x3F -> (inline)
      case 0x61 -> (inline)
      case 0x6B -> (inline)
      case 0xAC -> (inline)
      case 0x41 -> (inline)
      case 0x9B -> (inline)
      case 0x42 -> (inline)
      case 0x44 -> (inline)
      case 0x45 -> FUN_00581760 <Audio: musica, efectos de soni>
      case 0x46 -> (inline)
      case 0x47 -> (inline)
      case 0x48 -> (inline)
      case 0x49 -> (inline)
      case 0x4A -> (inline)
      case 0x4B -> (inline)
      case 0x4C -> (inline)
      case 0x4D -> (inline)
      case 0x7F -> (inline)
      case 0x112 -> (inline)
      case 0x113 -> (inline)
      case 0x4E -> (inline)
      case 0x4F -> (inline)
      case 0x52 -> (inline)
      case 0x141 -> (inline)
      case 0x53 -> FUN_00581760 <Audio: musica, efectos de soni>
      case 0x54 -> (inline)
      case 0x133 -> (inline)
      case 0x142 -> (inline)
      case 0x55 -> (inline)
      case 0x56 -> (inline)
      case 0x57 -> (inline)
      case 0x5F -> (inline)
      case 0x58 -> (inline)
      case 0x59 -> (inline)
      case 0x5A -> (inline)
      case 0x5C -> (inline)
      case 0x5E -> (inline)
      case 0x60 -> (inline)
      case 0x62 -> (inline)
      case 0x63 -> (inline)
      case 0x65 -> (inline)
      case 0x66 -> (inline)
      case 0x83 -> (inline)
      case 0x90 -> (inline)
      case 0x94 -> (inline)
      case 0x67 -> (inline)
      case 0x82 -> (inline)
      case 0xAD -> (inline)
      case 0x146 -> (inline)
      case 0x6A -> (inline)
      case 0x6C -> (inline)
      case 0x6D -> (inline)
      case 0x6E -> (inline)
      case 0x6F -> (inline)
      case 0x70 -> (inline)
      case 0x80 -> (inline)
      case 0x71 -> (inline)
      case 0x73 -> (inline)
      case 0x74 -> (inline)
      case 0x75 -> (inline)
      case 0x76 -> (inline)
      case 0x144 -> (inline)
      case 0x77 -> (inline)
      case 0x78 -> (inline)
      case 0x79 -> (inline)
      case 0x7A -> (inline)
      case 0x8A -> (inline)
      case 0x7B -> (inline)
      case 0x7C -> (inline)
      case 0xBB -> (inline)
      case 0x7D -> (inline)
      case 0x7E -> (inline)
      case 0x81 -> (inline)
      case 0x8E -> (inline)
      case 0x84 -> (inline)
      case 0x86 -> (inline)
      case 0x91 -> (inline)
      case 0x97 -> (inline)
      case 0x12E -> (inline)
      case 0x87 -> (inline)
      case 0x88 -> (inline)
      case 0x8B -> (inline)
      case 0x8C -> (inline)
      case 0x8D -> (inline)
      case 0x8F -> (inline)
      case 0x92 -> (inline)
      case 0x93 -> (inline)
      case 0x131 -> (inline)
      case 0x134 -> (inline)
      case 0x95 -> (inline)
      case 0x99 -> (inline)
      case 0x9D -> (inline)
      case 0xB1 -> (inline)
      case 0x9C -> (inline)
      case 0x9E -> (inline)
      case 0xA0 -> (inline)
      case 0xA2 -> (inline)
      case 0xA3 -> (inline)
      case 0xA8 -> (inline)
      case 0xAA -> (inline)
      case 0xAB -> (inline)
      case 0xAE -> (inline)
      case 0xB4 -> (inline)
      case 0x11A -> (inline)
      case 0x12D -> (inline)
      case 0x135 -> (inline)
      case 0x138 -> (inline)
      case 0xAF -> (inline)
      case 0xB0 -> (inline)
      case 0x132 -> (inline)
      case 0x137 -> (inline)
      case 0x139 -> (inline)
      case 0xB2 -> (inline)
      case 0xB5 -> (inline)
      case 0xB6 -> (inline)
      case 0xB7 -> (inline)
      case 0xB8 -> (inline)
      case 0xB9 -> (inline)
      case 0xBA -> (inline)
      case 0x145 -> (inline)
      case 0xC7 -> (inline)
      case 0xCC -> (inline)
      case 0xCD -> (inline)
      case 0xCE -> (inline)
      case 0xD2 -> (inline)
      case 0xD3 -> (inline)
      case 0xD4 -> (inline)
      case 0xD5 -> (inline)
      case 0xD6 -> (inline)
      case 0xD7 -> (inline)
      case 0xF2 -> (inline)
      case 0xF3 -> (inline)
      case 0xF4 -> (inline)
      case 0x103 -> (inline)
      case 0x104 -> (inline)
      case 0x10A -> (inline)
      case 0x10B -> (inline)
      case 0x114 -> (inline)
      case 0xC9 -> (inline)
      case 0xD0 -> (inline)
      case 0x108 -> (inline)
      case 0xCA -> (inline)
      case 0xCF -> (inline)
      case 0x100 -> (inline)
      case 0x101 -> (inline)
      case 0x102 -> (inline)
      case 0x107 -> (inline)
      case 0xCB -> (inline)
      case 0xD1 -> (inline)
      case 0x109 -> (inline)
      case 0xD8 -> (inline)
      case 0xD9 -> (inline)
      case 0xDA -> (inline)
      case 0xDB -> (inline)
      case 0xDC -> (inline)
      case 0xDD -> (inline)
      case 0x115 -> (inline)
      case 0x116 -> (inline)
      case 0x117 -> (inline)
      case 0x118 -> (inline)
      case 0xDE -> (inline)
      case 0xE0 -> (inline)
      case 0xE2 -> (inline)
      case 0xE4 -> (inline)
      case 0xE5 -> (inline)
      case 0xEA -> (inline)
      case 0xF0 -> (inline)
      case 0xF5 -> (inline)
      case 0xF9 -> (inline)
      case 0xFA -> (inline)
      case 0xFB -> (inline)
      case 0xFC -> (inline)
      case 0xFF -> (inline)
      case 0x105 -> (inline)
      case 0x106 -> (inline)
      case 0x10C -> (inline)
      case 0x10D -> (inline)
      case 0x10E -> (inline)
      case 0xDF -> (inline)
      case 0xE1 -> (inline)
      case 0xE3 -> (inline)
      case 0xE6 -> (inline)
      case 0xEB -> (inline)
      case 0xEC -> (inline)
      case 0x143 -> (inline)
      case 0x157 -> (inline)
      case 0x159 -> (inline)
      case 0x15A -> (inline)
      case 0x15C -> (inline)
      case 0x15D -> (inline)
      case 0x15E -> (inline)
      case 0x160 -> (inline)
      case 0x161 -> (inline)
      case 0x163 -> (inline)
      case 0x19F -> (inline)
      case 0x162 -> (inline)
      case 0x164 -> (inline)
      case 0x16B -> (inline)
      case 0x18A -> (inline)
      case 0x18C -> (inline)
      case 0x18D -> (inline)
      case 0x18E -> (inline)
      case 0x18F -> (inline)
      case 0x190 -> (inline)
      case 0x191 -> (inline)
    ... 112 casos mas en el .c

[game] 006869f3  tabla_salto=84  tamano=23580B  casos=90  rango=0x0..0x59  
      case 0x0 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x1 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x2 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x3 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x5 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x6 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x7 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x8 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_00683e90 <Render 3D: Direct3D, texturas,>
      case 0xA -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xB -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0xC -> (inline)
      case 0xD -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xE -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xF -> (inline)
      case 0x10 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x11 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x13 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x14 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x15 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x16 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x17 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x18 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x19 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x1A -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x1B -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x1C -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x1D -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x1E -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x1F -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x20 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x21 -> FUN_006836bb <Render 3D: Direct3D, texturas,>
      case 0x22 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x23 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x24 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x25 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x26 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x27 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x28 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x29 -> (inline)
      case 0x2A -> (inline)
      case 0x2B -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x2C -> (inline)
      case 0x2F -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x2D -> (inline)
      case 0x2E -> (inline)
      case 0x30 -> (inline)
      case 0x31 -> FUN_006c6595 <Entrada: teclado, raton, IME>
      case 0x32 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x33 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x34 -> FUN_00683a64 <Render 3D: Direct3D, texturas,>
      case 0x35 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x36 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x37 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x38 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x39 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x3A -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x3B -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x3C -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x3D -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x3E -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x3F -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x40 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x41 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x42 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x43 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>
      case 0x44 -> FUN_0068431b <Entrada: teclado, raton, IME>
      case 0x45 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x46 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x47 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x48 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x49 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4A -> (inline)
      case 0x4B -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4C -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4D -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4E -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x4F -> (inline)
      case 0x50 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x51 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x52 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x53 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x54 -> (inline)
      case 0x55 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x56 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x57 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x58 -> (inline)
      case 0x59 -> FUN_006c8d69 <Render 3D: Direct3D, texturas,>

[game] 004edc10  tabla_salto=74  tamano=2486B  casos=85  rango=0x0..0x55  CPlayerData::GetMapName
      case 0x0 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x52 -> (inline)
      case 0x53 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x54 -> (inline)
      case 0x55 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xA -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xB -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xC -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xD -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xE -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xF -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x10 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x11 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x13 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x14 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x15 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x16 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x17 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x18 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x19 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1A -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1B -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1C -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1D -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1E -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x1F -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x20 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x21 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x22 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x23 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x24 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x25 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x26 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x27 -> (inline)
      case 0x28 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x29 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2A -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2B -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2C -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2D -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2E -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2F -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x30 -> (inline)
      case 0x31 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x32 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x33 -> (inline)
      case 0x34 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x35 -> (inline)
      case 0x36 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x37 -> (inline)
      case 0x38 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x39 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3A -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3B -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3C -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3D -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3E -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3F -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x40 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x41 -> (inline)
      case 0x42 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x43 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x44 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x45 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x46 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x47 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x48 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x49 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4A -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4B -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4C -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4D -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4E -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4F -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x51 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>

[game] 005aa990  tabla_salto=65  tamano=427B  casos=207  rango=0x1d..0x19f  
        case 0x1D -> (inline)
        case 0x3C -> (inline)
        case 0x58 -> (inline)
        case 0x66 -> (inline)
        case 0x67 -> (inline)
        case 0x89 -> (inline)
        case 0x8F -> (inline)
        case 0xB2 -> (inline)
        case 0x21 -> (inline)
        case 0x61 -> (inline)
        case 0xAD -> (inline)
        case 0x22 -> (inline)
        case 0x2F -> (inline)
        case 0x30 -> (inline)
        case 0xA4 -> (inline)
        case 0x141 -> (inline)
        case 0x23 -> (inline)
        case 0x32 -> (inline)
        case 0xA5 -> (inline)
        case 0x143 -> (inline)
        case 0x24 -> (inline)
        case 0x34 -> (inline)
        case 0xA6 -> (inline)
        case 0x13A -> (inline)
        case 0x142 -> (inline)
        case 0x145 -> (inline)
        case 0x25 -> (inline)
        case 0x35 -> (inline)
        case 0xA7 -> (inline)
        case 0x144 -> (inline)
        case 0x26 -> (inline)
        case 0x27 -> (inline)
        case 0x12E -> (inline)
        case 0x135 -> (inline)
        case 0x28 -> (inline)
        case 0x12D -> (inline)
        case 0x138 -> (inline)
        case 0x29 -> (inline)
        case 0x2A -> (inline)
        case 0x41 -> (inline)
        case 0x42 -> (inline)
        case 0x62 -> (inline)
        case 0x63 -> (inline)
        case 0x64 -> (inline)
        case 0x65 -> (inline)
        case 0x6C -> (inline)
        case 0x6D -> (inline)
        case 0x6E -> (inline)
        case 0x7D -> (inline)
        case 0x92 -> (inline)
        case 0x9B -> (inline)
        case 0x2B -> (inline)
        case 0x2D -> (inline)
        case 0x50 -> (inline)
        case 0x7A -> (inline)
        case 0x31 -> (inline)
        case 0x33 -> (inline)
        case 0x37 -> (inline)
        case 0x133 -> (inline)
        case 0x136 -> (inline)
        case 0x137 -> (inline)
        case 0x39 -> (inline)
        case 0x4E -> (inline)
        case 0x93 -> (inline)
        case 0x3D -> (inline)
        case 0x87 -> (inline)
        case 0x91 -> (inline)
        case 0x3E -> (inline)
        case 0x4C -> (inline)
        case 0x40 -> (inline)
        case 0x44 -> (inline)
        case 0x52 -> (inline)
        case 0x45 -> (inline)
        case 0x53 -> (inline)
        case 0x46 -> (inline)
        case 0x47 -> (inline)
        case 0x48 -> (inline)
        case 0x7E -> (inline)
        case 0x13E -> (inline)
        case 0x4F -> (inline)
        case 0x96 -> (inline)
        case 0xA1 -> (inline)
        case 0x51 -> (inline)
        case 0x5C -> (inline)
        case 0x5D -> (inline)
        case 0x9A -> (inline)
        case 0xB1 -> (inline)
        case 0xB7 -> (inline)
        case 0x54 -> (inline)
        case 0x55 -> (inline)
        case 0x57 -> (inline)
        case 0x5E -> (inline)
        case 0xB0 -> (inline)
        case 0xB6 -> (inline)
        case 0x5F -> (inline)
        case 0x60 -> (inline)
        case 0x68 -> (inline)
        case 0x69 -> (inline)
        case 0x71 -> (inline)
        case 0xA9 -> (inline)
        case 0x73 -> (inline)
        case 0x95 -> (inline)
        case 0x13B -> (inline)
        case 0x162 -> (inline)
        case 0x76 -> (inline)
        case 0x77 -> (inline)
        case 0x7B -> (inline)
        case 0xB3 -> (inline)
        case 0xB9 -> (inline)
        case 0x130 -> (inline)
        case 0x13D -> (inline)
        case 0x146 -> (inline)
        case 0x86 -> (inline)
        case 0xAA -> (inline)
        case 0x97 -> (inline)
        case 0x9F -> (inline)
        case 0x98 -> (inline)
        case 0xAB -> (inline)
        case 0xAE -> (inline)
        case 0xB4 -> (inline)
        case 0x132 -> (inline)
        case 0x139 -> (inline)
        case 0x99 -> (inline)
        case 0x9D -> (inline)
        case 0x9C -> (inline)
        case 0x9E -> (inline)
        case 0xA0 -> (inline)
        case 0xA2 -> (inline)
        case 0xA3 -> (inline)
        case 0x161 -> (inline)
        case 0x163 -> (inline)
        case 0x164 -> (inline)
        case 0xA8 -> (inline)
        case 0xBA -> (inline)
        case 0xB8 -> (inline)
        case 0xBC -> (inline)
        case 0xBD -> (inline)
        case 0xBE -> (inline)
        case 0xBF -> (inline)
        case 0xC9 -> (inline)
        case 0xCA -> (inline)
        case 0xCB -> (inline)
        case 0xCF -> (inline)
        case 0xD0 -> (inline)
        case 0xD1 -> (inline)
        case 0xD8 -> (inline)
        case 0xD9 -> (inline)
        case 0xDA -> (inline)
        case 0xDB -> (inline)
        case 0xDC -> (inline)
        case 0xDD -> (inline)
        case 0x100 -> (inline)
        case 0x101 -> (inline)
        case 0x102 -> (inline)
        case 0x107 -> (inline)
        case 0x108 -> (inline)
        case 0x109 -> (inline)
        case 0x111 -> (inline)
        case 0xCC -> (inline)
        case 0xCD -> (inline)
        case 0xCE -> (inline)
        case 0xD2 -> (inline)
        case 0xD3 -> (inline)
        case 0xD4 -> (inline)
        case 0xD5 -> (inline)
        case 0xD6 -> (inline)
        case 0xD7 -> (inline)
        case 0xF2 -> (inline)
        case 0xF3 -> (inline)
        case 0xF4 -> (inline)
        case 0x103 -> (inline)
        case 0x104 -> (inline)
        case 0x13F -> (inline)
        case 0xDE -> (inline)
        case 0xE0 -> (inline)
        case 0xE2 -> (inline)
        case 0xE5 -> (inline)
        case 0xF0 -> (inline)
        case 0xF5 -> (inline)
        case 0xF9 -> (inline)
        case 0xFA -> (inline)
        case 0xFB -> (inline)
        case 0xFC -> (inline)
        case 0xFF -> (inline)
        case 0x106 -> (inline)
        case 0x11E -> (inline)
        case 0xDF -> (inline)
        case 0xE1 -> (inline)
        case 0xE3 -> (inline)
        case 0xE4 -> (inline)
        case 0xE6 -> (inline)
        case 0xEA -> (inline)
        case 0xEB -> (inline)
        case 0xEC -> (inline)
        case 0x105 -> (inline)
        case 0x154 -> (inline)
        case 0x155 -> (inline)
        case 0x158 -> (inline)
        case 0x159 -> (inline)
        case 0x15B -> (inline)
        case 0x15F -> (inline)
        case 0x16C -> (inline)
        case 0x18A -> (inline)
        case 0x18C -> (inline)
        case 0x18D -> (inline)
        case 0x19B -> (inline)
        case 0x19F -> (inline)

[game] 0067ebb0  tabla_salto=62  tamano=1263B  casos=62  rango=0x1..0x3e  
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> (inline)
        case 0x19 -> (inline)
        case 0x1A -> (inline)
        case 0x1B -> (inline)
        case 0x1C -> (inline)
        case 0x1D -> (inline)
        case 0x1E -> (inline)
        case 0x1F -> (inline)
        case 0x20 -> (inline)
        case 0x21 -> (inline)
        case 0x22 -> (inline)
        case 0x23 -> (inline)
        case 0x24 -> (inline)
        case 0x25 -> (inline)
        case 0x26 -> (inline)
        case 0x27 -> (inline)
        case 0x28 -> (inline)
        case 0x29 -> (inline)
        case 0x2A -> (inline)
        case 0x2B -> (inline)
        case 0x2C -> (inline)
        case 0x2D -> (inline)
        case 0x2E -> (inline)
        case 0x2F -> (inline)
        case 0x30 -> (inline)
        case 0x31 -> (inline)
        case 0x32 -> (inline)
        case 0x33 -> (inline)
        case 0x34 -> (inline)
        case 0x35 -> (inline)
        case 0x36 -> (inline)
        case 0x37 -> (inline)
        case 0x38 -> (inline)
        case 0x39 -> (inline)
        case 0x3A -> (inline)
        case 0x3B -> (inline)
        case 0x3C -> (inline)
        case 0x3D -> (inline)
        case 0x3E -> (inline)

[game] 006a0e71  tabla_salto=60  tamano=4774B  casos=65  rango=0x0..0x59  
      case 0x0 -> (inline)
      case 0x1 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> FUN_00634e60 <Infra comun: memoria, hilos, t>
      case 0x8 -> (inline)
      case 0xA -> (inline)
      case 0xB -> FUN_0072b002 <Render 3D: Direct3D, texturas,>
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> FUN_00637a4c <Render 3D: Direct3D, texturas,>
      case 0x15 -> FUN_00636a30 <Interfaz de usuario: ventanas,>
      case 0x16 -> (inline)
      case 0x17 -> FUN_0072abf0 <Infra comun: memoria, hilos, t>
      case 0x18 -> FUN_0072b01a <Entrada: teclado, raton, IME>
      case 0x19 -> FUN_006353dc <Red: conexion, paquetes y mane>
      case 0x1B -> (inline)
      case 0x1C -> FUN_006353dc <Red: conexion, paquetes y mane>
      case 0x1D -> FUN_006353dc <Red: conexion, paquetes y mane>
      case 0x1E -> (inline)
      case 0x1F -> FUN_00636a30 <Interfaz de usuario: ventanas,>
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> FUN_00636a30 <Interfaz de usuario: ventanas,>
      case 0x23 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x24 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x25 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x29 -> (inline)
      case 0x2A -> (inline)
      case 0x2B -> (inline)
      case 0x2C -> (inline)
      case 0x2F -> (inline)
      case 0x2D -> (inline)
      case 0x2E -> (inline)
      case 0x30 -> (inline)
      case 0x31 -> (inline)
      case 0x33 -> (inline)
      case 0x34 -> FUN_00636a30 <Interfaz de usuario: ventanas,>
      case 0x35 -> (inline)
      case 0x36 -> (inline)
      case 0x37 -> (inline)
      case 0x38 -> FUN_0072abf0 <Infra comun: memoria, hilos, t>
      case 0x39 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x3A -> (inline)
      case 0x3B -> (inline)
      case 0x3C -> (inline)
      case 0x3E -> FUN_0072aff8 <Render 3D: Direct3D, texturas,>
      case 0x3F -> (inline)
      case 0x40 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
      case 0x41 -> (inline)
      case 0x42 -> (inline)
      case 0x43 -> FUN_0072b009 <Render 3D: Direct3D, texturas,>
      case 0x58 -> (inline)
      case 0x59 -> (inline)

[game] 0049f2f0  tabla_salto=54  tamano=25168B  casos=125  rango=0x0..0x1971  
        case 0x1 -> FUN_004dd380 <Sistema: ventana principal, re>
        case 0x2 -> FUN_004dd380 <Sistema: ventana principal, re>
        case 0x3 -> FUN_004dd380 <Sistema: ventana principal, re>
        case 0x4 -> FUN_004dd380 <Sistema: ventana principal, re>
          case 0x1B -> FUN_004c65a0 <Audio: musica, efectos de soni>
          case 0x65 -> FUN_0052f0f0 <Audio: musica, efectos de soni>
          case 0x66 -> FUN_0049cff0 <Audio: musica, efectos de soni>
          case 0x67 -> FUN_0049d020 <Audio: musica, efectos de soni>
          case 0x69 -> FUN_0049d050 <Audio: musica, efectos de soni>
          case 0x6A -> FUN_0049d080 <Audio: musica, efectos de soni>
          case 0x72 -> FUN_0049d020 <Audio: musica, efectos de soni>
      case 0x1 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x2 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x3 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x4 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x5 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x6 -> (inline)
      case 0x8 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7 -> (inline)
      case 0x9 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0xA -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0xB -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0xC -> (inline)
      case 0xF -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0xD -> FUN_0050e190 <Entrada: teclado, raton, IME>
      case 0xE -> FUN_0050eb30 <Render 3D: Direct3D, texturas,>
      case 0x10 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x11 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x13 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x14 -> (inline)
      case 0x15 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x16 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x17 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x18 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x19 -> FUN_00551e70 <Sistema: ventana principal, re>
      case 0x1A -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x1B -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
          case 0x2 -> (inline)
          case 0x3 -> (inline)
          case 0xB -> FUN_004c6550 <Audio: musica, efectos de soni>
          case 0x4 -> FUN_004c65a0 <Audio: musica, efectos de soni>
          case 0x5 -> (inline)
          case 0x6 -> FUN_00517250 <Render 3D: Direct3D, texturas,>
          case 0xC -> FUN_004c9340 <Audio: musica, efectos de soni>
      case 0x1C -> FUN_005f15e0 <Red: conexion, paquetes y mane>
      case 0x1D -> FUN_004dd380 <Sistema: ventana principal, re>
      case 0x20 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x24 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x64 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
        case 0x1 -> FUN_00489e90 <Datos de juego: items, skills,>
        case 0x2 -> FUN_00489eb0 <Datos de juego: items, skills,>
        case 0x3 -> FUN_005ec7f0 <Red: conexion, paquetes y mane>
        case 0x4 -> FUN_005ecf20 <Red: conexion, paquetes y mane>
        case 0x5 -> (inline)
        case 0x6 -> FUN_004e7130 <Audio: musica, efectos de soni>
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xC -> (inline)
        case 0xB -> FUN_004e7130 <Audio: musica, efectos de soni>
        case 0xD -> FUN_004dd380 <Sistema: ventana principal, re>
        case 0xE -> FUN_005ece80 <Red: conexion, paquetes y mane>
      case 0x65 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x66 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x67 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x68 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x69 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x6A -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x6B -> FUN_00489eb0 <Datos de juego: items, skills,>
      case 0x6C -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x6D -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x6E -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x6F -> FUN_004adc30 <Entrada: teclado, raton, IME>
      case 0x70 -> FUN_00429ad0 <Audio: musica, efectos de soni>
      case 0x71 -> (inline)
      case 0x72 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x73 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x75 -> FUN_0049dfb0 <Render 3D: Direct3D, texturas,>
      case 0x77 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x78 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
          case 0x0 -> (inline)
          case 0x79 -> (inline)
          case 0x7A -> (inline)
          case 0x7B -> (inline)
          case 0x7C -> (inline)
          case 0x7D -> (inline)
          case 0x7E -> (inline)
          case 0x80 -> (inline)
          case 0x1 -> (inline)
      case 0x79 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7A -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7B -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7C -> (inline)
      case 0x7D -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7E -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x7F -> FUN_004e2ff0 <Audio: musica, efectos de soni>
                case 0x2 -> (inline)
                case 0x3 -> FUN_005eb4b0 <Red: conexion, paquetes y mane>
                case 0x4 -> (inline)
                case 0x5 -> FUN_0049f1c0 <Sistema: ventana principal, re>
                case 0x6 -> FUN_0053cfd0 <Audio: musica, efectos de soni>
          case 0x1965 -> FUN_005eb3f0 <Red: conexion, paquetes y mane>
          case 0x1966 -> FUN_005eb450 <Red: conexion, paquetes y mane>
          case 0x1967 -> (inline)
          case 0x1968 -> (inline)
          case 0x1969 -> (inline)
          case 0x196A -> (inline)
          case 0x196B -> FUN_004446e0 <Render 3D: Direct3D, texturas,>
          case 0x196C -> FUN_004446e0 <Render 3D: Direct3D, texturas,>
          case 0x196D -> FUN_004446e0 <Render 3D: Direct3D, texturas,>
          case 0x196E -> FUN_004446e0 <Render 3D: Direct3D, texturas,>
          case 0x1971 -> FUN_005eb670 <Datos de juego: items, skills,>
      case 0x0 -> FUN_005ec840 <Red: conexion, paquetes y mane>
      case 0x1 -> FUN_005ec940 <Red: conexion, paquetes y mane>
      case 0x2 -> FUN_005ec990 <Red: conexion, paquetes y mane>
      case 0x3 -> FUN_005ec8f0 <Red: conexion, paquetes y mane>
      case 0x4 -> FUN_005f05b0 <Red: conexion, paquetes y mane>
      case 0x5 -> FUN_005ecad0 <Red: conexion, paquetes y mane>
      case 0x6 -> (inline)
      case 0x7 -> FUN_00452b10 <Render 3D: Direct3D, texturas,>
      case 0x8 -> FUN_00452b10 <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_00452b10 <Render 3D: Direct3D, texturas,>
      case 0x64 -> FUN_004e9700 <Render 3D: Direct3D, texturas,>

[game] 00606d70  tabla_salto=49  tamano=2323B  casos=49  rango=0x0..0x30  
        case 0x0 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x3 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x4 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x5 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x6 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x7 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x8 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x9 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xA -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xB -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xC -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xD -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xE -> FUN_00405780 <Sistema: ventana principal, re>
        case 0xF -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x10 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x11 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x12 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x13 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x14 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x15 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x16 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x17 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x18 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x19 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1A -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1B -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1C -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1D -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1E -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x1F -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x20 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x21 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x22 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x23 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x24 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x25 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x26 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x27 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x28 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x29 -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2A -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2B -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2C -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2D -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2E -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x2F -> FUN_00405780 <Sistema: ventana principal, re>
        case 0x30 -> FUN_00405780 <Sistema: ventana principal, re>

[game] 00607750  tabla_salto=49  tamano=4238B  casos=49  rango=0x0..0x30  
        case 0x0 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x3 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x4 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x5 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x6 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x7 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x8 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x9 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xA -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xB -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xC -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xD -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xE -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0xF -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x10 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x11 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x12 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x13 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x14 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x15 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x16 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x17 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x18 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x19 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1A -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1B -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1C -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1D -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1E -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x1F -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x20 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x21 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x22 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x23 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x24 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x25 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x26 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x27 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x28 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x29 -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2A -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2B -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2C -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2D -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2E -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x2F -> FUN_006063a0 <Datos de juego: items, skills,>
        case 0x30 -> FUN_006063a0 <Datos de juego: items, skills,>

[game] 00679f48  tabla_salto=47  tamano=1128B  casos=47  rango=0x1..0x2f  
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> (inline)
        case 0x19 -> (inline)
        case 0x1A -> (inline)
        case 0x1B -> (inline)
        case 0x1C -> (inline)
        case 0x1D -> (inline)
        case 0x1E -> (inline)
        case 0x1F -> (inline)
        case 0x20 -> (inline)
        case 0x21 -> (inline)
        case 0x22 -> (inline)
        case 0x23 -> (inline)
        case 0x24 -> (inline)
        case 0x25 -> (inline)
        case 0x26 -> (inline)
        case 0x27 -> (inline)
        case 0x28 -> (inline)
        case 0x29 -> (inline)
        case 0x2A -> (inline)
        case 0x2B -> (inline)
        case 0x2C -> (inline)
        case 0x2D -> (inline)
        case 0x2E -> (inline)
        case 0x2F -> (inline)

[game] 005f1e10  tabla_salto=45  tamano=7236B  casos=372  rango=0x102..0xfa12  
              case 0x102 -> FUN_005df1d0 <Render 3D: Direct3D, texturas,>
              case 0x103 -> FUN_005df230 <Render 3D: Direct3D, texturas,>
              case 0x104 -> FUN_005df270 <Render 3D: Direct3D, texturas,>
              case 0x105 -> FUN_005df2b0 <Sistema: ventana principal, re>
              case 0x106 -> FUN_005df440 <Sistema: ventana principal, re>
              case 0x107 -> FUN_005de890 <Red: conexion, paquetes y mane>
              case 0x108 -> FUN_005df580 <Sistema: ventana principal, re>
              case 0x109 -> FUN_005df660 <Render 3D: Direct3D, texturas,>
              case 0x10A -> FUN_005e3960 <Render 3D: Direct3D, texturas,>
              case 0x10B -> FUN_005e39c0 <Render 3D: Direct3D, texturas,>
              case 0x10D -> FUN_005de8b0 <Red: conexion, paquetes y mane>
              case 0x10E -> FUN_005df710 <Render 3D: Direct3D, texturas,>
              case 0x10F -> FUN_005e3a20 <Render 3D: Direct3D, texturas,>
              case 0x110 -> FUN_005df6e0 <Render 3D: Direct3D, texturas,>
              case 0x111 -> (inline)
              case 0x112 -> FUN_005df6a0 <Render 3D: Direct3D, texturas,>
              case 0x113 -> FUN_005de8c0 <Red: conexion, paquetes y mane>
              case 0x116 -> FUN_005df770 <Sistema: ventana principal, re>
              case 0x117 -> FUN_005e7160 <Sistema: ventana principal, re>
              case 0x119 -> FUN_005df200 <Render 3D: Direct3D, texturas,>
            case 0x202 -> FUN_005df890 <Render 3D: Direct3D, texturas,>
            case 0x204 -> FUN_005dfac0 <Sistema: ventana principal, re>
            case 0x205 -> FUN_005e0180 <Sistema: ventana principal, re>
            case 0x206 -> FUN_005e0300 <Render 3D: Direct3D, texturas,>
            case 0x207 -> FUN_005e0380 <Render 3D: Direct3D, texturas,>
            case 0x208 -> FUN_005e03d0 <Render 3D: Direct3D, texturas,>
            case 0x209 -> FUN_005e0460 <Render 3D: Direct3D, texturas,>
            case 0x20A -> FUN_005ea380 <Render 3D: Direct3D, texturas,>
            case 0x20B -> FUN_005e0590 <Render 3D: Direct3D, texturas,>
            case 0x20C -> FUN_005e7ba0 <Render 3D: Direct3D, texturas,>
            case 0x20D -> FUN_005e0620 <Render 3D: Direct3D, texturas,>
            case 0x20E -> FUN_005e0670 <Render 3D: Direct3D, texturas,>
            case 0x20F -> FUN_005e06c0 <Render 3D: Direct3D, texturas,>
            case 0x210 -> FUN_005e04d0 <Render 3D: Direct3D, texturas,>
            case 0x211 -> FUN_005e0500 <Render 3D: Direct3D, texturas,>
            case 0x212 -> FUN_005de8d0 <Red: conexion, paquetes y mane>
            case 0x213 -> FUN_005e0560 <Render 3D: Direct3D, texturas,>
            case 0x214 -> FUN_005e7bf0 <Render 3D: Direct3D, texturas,>
            case 0x215 -> FUN_005e7cb0 <Render 3D: Direct3D, texturas,>
            case 0x216 -> FUN_005e81a0 <Render 3D: Direct3D, texturas,>
            case 0x217 -> FUN_005e81f0 <Render 3D: Direct3D, texturas,>
            case 0x218 -> FUN_005e82d0 <Render 3D: Direct3D, texturas,>
            case 0x219 -> FUN_005e8320 <Render 3D: Direct3D, texturas,>
            case 0x21A -> FUN_005e8370 <Render 3D: Direct3D, texturas,>
            case 0x21B -> FUN_005e86b0 <Render 3D: Direct3D, texturas,>
            case 0x21C -> FUN_005e8220 <Render 3D: Direct3D, texturas,>
            case 0x21D -> FUN_005e8270 <Render 3D: Direct3D, texturas,>
            case 0x21E -> FUN_005e82a0 <Render 3D: Direct3D, texturas,>
            case 0x220 -> FUN_005e8700 <Render 3D: Direct3D, texturas,>
            case 0x221 -> FUN_005e87a0 <Render 3D: Direct3D, texturas,>
            case 0x222 -> FUN_005e87d0 <Render 3D: Direct3D, texturas,>
            case 0x223 -> FUN_005e8820 <Render 3D: Direct3D, texturas,>
            case 0x224 -> FUN_005e8850 <Render 3D: Direct3D, texturas,>
            case 0x225 -> FUN_005e8f70 <Render 3D: Direct3D, texturas,>
            case 0x226 -> FUN_005e1330 <Render 3D: Direct3D, texturas,>
            case 0x228 -> FUN_005de8e0 <Red: conexion, paquetes y mane>
            case 0x229 -> FUN_005e0710 <Render 3D: Direct3D, texturas,>
            case 0x22E -> FUN_005e2aa0 <Render 3D: Direct3D, texturas,>
            case 0x22F -> FUN_005e2b50 <Render 3D: Direct3D, texturas,>
            case 0x230 -> FUN_005df740 <Render 3D: Direct3D, texturas,>
            case 0x302 -> FUN_005e08a0 <Render 3D: Direct3D, texturas,>
            case 0x303 -> FUN_005df8c0 <Sistema: ventana principal, re>
            case 0x304 -> FUN_005e0900 <Render 3D: Direct3D, texturas,>
            case 0x305 -> FUN_005e0970 <Render 3D: Direct3D, texturas,>
            case 0x307 -> FUN_005e07e0 <Sistema: ventana principal, re>
            case 0x402 -> FUN_005e0a80 <Render 3D: Direct3D, texturas,>
            case 0x403 -> FUN_005e0ab0 <Render 3D: Direct3D, texturas,>
            case 0x404 -> FUN_005e0b00 <Render 3D: Direct3D, texturas,>
            case 0x405 -> FUN_005e3a60 <Sistema: ventana principal, re>
            case 0x406 -> FUN_005e3bc0 <Render 3D: Direct3D, texturas,>
            case 0x451 -> FUN_005e0b30 <Render 3D: Direct3D, texturas,>
          case 0x502 -> FUN_005e0cf0 <Render 3D: Direct3D, texturas,>
          case 0x503 -> FUN_005e0d80 <Render 3D: Direct3D, texturas,>
          case 0x504 -> FUN_005e0e10 <Render 3D: Direct3D, texturas,>
          case 0x505 -> FUN_005e0e70 <Render 3D: Direct3D, texturas,>
          case 0x506 -> FUN_005e0ee0 <Render 3D: Direct3D, texturas,>
          case 0x507 -> FUN_005e1040 <Sistema: ventana principal, re>
          case 0x508 -> FUN_005e10f0 <Render 3D: Direct3D, texturas,>
          case 0x509 -> (inline)
          case 0x50A -> FUN_005e12a0 <Render 3D: Direct3D, texturas,>
          case 0x50B -> FUN_005e13b0 <Render 3D: Direct3D, texturas,>
          case 0x50C -> FUN_005e1410 <Render 3D: Direct3D, texturas,>
          case 0x50D -> FUN_005e1460 <Render 3D: Direct3D, texturas,>
          case 0x50E -> FUN_005e14c0 <Render 3D: Direct3D, texturas,>
          case 0x50F -> FUN_005e14f0 <Render 3D: Direct3D, texturas,>
          case 0x510 -> FUN_005e1580 <Render 3D: Direct3D, texturas,>
          case 0x511 -> FUN_005e15f0 <Render 3D: Direct3D, texturas,>
          case 0x512 -> FUN_005e1720 <Render 3D: Direct3D, texturas,>
          case 0x513 -> FUN_005e1810 <Render 3D: Direct3D, texturas,>
          case 0x514 -> FUN_005e18d0 <Render 3D: Direct3D, texturas,>
          case 0x515 -> FUN_005e1980 <Render 3D: Direct3D, texturas,>
          case 0x516 -> FUN_005e1a00 <Render 3D: Direct3D, texturas,>
          case 0x517 -> FUN_005e1a70 <Render 3D: Direct3D, texturas,>
          case 0x518 -> FUN_005e1b30 <Render 3D: Direct3D, texturas,>
          case 0x519 -> FUN_005e1c20 <Render 3D: Direct3D, texturas,>
          case 0x51A -> FUN_005e1ce0 <Render 3D: Direct3D, texturas,>
          case 0x51B -> FUN_005e1d90 <Render 3D: Direct3D, texturas,>
          case 0x51C -> FUN_005e35c0 <Render 3D: Direct3D, texturas,>
          case 0x51D -> FUN_005e3bf0 <Render 3D: Direct3D, texturas,>
          case 0x51E -> FUN_005e1190 <Render 3D: Direct3D, texturas,>
          case 0x51F -> FUN_005e1230 <Render 3D: Direct3D, texturas,>
          case 0x520 -> FUN_005e1e10 <Render 3D: Direct3D, texturas,>
          case 0x521 -> FUN_005e7560 <Render 3D: Direct3D, texturas,>
          case 0x522 -> FUN_005e75c0 <Render 3D: Direct3D, texturas,>
          case 0x523 -> FUN_005e7d30 <Sistema: ventana principal, re>
          case 0x524 -> FUN_005e3c60 <Render 3D: Direct3D, texturas,>
          case 0x525 -> FUN_005e88a0 <Render 3D: Direct3D, texturas,>
          case 0x526 -> FUN_005e0f30 <Render 3D: Direct3D, texturas,>
          case 0x527 -> FUN_005dec40 <Red: conexion, paquetes y mane>
          case 0x531 -> FUN_005e4a90 <Render 3D: Direct3D, texturas,>
          case 0x532 -> FUN_005e4a30 <Render 3D: Direct3D, texturas,>
          case 0x551 -> FUN_005e3cc0 <Render 3D: Direct3D, texturas,>
          case 0x554 -> FUN_005e0c60 <Render 3D: Direct3D, texturas,>
          case 0x555 -> FUN_005e0cc0 <Render 3D: Direct3D, texturas,>
          case 0x558 -> FUN_005e16c0 <Render 3D: Direct3D, texturas,>
          case 0x602 -> FUN_005e2310 <Render 3D: Direct3D, texturas,>
          case 0x603 -> FUN_005e2340 <Render 3D: Direct3D, texturas,>
          case 0x604 -> FUN_005e23c0 <Render 3D: Direct3D, texturas,>
          case 0x605 -> FUN_005e23f0 <Render 3D: Direct3D, texturas,>
          case 0x606 -> FUN_005e2480 <Render 3D: Direct3D, texturas,>
          case 0x607 -> FUN_005e2540 <Render 3D: Direct3D, texturas,>
          case 0x608 -> FUN_005e24e0 <Render 3D: Direct3D, texturas,>
          case 0x609 -> FUN_005e3620 <Render 3D: Direct3D, texturas,>
          case 0x60B -> FUN_005e1eb0 <Render 3D: Direct3D, texturas,>
          case 0x60C -> FUN_005e1f80 <Render 3D: Direct3D, texturas,>
          case 0x60D -> FUN_005e2090 <Render 3D: Direct3D, texturas,>
          case 0x60E -> FUN_005e2150 <Render 3D: Direct3D, texturas,>
          case 0x60F -> FUN_005e2200 <Render 3D: Direct3D, texturas,>
          case 0x610 -> FUN_005e1e60 <Render 3D: Direct3D, texturas,>
            case 0x714 -> FUN_005e2af0 <Render 3D: Direct3D, texturas,>
            case 0x801 -> FUN_005e32b0 <Render 3D: Direct3D, texturas,>
            case 0x802 -> FUN_005e34e0 <Sistema: ventana principal, re>
            case 0x803 -> FUN_005e94f0 <Sistema: ventana principal, re>
            case 0x804 -> FUN_005e9590 <Render 3D: Direct3D, texturas,>
            case 0x805 -> FUN_005e33d0 <Sistema: ventana principal, re>
            case 0x806 -> FUN_005e2bc0 <Sistema: ventana principal, re>
            case 0x807 -> FUN_005e2c40 <Sistema: ventana principal, re>
            case 0x808 -> FUN_005e3200 <Sistema: ventana principal, re>
            case 0x80B -> (inline)
            case 0x80C -> FUN_005e2db0 <Sistema: ventana principal, re>
            case 0x80D -> FUN_005e2f20 <Sistema: ventana principal, re>
            case 0x80E -> FUN_005e3090 <Sistema: ventana principal, re>
            case 0x831 -> FUN_005e2850 <Sistema: ventana principal, re>
            case 0x832 -> (inline)
            case 0x833 -> FUN_005e28f0 <Render 3D: Direct3D, texturas,>
            case 0x901 -> FUN_005e36e0 <Sistema: ventana principal, re>
            case 0x902 -> FUN_005e3760 <Render 3D: Direct3D, texturas,>
            case 0x903 -> FUN_005e37b0 <Render 3D: Direct3D, texturas,>
            case 0x905 -> FUN_005e38d0 <Render 3D: Direct3D, texturas,>
            case 0x906 -> FUN_005e3680 <Render 3D: Direct3D, texturas,>
            case 0x907 -> FUN_005e3930 <Render 3D: Direct3D, texturas,>
            case 0x909 -> FUN_005e38a0 <Render 3D: Direct3D, texturas,>
          case 0xA03 -> FUN_005e4b40 <Render 3D: Direct3D, texturas,>
          case 0xA04 -> FUN_005e4b90 <Render 3D: Direct3D, texturas,>
          case 0xA05 -> FUN_005e9660 <Render 3D: Direct3D, texturas,>
          case 0xA06 -> FUN_005e96b0 <Render 3D: Direct3D, texturas,>
          case 0xA07 -> FUN_005e4cf0 <Render 3D: Direct3D, texturas,>
          case 0xA08 -> FUN_005e4d40 <Render 3D: Direct3D, texturas,>
          case 0xA09 -> FUN_005e4c10 <Sistema: ventana principal, re>
          case 0xA0A -> FUN_005e4bc0 <Render 3D: Direct3D, texturas,>
          case 0xB02 -> FUN_005e4390 <Render 3D: Direct3D, texturas,>
          case 0xB03 -> (inline)
          case 0xB15 -> FUN_005e43c0 <Render 3D: Direct3D, texturas,>
          case 0xB04 -> FUN_005e4410 <Sistema: ventana principal, re>
          case 0xB05 -> FUN_005e4570 <Render 3D: Direct3D, texturas,>
          case 0xB06 -> FUN_005e45a0 <Render 3D: Direct3D, texturas,>
          case 0xB07 -> FUN_005e45d0 <Render 3D: Direct3D, texturas,>
          case 0xB08 -> FUN_005e4970 <Render 3D: Direct3D, texturas,>
          case 0xB09 -> FUN_005de900 <Sistema: ventana principal, re>
          case 0xB0B -> FUN_005e8d40 <Infra comun: memoria, hilos, t>
          case 0xB0C -> FUN_005e8bd0 <Sistema: ventana principal, re>
          case 0xB0D -> FUN_005e89e0 <Render 3D: Direct3D, texturas,>
          case 0xB0E -> FUN_005e8960 <Render 3D: Direct3D, texturas,>
          case 0xB0F -> FUN_005e8a10 <Render 3D: Direct3D, texturas,>
          case 0xB10 -> FUN_005e8a40 <Render 3D: Direct3D, texturas,>
          case 0xB12 -> FUN_005e8a70 <Render 3D: Direct3D, texturas,>
          case 0xB13 -> FUN_005e8b10 <Render 3D: Direct3D, texturas,>
          case 0xB14 -> FUN_005e8ba0 <Render 3D: Direct3D, texturas,>
          case 0xB16 -> FUN_005debd0 <Red: conexion, paquetes y mane>
          case 0xB17 -> FUN_005e8ae0 <Render 3D: Direct3D, texturas,>
          case 0xB18 -> FUN_005debf0 <Sistema: ventana principal, re>
          case 0xB19 -> FUN_005e8b70 <Render 3D: Direct3D, texturas,>
          case 0xB1A -> FUN_005e8b40 <Render 3D: Direct3D, texturas,>
          case 0xB1B -> FUN_005f1b50 <Red: conexion, paquetes y mane>
          case 0xB1C -> FUN_005e49d0 <Render 3D: Direct3D, texturas,>
        case 0xC02 -> FUN_005e4660 <Render 3D: Direct3D, texturas,>
        case 0xC03 -> FUN_005e46c0 <Render 3D: Direct3D, texturas,>
        case 0xC04 -> FUN_005e4730 <Render 3D: Direct3D, texturas,>
        case 0xC05 -> FUN_005e4790 <Render 3D: Direct3D, texturas,>
        case 0xC06 -> FUN_005e47f0 <Render 3D: Direct3D, texturas,>
        case 0xC07 -> FUN_005e4820 <Render 3D: Direct3D, texturas,>
        case 0xC08 -> FUN_005e48b0 <Render 3D: Direct3D, texturas,>
        case 0xC09 -> FUN_005e4920 <Render 3D: Direct3D, texturas,>
        case 0xC0A -> FUN_005e4600 <Render 3D: Direct3D, texturas,>
        case 0xC0B -> FUN_005e4660 <Render 3D: Direct3D, texturas,>
        case 0xC0C -> FUN_005e46c0 <Render 3D: Direct3D, texturas,>
        case 0xC0D -> FUN_005e48b0 <Render 3D: Direct3D, texturas,>
        case 0xC0E -> FUN_005e4730 <Render 3D: Direct3D, texturas,>
        case 0xC10 -> FUN_005e4790 <Render 3D: Direct3D, texturas,>
        case 0xC11 -> FUN_005e47f0 <Render 3D: Direct3D, texturas,>
        case 0xC12 -> FUN_005e4820 <Render 3D: Direct3D, texturas,>
        case 0xC13 -> FUN_005e4920 <Render 3D: Direct3D, texturas,>
        case 0xC14 -> FUN_005e4970 <Render 3D: Direct3D, texturas,>
        case 0xD02 -> (inline)
        case 0xD22 -> FUN_005e6940 <Sistema: ventana principal, re>
        case 0xD03 -> FUN_005e6a90 <Render 3D: Direct3D, texturas,>
        case 0xD04 -> FUN_005e6a60 <Render 3D: Direct3D, texturas,>
        case 0xD05 -> FUN_005e6ac0 <Render 3D: Direct3D, texturas,>
        case 0xD06 -> FUN_005e6af0 <Render 3D: Direct3D, texturas,>
        case 0xD07 -> FUN_005e6b40 <Render 3D: Direct3D, texturas,>
        case 0xD08 -> FUN_005e6b70 <Sistema: ventana principal, re>
        case 0xD09 -> FUN_005e6bf0 <Render 3D: Direct3D, texturas,>
        case 0xD0A -> FUN_005e6c20 <Render 3D: Direct3D, texturas,>
        case 0xD0B -> FUN_005e6c70 <Sistema: ventana principal, re>
        case 0xD0C -> FUN_005e6d10 <Render 3D: Direct3D, texturas,>
        case 0xD0D -> FUN_005dea90 <Red: conexion, paquetes y mane>
        case 0xD0E -> FUN_005deaa0 <Red: conexion, paquetes y mane>
        case 0xD0F -> FUN_005e6d60 <Sistema: ventana principal, re>
        case 0xD10 -> FUN_005e6dd0 <Sistema: ventana principal, re>
        case 0xD11 -> FUN_005e6e30 <Render 3D: Direct3D, texturas,>
        case 0xD12 -> FUN_005e6ed0 <Sistema: ventana principal, re>
        case 0xD13 -> FUN_005e6f40 <Sistema: ventana principal, re>
        case 0xD14 -> FUN_005e6fb0 <Sistema: ventana principal, re>
        case 0xD15 -> FUN_005e7020 <Render 3D: Direct3D, texturas,>
        case 0xD16 -> FUN_005e7050 <Sistema: ventana principal, re>
        case 0xD17 -> FUN_005e70d0 <Sistema: ventana principal, re>
        case 0xD18 -> FUN_005e7130 <Render 3D: Direct3D, texturas,>
        case 0xD19 -> FUN_005e6e60 <Sistema: ventana principal, re>
        case 0xD20 -> FUN_005ea1b0 <Sistema: ventana principal, re>
        case 0xD21 -> FUN_005e9e90 <Sistema: ventana principal, re>
        case 0xD23 -> FUN_005ea210 <Render 3D: Direct3D, texturas,>
        case 0xD24 -> FUN_005ea0f0 <Render 3D: Direct3D, texturas,>
        case 0xD25 -> FUN_005ea290 <Render 3D: Direct3D, texturas,>
        case 0xD26 -> FUN_005e9fb0 <Render 3D: Direct3D, texturas,>
        case 0xD27 -> FUN_005e9f20 <Render 3D: Direct3D, texturas,>
        case 0xD28 -> FUN_005ea300 <Render 3D: Direct3D, texturas,>
        case 0xD29 -> FUN_005e9ae0 <Sistema: ventana principal, re>
        case 0xD2F -> FUN_005ea000 <Infra comun: memoria, hilos, t>
        case 0xD30 -> FUN_005ea150 <Sistema: ventana principal, re>
        case 0xD31 -> FUN_005e9c30 <Sistema: ventana principal, re>
        case 0xD32 -> FUN_005e9d60 <Sistema: ventana principal, re>
        case 0xD34 -> FUN_005ea240 <Render 3D: Direct3D, texturas,>
        case 0xD35 -> FUN_005ea080 <Sistema: ventana principal, re>
        case 0xD36 -> FUN_005e9f80 <Render 3D: Direct3D, texturas,>
        case 0xD37 -> FUN_005ea3d0 <Render 3D: Direct3D, texturas,>
        case 0xD38 -> FUN_005ea350 <Render 3D: Direct3D, texturas,>
        case 0xE02 -> FUN_005e4f10 <Render 3D: Direct3D, texturas,>
        case 0xE03 -> FUN_005e4f40 <Render 3D: Direct3D, texturas,>
        case 0xE04 -> FUN_005e4fd0 <Render 3D: Direct3D, texturas,>
        case 0xE05 -> FUN_005e5000 <Render 3D: Direct3D, texturas,>
        case 0xE06 -> FUN_005e5070 <Render 3D: Direct3D, texturas,>
              case 0x1102 -> FUN_005e5180 <Sistema: ventana principal, re>
              case 0x1103 -> FUN_005e5250 <Sistema: ventana principal, re>
              case 0x1104 -> FUN_005e5310 <Sistema: ventana principal, re>
              case 0x1105 -> FUN_005e53d0 <Sistema: ventana principal, re>
              case 0x1106 -> FUN_005e5470 <Render 3D: Direct3D, texturas,>
              case 0x1107 -> FUN_005e54a0 <Sistema: ventana principal, re>
              case 0x1108 -> FUN_005e5540 <Sistema: ventana principal, re>
              case 0x1109 -> FUN_005e5600 <Sistema: ventana principal, re>
              case 0x110A -> FUN_005e56f0 <Render 3D: Direct3D, texturas,>
    ... 112 casos mas en el .c

[game] 004e5630  tabla_salto=38  tamano=219B  casos=110  rango=0x1..0xb8  
      case 0x1 -> (inline)
      case 0x2D -> (inline)
      case 0xB5 -> (inline)
      case 0x2 -> (inline)
      case 0x2E -> (inline)
      case 0xB6 -> (inline)
      case 0x3 -> (inline)
      case 0x2F -> (inline)
      case 0x4 -> (inline)
      case 0x30 -> (inline)
      case 0x5 -> (inline)
      case 0x31 -> (inline)
      case 0x32 -> (inline)
      case 0x6 -> (inline)
      case 0x33 -> (inline)
      case 0x34 -> (inline)
      case 0x7 -> (inline)
      case 0x35 -> (inline)
      case 0x36 -> (inline)
      case 0x8 -> (inline)
      case 0x37 -> (inline)
      case 0x38 -> (inline)
      case 0x9 -> (inline)
      case 0x39 -> (inline)
      case 0xA -> (inline)
      case 0x3A -> (inline)
      case 0xB -> (inline)
      case 0x3B -> (inline)
      case 0xC -> (inline)
      case 0x3C -> (inline)
      case 0x3D -> (inline)
      case 0xD -> (inline)
      case 0x3E -> (inline)
      case 0x3F -> (inline)
      case 0xB8 -> (inline)
      case 0xE -> (inline)
      case 0x40 -> (inline)
      case 0xB7 -> (inline)
      case 0xF -> (inline)
      case 0x41 -> (inline)
      case 0xB4 -> (inline)
      case 0x10 -> (inline)
      case 0x42 -> (inline)
      case 0x48 -> (inline)
      case 0xAA -> (inline)
      case 0x11 -> (inline)
      case 0x43 -> (inline)
      case 0x49 -> (inline)
      case 0xAC -> (inline)
      case 0x12 -> (inline)
      case 0x44 -> (inline)
      case 0x4A -> (inline)
      case 0xAD -> (inline)
      case 0x13 -> (inline)
      case 0x45 -> (inline)
      case 0x4B -> (inline)
      case 0xB0 -> (inline)
      case 0x14 -> (inline)
      case 0x46 -> (inline)
      case 0x4C -> (inline)
      case 0xAF -> (inline)
      case 0x15 -> (inline)
      case 0x47 -> (inline)
      case 0x4D -> (inline)
      case 0x16 -> (inline)
      case 0x25 -> (inline)
      case 0xAB -> (inline)
      case 0x17 -> (inline)
      case 0x60 -> (inline)
      case 0xB1 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> (inline)
      case 0x26 -> (inline)
      case 0x29 -> (inline)
      case 0x2B -> (inline)
      case 0x2C -> (inline)
      case 0x4E -> (inline)
      case 0x4F -> (inline)
      case 0x50 -> (inline)
      case 0x5E -> (inline)
      case 0x1B -> (inline)
      case 0x63 -> (inline)
      case 0x1E -> (inline)
      case 0x62 -> (inline)
      case 0x1F -> (inline)
      case 0x51 -> (inline)
      case 0x57 -> (inline)
      case 0x20 -> (inline)
      case 0x52 -> (inline)
      case 0x58 -> (inline)
      case 0x21 -> (inline)
      case 0x53 -> (inline)
      case 0x59 -> (inline)
      case 0x22 -> (inline)
      case 0x54 -> (inline)
      case 0x5A -> (inline)
      case 0x23 -> (inline)
      case 0x55 -> (inline)
      case 0x5B -> (inline)
      case 0x24 -> (inline)
      case 0x56 -> (inline)
      case 0x5C -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x61 -> (inline)
      case 0x64 -> (inline)
      case 0x65 -> (inline)
      case 0x66 -> (inline)
      case 0x67 -> (inline)
      case 0x79 -> (inline)

[game] 004e5920  tabla_salto=36  tamano=5995B  casos=36  rango=0x0..0x23  
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> (inline)
        case 0x19 -> (inline)
        case 0x1A -> (inline)
        case 0x1B -> (inline)
        case 0x1C -> (inline)
        case 0x1D -> (inline)
        case 0x1E -> (inline)
        case 0x1F -> (inline)
        case 0x20 -> (inline)
        case 0x21 -> (inline)
        case 0x22 -> (inline)
        case 0x23 -> (inline)

[game] 00679b28  tabla_salto=34  tamano=868B  casos=47  rango=0x0..0x2e  
      case 0x0 -> FUN_0067964a <Sistema: ventana principal, re>
      case 0x1 -> FUN_006786d4 <Sistema: ventana principal, re>
      case 0x2 -> (inline)
      case 0x3 -> FUN_00677523 <Archivos y paquetes de datos (>
      case 0x4 -> FUN_0067755c <Archivos y paquetes de datos (>
      case 0x5 -> FUN_00677755 <Efectos visuales y particulas >
      case 0x6 -> (inline)
      case 0x7 -> FUN_00678554 <Render 3D: Direct3D, texturas,>
      case 0x8 -> FUN_00678554 <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_00677899 <Efectos visuales y particulas >
      case 0xA -> FUN_00677916 <Efectos visuales y particulas >
      case 0xB -> FUN_00677980 <Efectos visuales y particulas >
      case 0xC -> FUN_00677839 <Render 3D: Direct3D, texturas,>
      case 0xD -> FUN_00677899 <Efectos visuales y particulas >
      case 0xE -> FUN_00678748 <Archivos y paquetes de datos (>
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x13 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x1A -> (inline)
      case 0x1D -> (inline)
      case 0x22 -> (inline)
      case 0x25 -> (inline)
      case 0x27 -> (inline)
      case 0x29 -> (inline)
      case 0x2B -> (inline)
      case 0x11 -> FUN_006788a6 <Efectos visuales y particulas >
      case 0x12 -> FUN_00678554 <Render 3D: Direct3D, texturas,>
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> FUN_0067b05a <Efectos visuales y particulas >
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1E -> (inline)
      case 0x1F -> (inline)
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x26 -> (inline)
      case 0x28 -> (inline)
      case 0x2A -> (inline)
      case 0x2C -> (inline)
      case 0x2D -> (inline)
      case 0x2E -> FUN_006785db <Entrada: teclado, raton, IME>

[game] 00638cac  tabla_salto=32  tamano=5632B  casos=31  rango=0x1..0x1f  _memcmp
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> (inline)
      case 0x19 -> (inline)
      case 0x1E -> (inline)
      case 0x1F -> (inline)

[game] 00722db0  tabla_salto=29  tamano=7810B  casos=33  rango=0x0..0x1c  
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xA -> FUN_00725660 <Interfaz de usuario: ventanas,>
            case 0x0 -> (inline)
            case 0x1 -> FUN_00724cc0 <Interfaz de usuario: ventanas,>
            case 0x2 -> (inline)
            case 0x3 -> (inline)
        case 0xB -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> FUN_00725660 <Interfaz de usuario: ventanas,>
        case 0x19 -> (inline)
        case 0x1A -> FUN_00724cf0 <Interfaz de usuario: ventanas,>
        case 0x1B -> (inline)
        case 0x1C -> (inline)

[game] 0067e603  tabla_salto=28  tamano=1277B  casos=62  rango=0x0..0x3f  
      case 0x0 -> (inline)
      case 0x6 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0xA -> (inline)
      case 0x17 -> (inline)
      case 0x19 -> (inline)
      case 0x1D -> (inline)
      case 0x23 -> (inline)
      case 0x29 -> (inline)
      case 0x2A -> (inline)
      case 0x2F -> (inline)
      case 0x30 -> (inline)
      case 0x3 -> FUN_006c5f9d <Cifrado, CRC y proteccion (gsE>
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> FUN_0067cc6c <Render 3D: Direct3D, texturas,>
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x18 -> FUN_0067c9ec <Render 3D: Direct3D, texturas,>
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1E -> FUN_0067caa1 <Render 3D: Direct3D, texturas,>
      case 0x21 -> (inline)
      case 0x22 -> FUN_0067e083 <Render 3D: Direct3D, texturas,>
      case 0x24 -> FUN_0067b05a <Efectos visuales y particulas >
      case 0x25 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x26 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x27 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x28 -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x2B -> (inline)
      case 0x2C -> (inline)
      case 0x2D -> (inline)
      case 0x2E -> (inline)
      case 0x31 -> (inline)
      case 0x32 -> (inline)
      case 0x33 -> (inline)
      case 0x34 -> (inline)
      case 0x35 -> (inline)
      case 0x36 -> (inline)
      case 0x37 -> (inline)
      case 0x38 -> (inline)
      case 0x39 -> (inline)
      case 0x3A -> (inline)
      case 0x3B -> (inline)
      case 0x3C -> FUN_006785db <Entrada: teclado, raton, IME>
      case 0x3D -> (inline)
      case 0x3E -> (inline)
      case 0x3F -> FUN_006785db <Entrada: teclado, raton, IME>

[game] 00494f10  tabla_salto=27  tamano=496B  casos=27  rango=0x0..0x1a  
            case 0x0 -> (inline)
            case 0x1 -> (inline)
            case 0x2 -> (inline)
            case 0x3 -> (inline)
            case 0x4 -> (inline)
            case 0x5 -> (inline)
            case 0x6 -> (inline)
            case 0x7 -> (inline)
            case 0x8 -> (inline)
            case 0x9 -> (inline)
            case 0xA -> (inline)
            case 0xB -> (inline)
            case 0xC -> (inline)
            case 0xD -> (inline)
            case 0xE -> (inline)
            case 0xF -> (inline)
            case 0x10 -> (inline)
            case 0x11 -> (inline)
            case 0x12 -> (inline)
            case 0x13 -> (inline)
            case 0x14 -> (inline)
            case 0x15 -> (inline)
            case 0x16 -> (inline)
            case 0x17 -> (inline)
            case 0x18 -> (inline)
            case 0x19 -> (inline)
            case 0x1A -> (inline)

[game] 0068e88c  tabla_salto=26  tamano=5701B  casos=27  rango=0x0..0x1a  
      case 0x0 -> (inline)
      case 0x1 -> FUN_0068ff3d <Cifrado, CRC y proteccion (gsE>
      case 0x2 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x3 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x4 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x5 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x6 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x7 -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x8 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0xA -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xB -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0xC -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xD -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xE -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0xF -> FUN_0067f807 <Cifrado, CRC y proteccion (gsE>
      case 0x10 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x11 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x13 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> FUN_0068c777 <Render 3D: Direct3D, texturas,>
      case 0x17 -> (inline)
      case 0x18 -> FUN_0067f6ea <Render 3D: Direct3D, texturas,>
      case 0x19 -> FUN_00680cba <Render 3D: Direct3D, texturas,>
      case 0x1A -> FUN_006869f3 <Cifrado, CRC y proteccion (gsE>

[game] 004e8440  tabla_salto=25  tamano=912B  casos=34  rango=0x1..0x5e  
      case 0x1 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x2 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x3 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x4 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x5 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x6 -> (inline)
      case 0xB -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x7 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x8 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x9 -> (inline)
      case 0xA -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0xC -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0xD -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0xE -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0xF -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x10 -> (inline)
      case 0x1F -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x11 -> (inline)
      case 0x20 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x12 -> (inline)
      case 0x21 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x13 -> (inline)
      case 0x22 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x14 -> (inline)
      case 0x23 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x15 -> (inline)
      case 0x24 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x16 -> (inline)
      case 0x5E -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x17 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x18 -> (inline)
      case 0x27 -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x1A -> FUN_0056c650 <Audio: musica, efectos de soni>
      case 0x28 -> FUN_0056c650 <Audio: musica, efectos de soni>

[game] 00552860  tabla_salto=23  tamano=3047B  casos=26  rango=0x0..0x19  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x4 -> (inline)
      case 0x2 -> (inline)
      case 0x16 -> (inline)
      case 0x3 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x5 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x6 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x7 -> (inline)
      case 0x9 -> FUN_00552570 <Render 3D: Direct3D, texturas,>
      case 0x8 -> (inline)
      case 0xA -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xB -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> FUN_00420c10 <Audio: musica, efectos de soni>
      case 0x10 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x11 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_00552570 <Render 3D: Direct3D, texturas,>
      case 0x13 -> FUN_00552570 <Render 3D: Direct3D, texturas,>
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x19 -> FUN_00552570 <Render 3D: Direct3D, texturas,>
      case 0x17 -> (inline)
      case 0x18 -> FUN_00552570 <Render 3D: Direct3D, texturas,>

[game] 005ab150  tabla_salto=22  tamano=304B  casos=32  rango=0x1d..0xc0  
        case 0x1D -> (inline)
        case 0x89 -> (inline)
        case 0xC0 -> (inline)
        case 0x22 -> (inline)
        case 0x25 -> (inline)
        case 0x2D -> (inline)
        case 0x43 -> (inline)
        case 0x48 -> (inline)
        case 0x50 -> (inline)
        case 0x51 -> (inline)
        case 0x52 -> (inline)
        case 0x5C -> (inline)
        case 0x5E -> (inline)
        case 0xB7 -> (inline)
        case 0x5D -> (inline)
        case 0xB1 -> (inline)
        case 0x6A -> (inline)
        case 0x73 -> (inline)
        case 0x7A -> (inline)
        case 0x9A -> (inline)
        case 0x95 -> (inline)
        case 0xA2 -> (inline)
        case 0xA3 -> (inline)
        case 0xA4 -> (inline)
        case 0xA5 -> (inline)
        case 0xA6 -> (inline)
        case 0xA7 -> (inline)
        case 0xB2 -> (inline)
        case 0x1D -> (inline)
        case 0x89 -> (inline)
        case 0x22 -> (inline)
        case 0x25 -> (inline)

[game] 005a5c60  tabla_salto=22  tamano=4767B  casos=23  rango=0x1c01..0x1c17  
      case 0x1C01 -> (inline)
      case 0x1C02 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x1C03 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0x1C04 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C05 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C06 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C07 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C08 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C09 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0A -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0B -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0C -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0D -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0E -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C0F -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C10 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C11 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C12 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C13 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C14 -> FUN_00554500 <Red: conexion, paquetes y mane>
      case 0x1C15 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C16 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1C17 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>

[game] 0069de20  tabla_salto=22  tamano=603B  casos=30  rango=0x0..0x1d  
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
        case 0xB -> (inline)
        case 0xA -> (inline)
        case 0xC -> (inline)
        case 0xD -> (inline)
        case 0xE -> (inline)
        case 0xF -> (inline)
        case 0x10 -> (inline)
        case 0x11 -> (inline)
        case 0x12 -> (inline)
        case 0x13 -> (inline)
        case 0x14 -> (inline)
        case 0x15 -> (inline)
        case 0x16 -> (inline)
        case 0x17 -> (inline)
        case 0x18 -> (inline)
        case 0x19 -> (inline)
        case 0x1A -> (inline)
        case 0x1B -> (inline)
        case 0x1C -> (inline)
        case 0x1D -> (inline)

[game] 004e4600  tabla_salto=22  tamano=459B  casos=22  rango=0xe..0xde  
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1D -> (inline)
      case 0x1E -> (inline)
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> (inline)
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x29 -> (inline)
      case 0x2A -> (inline)
      case 0xDE -> FUN_0046cb30 <Render 3D: Direct3D, texturas,>

[game] 004e8b00  tabla_salto=22  tamano=619B  casos=22  rango=0x0..0x67  
      case 0x0 -> FUN_0041a990 <Audio: musica, efectos de soni>
      case 0x1 -> FUN_00419140 <Audio: musica, efectos de soni>
      case 0x2 -> FUN_00419140 <Audio: musica, efectos de soni>
      case 0x3 -> FUN_00419140 <Audio: musica, efectos de soni>
      case 0x4 -> FUN_00419030 <Render 3D: Direct3D, texturas,>
      case 0x5 -> FUN_00419030 <Render 3D: Direct3D, texturas,>
      case 0x6 -> FUN_00419030 <Render 3D: Direct3D, texturas,>
      case 0x7 -> (inline)
      case 0x65 -> (inline)
      case 0x8 -> FUN_0046cda0 <Render 3D: Direct3D, texturas,>
      case 0x9 -> FUN_0046cda0 <Render 3D: Direct3D, texturas,>
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> FUN_0046cda0 <Render 3D: Direct3D, texturas,>
      case 0x16 -> FUN_0046cda0 <Render 3D: Direct3D, texturas,>
      case 0x17 -> FUN_0046cda0 <Render 3D: Direct3D, texturas,>
      case 0x67 -> (inline)

[game] 006a3942  tabla_salto=21  tamano=2759B  casos=32  rango=0x0..0x77  
        case 0x0 -> (inline)
        case 0x1 -> (inline)
        case 0x2 -> (inline)
        case 0x3 -> (inline)
        case 0x4 -> (inline)
        case 0x5 -> (inline)
        case 0x6 -> (inline)
        case 0x7 -> (inline)
        case 0x8 -> (inline)
        case 0x9 -> (inline)
          case 0x61 -> (inline)
          case 0x62 -> (inline)
          case 0x63 -> (inline)
          case 0x64 -> (inline)
          case 0x65 -> (inline)
          case 0x66 -> (inline)
          case 0x67 -> (inline)
          case 0x68 -> (inline)
          case 0x69 -> (inline)
          case 0x6C -> (inline)
          case 0x6D -> (inline)
          case 0x6E -> (inline)
          case 0x6F -> (inline)
          case 0x70 -> (inline)
          case 0x72 -> (inline)
          case 0x73 -> (inline)
          case 0x74 -> (inline)
          case 0x75 -> (inline)
          case 0x76 -> (inline)
          case 0x77 -> (inline)
        case 0xA -> (inline)
        case 0xD -> (inline)

[game] 0066f74f  tabla_salto=20  tamano=1916B  casos=19  rango=0x14..0x29  
            case 0x14 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x15 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x16 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x17 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x18 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x19 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1A -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1B -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1C -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1D -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1E -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x1F -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x20 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x21 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x22 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x23 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x24 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x28 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
            case 0x29 -> FUN_006307f3 <Render 3D: Direct3D, texturas,>

[game] 004207f0  tabla_salto=20  tamano=473B  casos=30  rango=0xa..0x32  
      case 0xA -> (inline)
      case 0x19 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> (inline)
      case 0x1E -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x2A -> (inline)
      case 0x2D -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x2F -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x18 -> (inline)
      case 0x28 -> (inline)
      case 0x1F -> (inline)
      case 0x22 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> (inline)
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x30 -> (inline)
      case 0x31 -> (inline)
      case 0x32 -> (inline)

[game] 00695bed  tabla_salto=19  tamano=714B  casos=30  rango=0x0..0x1d  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0xD -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> (inline)

[game] 00696358  tabla_salto=19  tamano=1199B  casos=30  rango=0x0..0x1d  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0xD -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> (inline)
      case 0x13 -> (inline)
      case 0x14 -> (inline)
      case 0x15 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x19 -> (inline)
      case 0x1A -> (inline)
      case 0x1B -> (inline)
      case 0x1C -> (inline)
      case 0x1D -> FUN_0067b05a <Efectos visuales y particulas >

[game] 00610840  tabla_salto=18  tamano=1423B  casos=21  rango=0x80000001..0xc00000fd  
          case 0x80000001 -> (inline)
          case 0x80000002 -> (inline)
          case 0x80000003 -> (inline)
          case 0x80000004 -> (inline)
          case 0xC0000006 -> (inline)
          case 0xC0000008 -> (inline)
          case 0xC000001D -> (inline)
          case 0xC0000025 -> (inline)
          case 0xC0000026 -> (inline)
          case 0xC000008C -> (inline)
          case 0xC000008D -> (inline)
          case 0xC000008E -> (inline)
          case 0xC000008F -> (inline)
          case 0xC0000090 -> (inline)
          case 0xC0000091 -> (inline)
          case 0xC0000092 -> (inline)
          case 0xC0000093 -> (inline)
          case 0xC0000094 -> (inline)
          case 0xC0000095 -> (inline)
          case 0xC0000096 -> (inline)
          case 0xC00000FD -> (inline)

[game] 00709f53  tabla_salto=18  tamano=645B  casos=29  rango=0x0..0x1c  
            case 0x0 -> (inline)
            case 0x1 -> (inline)
            case 0x2 -> (inline)
            case 0x3 -> (inline)
            case 0x4 -> (inline)
            case 0x5 -> (inline)
            case 0x6 -> (inline)
            case 0x7 -> (inline)
            case 0x8 -> (inline)
            case 0xD -> (inline)
            case 0x9 -> (inline)
            case 0xA -> (inline)
            case 0xB -> (inline)
            case 0xC -> (inline)
            case 0xE -> (inline)
            case 0xF -> (inline)
            case 0x10 -> (inline)
            case 0x11 -> (inline)
            case 0x12 -> (inline)
            case 0x13 -> (inline)
            case 0x14 -> (inline)
            case 0x15 -> (inline)
            case 0x16 -> (inline)
            case 0x17 -> (inline)
            case 0x18 -> (inline)
            case 0x19 -> (inline)
            case 0x1A -> (inline)
            case 0x1B -> (inline)
            case 0x1C -> (inline)

[game] 006dc600  tabla_salto=18  tamano=1023B  casos=17  rango=0x0..0x12  
      case 0x0 -> (inline)
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0x11 -> (inline)
      case 0x12 -> FUN_0070f9f1 <Render 3D: Direct3D, texturas,>

[game] 006b7268  tabla_salto=17  tamano=3937B  casos=30  rango=0x1..0x800000c  
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
        case 0x8000000 -> (inline)
        case 0x8000001 -> (inline)
        case 0x8000002 -> (inline)
        case 0x8000003 -> (inline)
        case 0x8000004 -> (inline)
        case 0x8000005 -> (inline)
        case 0x8000006 -> (inline)
        case 0x8000007 -> (inline)
        case 0x8000008 -> (inline)
        case 0x8000009 -> (inline)
        case 0x800000A -> (inline)
        case 0x800000B -> (inline)
        case 0x800000C -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> FUN_006b7183 <Render 3D: Direct3D, texturas,>
      case 0xF -> FUN_006b6ca2 <Efectos visuales y particulas >
      case 0x10 -> (inline)
      case 0x11 -> (inline)

[game] 004647e0  tabla_salto=17  tamano=1609B  casos=17  rango=0x6..0x16  
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0xA -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0xB -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0xC -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0xD -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0xE -> FUN_006307f3 <Render 3D: Direct3D, texturas,>
      case 0xF -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0x10 -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0x11 -> FUN_00461d90 <Render 3D: Direct3D, texturas,>
      case 0x12 -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0x13 -> FUN_00461d90 <Render 3D: Direct3D, texturas,>
      case 0x14 -> (inline)
      case 0x15 -> FUN_004637c0 <Infra comun: memoria, hilos, t>
      case 0x16 -> FUN_004dd380 <Sistema: ventana principal, re>

[game] 004f43f0  tabla_salto=17  tamano=3106B  casos=16  rango=0x1..0x11  
                case 0x1 -> (inline)
                case 0x2 -> (inline)
                case 0x3 -> (inline)
                case 0x5 -> (inline)
                case 0x6 -> (inline)
                case 0x7 -> (inline)
                case 0x8 -> (inline)
                case 0x9 -> (inline)
                case 0xA -> (inline)
                case 0xB -> (inline)
                case 0xC -> (inline)
                case 0xD -> (inline)
                case 0xE -> (inline)
                case 0xF -> (inline)
                case 0x10 -> (inline)
                case 0x11 -> FUN_0040fe80 <Render 3D: Direct3D, texturas,>

[game] 004e7390  tabla_salto=17  tamano=185B  casos=16  rango=0x1e..0x64  
      case 0x1E -> (inline)
      case 0x1F -> (inline)
      case 0x20 -> (inline)
      case 0x21 -> (inline)
      case 0x22 -> (inline)
      case 0x23 -> (inline)
      case 0x24 -> (inline)
      case 0x25 -> (inline)
      case 0x26 -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x60 -> (inline)
      case 0x61 -> (inline)
      case 0x62 -> (inline)
      case 0x63 -> (inline)
      case 0x64 -> (inline)

[game] 004e8ec0  tabla_salto=16  tamano=885B  casos=28  rango=0x1..0x75  
      case 0x1 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x1 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x2 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x3 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x4 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x5 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x6 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x7 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x8 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x9 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0xA -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0xB -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0xF -> (inline)
          case 0x10 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x14 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x64 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
          case 0x75 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x2 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x3 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x4 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x5 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x6 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x8 -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0x9 -> (inline)
      case 0xA -> FUN_00420db0 <Render 3D: Direct3D, texturas,>
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> FUN_00420db0 <Render 3D: Direct3D, texturas,>

[game] 004e8250  tabla_salto=16  tamano=142B  casos=36  rango=0x1..0x96  
      case 0x1 -> (inline)
      case 0x2 -> (inline)
      case 0x3 -> (inline)
      case 0x4 -> (inline)
      case 0x5 -> (inline)
      case 0x6 -> (inline)
      case 0x7 -> (inline)
      case 0x8 -> (inline)
      case 0x9 -> (inline)
      case 0xA -> (inline)
      case 0xB -> (inline)
      case 0xC -> (inline)
      case 0xD -> (inline)
      case 0xE -> (inline)
      case 0xF -> (inline)
      case 0x10 -> (inline)
      case 0x1F -> (inline)
      case 0x11 -> (inline)
      case 0x20 -> (inline)
      case 0x12 -> (inline)
      case 0x21 -> (inline)
      case 0x13 -> (inline)
      case 0x22 -> (inline)
      case 0x14 -> (inline)
      case 0x23 -> (inline)
      case 0x15 -> (inline)
      case 0x24 -> (inline)
      case 0x16 -> (inline)
      case 0x17 -> (inline)
      case 0x18 -> (inline)
      case 0x27 -> (inline)
      case 0x28 -> (inline)
      case 0x2A -> (inline)
      case 0x78 -> (inline)
      case 0x79 -> (inline)
      case 0x96 -> (inline)

[game] 005a49e0  tabla_salto=16  tamano=752B  casos=15  rango=0x1d02..0x1d1c  
      case 0x1D02 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D03 -> FUN_005a3fa0 <Render 3D: Direct3D, texturas,>
      case 0x1D05 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D09 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D0B -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D0D -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D0F -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D11 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D13 -> FUN_005a3f50 <Render 3D: Direct3D, texturas,>
      case 0x1D15 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D16 -> FUN_005a3f70 <Render 3D: Direct3D, texturas,>
      case 0x1D17 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D19 -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D1B -> FUN_005f4700 <Render 3D: Direct3D, texturas,>
      case 0x1D1C -> FUN_005a3fa0 <Render 3D: Direct3D, texturas,>

[game] 006c0650  tabla_salto=16  tamano=455B  casos=48  rango=0x1..0xfe  
      case 0x1 -> (inline)
      case 0xD0 -> (inline)
      case 0xD1 -> (inline)
      case 0xD2 -> (inline)
      case 0xD3 -> (inline)
      case 0xD4 -> (inline)
      case 0xD5 -> (inline)
      case 0xD6 -> (inline)
      case 0xD7 -> (inline)
      case 0xC0 -> (inline)
      case 0xC1 -> (inline)
      case 0xC2 -> (inline)
      case 0xC3 -> (inline)
      case 0xC5 -> (inline)
      case 0xC6 -> (inline)
      case 0xC7 -> (inline)
      case 0xC8 -> (inline)
      case 0xCB -> (inline)
      case 0xCD -> (inline)
      case 0xCE -> (inline)
      case 0xCF -> (inline)
      case 0xC4 -> FUN_006bfa20 <Sin clasificar (sin strings/AP>
      case 0xC9 -> FUN_006bf480 <Sin clasificar (sin strings/AP>
      case 0xCA -> (inline)
      case 0xCC -> (inline)
      case 0xDC -> FUN_006c03f0 <Sin clasificar (sin strings/AP>
      case 0xD8 -> FUN_006bf3d0 <Sin clasificar (sin strings/AP>
      case 0xD9 -> (inline)
      case 0xDA -> FUN_006bf760 <Sin clasificar (sin strings/AP>
      case 0xDB -> FUN_006bfcf0 <Sin clasificar (sin strings/AP>
      case 0xDD -> FUN_006bff40 <Sin clasificar (sin strings/AP>
      case 0xE0 -> (inline)
      case 0xE1 -> (inline)
      case 0xE2 -> (inline)
      case 0xE3 -> (inline)
      case 0xE4 -> (inline)
      case 0xE5 -> (inline)
      case 0xE6 -> (inline)
      case 0xE7 -> (inline)
      case 0xE8 -> (inline)
      case 0xE9 -> (inline)
      case 0xEA -> (inline)
      case 0xEB -> (inline)
      case 0xEC -> (inline)
      case 0xED -> (inline)
      case 0xEE -> (inline)
      case 0xEF -> (inline)
      case 0xFE -> FUN_006bf480 <Sin clasificar (sin strings/AP>

[game] 006a2fbe  tabla_salto=16  tamano=2077B  casos=16  rango=0x4..0x13  
            case 0x4 -> (inline)
            case 0x5 -> (inline)
            case 0x6 -> (inline)
            case 0x7 -> (inline)
            case 0x8 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
            case 0x9 -> FUN_0069d6ac <Entrada: teclado, raton, IME>
            case 0xA -> (inline)
            case 0xB -> (inline)
            case 0xC -> (inline)
            case 0xD -> (inline)
            case 0xE -> (inline)
            case 0xF -> (inline)
            case 0x10 -> (inline)
            case 0x11 -> (inline)
            case 0x12 -> (inline)
            case 0x13 -> (inline)

====================================================================================================
7. TABLAS DE PUNTEROS A FUNCIONES (vtables / tablas de handlers)
====================================================================================================

##### ps_game.exe: 26 tablas (>=5 punteros consecutivos a funciones)

[ps_game] tabla en 0055473c  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ec8f0  
    [  3] +0x00C  004ec8c0  
    [  4] +0x010  004ec910  
    [  5] +0x014  004058b0  

[ps_game] tabla en 00554c40  (7 entradas, bloque .rdata)
    [  0] +0x000  004f0f20  
    [  1] +0x004  004f0f30  
    [  2] +0x008  004f0f40  
    [  3] +0x00C  004f0f50  
    [  4] +0x010  004f0f60  
    [  5] +0x014  004f0f70  
    [  6] +0x018  004f0f80  

[ps_game] tabla en 00554da0  (7 entradas, bloque .rdata)
    [  0] +0x000  004f10c0  
    [  1] +0x004  004f10d0  
    [  2] +0x008  004f10e0  
    [  3] +0x00C  004f10f0  
    [  4] +0x010  004f1120  
    [  5] +0x014  004f1100  
    [  6] +0x018  004f1110  

[ps_game] tabla en 00554dc0  (7 entradas, bloque .rdata)
    [  0] +0x000  004f0f20  
    [  1] +0x004  004f0f30  
    [  2] +0x008  004f0f40  
    [  3] +0x00C  004f0f50  
    [  4] +0x010  004f0f60  
    [  5] +0x014  004f0f70  
    [  6] +0x018  004f0f80  

[ps_game] tabla en 00554de0  (7 entradas, bloque .rdata)
    [  0] +0x000  00401210  
    [  1] +0x004  00401220  
    [  2] +0x008  00401230  
    [  3] +0x00C  00401240  
    [  4] +0x010  00401250  
    [  5] +0x014  00401260  
    [  6] +0x018  00401270  

[ps_game] tabla en 00555298  (8 entradas, bloque .rdata)
    [  0] +0x000  004f6520  
    [  1] +0x004  00408b70  
    [  2] +0x008  00408b90  
    [  3] +0x00C  0051abb7  __purecall
    [  4] +0x010  00408ba0  
    [  5] +0x014  0051abb7  __purecall
    [  6] +0x018  0051abb7  __purecall
    [  7] +0x01C  004f60c0  

[ps_game] tabla en 005552c4  (8 entradas, bloque .rdata)
    [  0] +0x000  004f6520  
    [  1] +0x004  00408b70  
    [  2] +0x008  00408b90  
    [  3] +0x00C  004f6200  
    [  4] +0x010  00408ba0  
    [  5] +0x014  004f5a50  
    [  6] +0x018  004f61f0  
    [  7] +0x01C  00408be0  

[ps_game] tabla en 005552e8  (9 entradas, bloque .rdata)
    [  0] +0x000  004f68a0  
    [  1] +0x004  0051abb7  __purecall
    [  2] +0x008  0051abb7  __purecall
    [  3] +0x00C  004f5a60  
    [  4] +0x010  004f5a80  
    [  5] +0x014  00408b50  
    [  6] +0x018  00408b60  
    [  7] +0x01C  0051abb7  __purecall
    [  8] +0x020  0051abb7  __purecall

[ps_game] tabla en 0055565c  (7 entradas, bloque .rdata)
    [  0] +0x000  004fbbd0  
    [  1] +0x004  004fbb30  
    [  2] +0x008  004fbb40  
    [  3] +0x00C  0051abb7  __purecall
    [  4] +0x010  0051abb7  __purecall
    [  5] +0x014  00408b50  
    [  6] +0x018  00408b60  

[ps_game] tabla en 0056eec0  (7 entradas, bloque .rdata)
    [  0] +0x000  0051abb7  __purecall
    [  1] +0x004  0051abb7  __purecall
    [  2] +0x008  0051abb7  __purecall
    [  3] +0x00C  0051abb7  __purecall
    [  4] +0x010  0051abb7  __purecall
    [  5] +0x014  004010b0  
    [  6] +0x018  004010c0  

[ps_game] tabla en 0056ef00  (7 entradas, bloque .rdata)
    [  0] +0x000  00401210  
    [  1] +0x004  00401220  
    [  2] +0x008  00401230  
    [  3] +0x00C  00401240  
    [  4] +0x010  00401250  
    [  5] +0x014  00401260  
    [  6] +0x018  00401270  

[ps_game] tabla en 0056ef20  (7 entradas, bloque .rdata)
    [  0] +0x000  00402770  
    [  1] +0x004  004027c0  
    [  2] +0x008  00402820  
    [  3] +0x00C  00402850  
    [  4] +0x010  00402240  
    [  5] +0x014  004029c0  
    [  6] +0x018  004010c0  

[ps_game] tabla en 0056f288  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f2a4  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f2c0  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f2dc  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f2fc  (5 entradas, bloque .rdata)
    [  0] +0x000  004058a0  
    [  1] +0x004  004ecec0  
    [  2] +0x008  004eceb0  
    [  3] +0x00C  004eced0  
    [  4] +0x010  004058b0  

[ps_game] tabla en 0056f314  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ec8f0  
    [  3] +0x00C  004ec8c0  
    [  4] +0x010  004ec910  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f330  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ec8f0  
    [  3] +0x00C  004ec8c0  
    [  4] +0x010  004ec910  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f34c  (6 entradas, bloque .rdata)
    [  0] +0x000  00406820  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ec8f0  
    [  3] +0x00C  004ec8c0  
    [  4] +0x010  004ec910  
    [  5] +0x014  004058b0  

[ps_game] tabla en 0056f3cc  (6 entradas, bloque .rdata)
    [  0] +0x000  00406960  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 00570d44  (9 entradas, bloque .rdata)
    [  0] +0x000  00408e40  
    [  1] +0x004  00408ef0  
    [  2] +0x008  00408f50  
    [  3] +0x00C  004f5a60  
    [  4] +0x010  004f5a80  
    [  5] +0x014  00408b50  
    [  6] +0x018  00408b60  
    [  7] +0x01C  00408fb0  
    [  8] +0x020  00408fa0  

[ps_game] tabla en 00570d6c  (8 entradas, bloque .rdata)
    [  0] +0x000  004f6520  
    [  1] +0x004  00408b70  
    [  2] +0x008  00408b90  
    [  3] +0x00C  00409460  
    [  4] +0x010  00408ba0  
    [  5] +0x014  004f5a50  
    [  6] +0x018  004090c0  
    [  7] +0x01C  00408be0  

[ps_game] tabla en 00571a8c  (6 entradas, bloque .rdata)
    [  0] +0x000  00405890  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  004058b0  

[ps_game] tabla en 00571aa8  (6 entradas, bloque .rdata)
    [  0] +0x000  004748e0  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ecec0  
    [  3] +0x00C  004eceb0  
    [  4] +0x010  004eced0  
    [  5] +0x014  00474820  

[ps_game] tabla en 00573630  (6 entradas, bloque .rdata)
    [  0] +0x000  004e1230  
    [  1] +0x004  004058a0  
    [  2] +0x008  004ec8f0  
    [  3] +0x00C  004ec8c0  
    [  4] +0x010  004ec910  
    [  5] +0x014  004058b0  

##### game.exe: 0 tablas (>=5 punteros consecutivos a funciones)

====================================================================================================
8. FORMATOS DE ARCHIVO Y RECURSOS DEL CLIENTE (game.exe)
====================================================================================================
Para cada extension: cuantas rutas de ejemplo hay en el exe y que funciones las referencian (las que cargan/usan ese formato). Estas direcciones son el punto de partida para implementar el cargador en el port.

.tga  (553 rutas en el exe)
    ejemplos: Btalk1_close_button_3.tga | @?invasionUI_Icon.tga | invasionUI_Insignia.tga | invasionUI_Background.tga | game_grade2.tga | game_grade.tga
    funciones que las referencian (direccion x veces): 00472b70x99, 0051d080x24, 00493340x22, 00514f50x18, 004de480x14, 004ae680x13, 0044f280x13, 00478a30x13, 004d79e0x11, 004daff0x9(gsFileUtil::FileLength), 0051f3d0x8, 0049b620x8

.wav  (273 rutas en el exe)
    ejemplos: ui_window.wav | ui_button001.wav | ef_dmg_transf01.wav | run_baslk-roar01.wav | run_pumav-roar01.wav | run_horse-roar01.wav
    funciones que las referencian (direccion x veces): 0056d630x86, 0056de20x36, 0042ba00x35, 004e8440x25, 0045ad20x15(CWorldMgr::LoadWorld), 005aa620x9, 0041abc0x7, 0041cad0x7, 0049b620x7, 0041a6f0x4, 00434200x4, 0042fb80x3

.eft  (258 rutas en el exe)
    ejemplos: Duel.EFT | Guild.EFT | RevengeMark_Loop_08.EFT | RevengeMark_Loop_07.EFT | RevengeMark_Loop_06.EFT | RevengeMark_Loop_05.EFT
    funciones que las referencian (direccion x veces): 0042ba00x242, 00431550x7, 004296a0x2, 00433660x1, 00432d20x1, 004321d0x1, 00432790x1, 00431c40x1, 004344c0x1, 0045ad20x1(CWorldMgr::LoadWorld), 0049b620x1

.mlt  (112 rutas en el exe)
    ejemplos: viwm_helmet.MLT | viwr_helmet.MLT | vimm_helmet.MLT | vimr_helmet.MLT | dewr_helmet.MLT | dewf_helmet.MLT
    funciones que las referencian (direccion x veces): 00585fc0x112

.dds  (25 rutas en el exe)
    ejemplos: Data/Item/DDS/arrow.DDS | data/item/dds/gold.DDS | data/item/dds/drop_item003.DDS | data/item/dds/drop_item002.DDS | data/item/dds/drop_item001.DDS | Data/Item/DDS/reflection.dds
    funciones que las referencian (direccion x veces): 004b4c00x15, 0042f6e0x4, 005dab30x2, 0040e800x1, 0042f780x1, 0044f280x1

.bmp  (19 rutas en el exe)
    ejemplos: saigong_logo.bmp | Jp_logo.bmp | nivallogo.bmp | Ph_logo.bmp | ChinaLogo2.bmp | advice.bmp
    funciones que las referencian (direccion x veces): 0044f280x4, 00433660x3, 0045ad20x3(CWorldMgr::LoadWorld), 00431c40x1, 004321d0x1, 00432790x1, 00432d20x1, 004344c0x1, 0045d940x1, 004f7660x1, 00522fc0x1, 0057aeb0x1

.mon  (17 rutas en el exe)
    ejemplos: Vehicle_De_01.MON | Vehicle_Vi_01.MON | vehicle_El_01.MON | Vehicle_Hu_01.MON | Npc.MON | Wing.MON
    funciones que las referencian (direccion x veces): 0049b620x7, 0042ba00x5, 00431550x2

.itm  (17 rutas en el exe)
    ejemplos: 34.ITM | 19.ITM | 15.ITM | 14.ITM | 13.ITM | 12.ITM
    funciones que las referencian (direccion x veces): 00431550x17

.alt  (16 rutas en el exe)
    ejemplos: viwm_action.ALT | viwr_action.ALT | vimm_action.ALT | vimr_action.ALT | dewr_action.ALT | dewf_action.ALT
    funciones que las referencian (direccion x veces): 0044fa50x16(CWorldMgr::LoadCharacterData), 00584890x16, 00584a30x16

.pc  (16 rutas en el exe)
    ejemplos: %d_viwm.pc | %d_viwr.pc | %d_vimm.pc | %d_vimr.pc | %d_dewr.pc | %d_dewf.pc
    funciones que las referencian (direccion x veces): 005bd440x16

.3dc  (16 rutas en el exe)
    ejemplos: data/character/vile/3dc/viwm_shadow.3DC | data/character/vile/3dc/viwr_shadow.3DC | data/character/vile/3dc/vimm_shadow.3DC | data/character/vile/3dc/vimr_shadow.3DC | data/character/deatheater/3dc/dewr_shadow.3DC | data/character/deatheater/3dc/dewf_shadow.3DC
    funciones que las referencian (direccion x veces): 0057aff0x16, 00579ce0x16

.jpg  (13 rutas en el exe)
    ejemplos: flare0.jpg | loading64.jpg | loading.jpg | random_loading%02d.jpg | %s000%d.JPG | %s00%d.JPG
    funciones que las referencian (direccion x veces): 00574f90x8, 004cfcf0x3, 004c3d30x1, 004bdca0x1, 00500430x1, 004c07d0x1

.xml  (9 rutas en el exe)
    ejemplos: Can not find WingPosition.xml | data/ExcelXml/WingPosition.xml | data/ExcelXml/ItemAddOptionData.xml | data/ExcelXml/YMWaterShaderParams.xml | Can not find ChaoticsquareType.xml | data/ExcelXml/ChaoticsquareType.xml
    funciones que las referencian (direccion x veces): 0055e490x2, 005616d0x2, 0055e740x1, 00560f30x1, 00562640x1, 005638a0x1

.txt  (8 rutas en el exe)
    ejemplos: data/filter.txt | sysmsg-uni.txt Read Failed!!! | sysmsg-uni.txt Not Found!!! | data/sysmsg-uni.txt | tip.txt | DATA\\world\\%d.txt
    funciones que las referencian (direccion x veces): 004227b0x3, 0040b8d0x1, 004319b0x1, 0045ad20x1(CWorldMgr::LoadWorld), 00741560x1

.3do  (6 rutas en el exe)
    ejemplos: Data/Item/3DO/arrow.3DO | data/item/3do/gold.3DO | data/item/3do/drop_item003.3DO | data/item/3do/drop_item002.3DO | data/item/3do/drop_item001.3DO | data/sky/sky.3do
    funciones que las referencian (direccion x veces): 0042f6e0x4, 0040e800x1, 0057e2e0x1

.wld  (6 rutas en el exe)
    ejemplos: login.wld | %d.wld | select_A.wld | select_B.wld | data/world/%d.wld | login3.wld
    funciones que las referencian (direccion x veces): 00475030x2, 0045d940x1, 004d8700x1, 007aa000x1

.smod  (6 rutas en el exe)
    ejemplos: B5_FlyStone_02.SMOD | B5_FlyStone_02.SMOD | Logineffect_smoke01a.SMOD | login_effect_acrossup.SMOD | DUN_LOGIN_N.SMOD | login_effect_back01a.SMOD
    funciones que las referencian (direccion x veces): 007a9e62x1

.cfg  (5 rutas en el exe)
    ejemplos: data/Config.cfg | data/Dungeon_MiniMap.cfg | data/WorldMap.cfg | data/AutoStat_Mode.cfg | gsConfig.cfg
    funciones que las referencian (direccion x veces): 004daff0x2(gsFileUtil::FileLength), 0040ab40x1, 0052ceb0x1, 0060aeb0x1(gsCommonSDM::Init)

.ini  (3 rutas en el exe)
    ejemplos: CONFIG.INI | Version.ini | data/PRU.ini
    funciones que las referencian (direccion x veces): 0040b8d0x2, 00409010x1, 004e3190x1

.dat  (3 rutas en el exe)
    ejemplos: data/cloak/emblem/emblemfront.dat | data/cloak/emblem/emblemback.dat | data/cloak/emblem/emblemlist.dat
    funciones que las referencian (direccion x veces): 0058cde0x3

.saf  (1 rutas en el exe)
    ejemplos: data.saf
    funciones que las referencian (direccion x veces): 005d2b90x1, 005c5a40x1(SFile::Open), 0040d6b0x1, 005c8c20x1

.sah  (1 rutas en el exe)
    ejemplos: data.sah
    funciones que las referencian (direccion x veces): 0040e270x1

====================================================================================================
9. DUELOS, MUERTES Y PVP (lo comprobado en pruebas reales, dic-2026)
====================================================================================================
Fuente: analisis de ps_game.exe y pruebas con dos moviles. Detalle completo y cronologia en GUIA_MUERTES_Y_DUELOS_PS_GAME.md y FIX_COMBATE_DUELOS_ShaiyaJeClan.md.
Opcodes de duelo reales de ps_game (familia 0x24xx): 0x2401 invitar | 0x2402 responder (1=aceptar, 0=rechazar; el servidor contesta code 0/2/4 = rechazo) |
 0x2403 cuenta atras 5 s | 0x2405 resultado | 0x2406 cancelar | 0x2407 ventana de apuesta | 0x2408 duelo (code 0 llega justo antes de 0x2403: NO es aborto;
 otros codigos si cancelan) | 0x2409 "listo" (los DOS jugadores deben enviarlo) | 0x240A-0x240C apuestas de objetos/oro (sin implementar en el port).
Los opcodes 0x021C-0x0220 NO son duelo (son montura/acompanante).
Reglas del servidor: mismo bando (o distinto solo en mapas 39 y 40); sin trade abierto; invitacion caduca a 10 s.
Contadores: matar a otro jugador suma Kill al atacante y Death al muerto; en duelo suma Victoria/Derrota (campos propios). Muertes por mob NO suman a Death (solo registro 0x301).
Sin confirmar: que se guarden en la BD; significado del code=2 de 0x2402 tras un duelo no cerrado (hipotesis: personaje aun "en duelo" en el servidor).

====================================================================================================
10. GUIA DE IMPLEMENTACION PASO A PASO EN EL PORT
====================================================================================================
Orden recomendado (cada paso: que implementar -> donde mirar en este documento -> como verificarlo):
 PASO 1  Conexion y login      -> seccion 5: login/incoming/A100, A200; game/incoming/0100.h (lista de personajes, crear/borrar/entrar al mundo 0x102-0x104);
                                  cliente: funciones de la seccion 4 "Red"; verificar: entrar al mundo con una cuenta real (ya funciona en el port web/app).
 PASO 2  Mundo y movimiento    -> game/incoming/0500.h (movimiento) y outgoing/0500.h (personajes cercanos); servidor: subsistema "Mundo" y "Usuarios (CUser)".
 PASO 3  Mapas y escenarios    -> seccion 8: .WLD (mapas), .SMOD (modelos de escenario), .DDS/.TGA (texturas); funciones que los cargan: ver tabla de extensiones.
 PASO 4  Personajes y equipo   -> seccion 8: .3DC/.PC/.MLT/.ALT/.ITM; paquetes 0x0100/0x0300 (apariencia, equipo); estructuras CUser/CItem del ANEXO_C.
 PASO 5  Combate               -> outgoing/0500 (ataques, daño); servidor: subsistema "Combate"; contadores en seccion 9.
 PASO 6  Skills y buffs        -> game/incoming/0500.h (skills) y estructuras SkillInfo/UserSkill del ANEXO_C.
 PASO 7  Items, tienda, banco  -> game/incoming/0800/0900; subsistema "Items, drops, tienda, mercado"; estructuras ItemInfo/CItem.
 PASO 8  NPC, quests           -> game/incoming/0500+0600+0700; QuestInfo.h; subsistema "Quests y NPC".
 PASO 9  Grupos, gremios       -> incoming/0200 (grupo 0x0Bxx), CParty/CGuild del ANEXO_C.
 PASO 10 Chat y comandos GM    -> outgoing/0200 (chat); GM 0xF7xx (seccion 6: FUN_00480d20 en ps_game).
 PASO 11 PvP y duelo           -> seccion 9 (ya implementado: 0x2401-0x2409 en shaiyaClient.ts; falta verificar 0x2405 y apuestas).
 PASO 12 Audio y efectos       -> seccion 8: .WAV, .EFT; subsistemas "Audio" y "Efectos".
 PASO 13 Interfaz              -> subsistema "Interfaz de usuario" y texturas .TGA de ui.
Regla de oro: antes de implementar un paquete, comprobar el campo exacto con una captura real o con el descompilado de su handler (anexo D) - el repo es de Episodio 6 y tu servidor tiene parches propios.

====================================================================================================
11. LO QUE NO ESTA VERIFICADO
====================================================================================================
- No se ha descompilado ni documentado linea a linea cada una de las ~17.800 funciones: se entrega catalogo completo con offsets y clasificacion automatica.
- La clasificacion "propagado" puede equivocarse en funciones de libreria (CRT/STL/ATL) mezcladas con codigo del juego.
- Los paquetes de la seccion 5 son los del repo Episodio 6; los marcados con [ps_game:...] estan confirmados como case en tu binario, el resto no.
- game.exe esta protegido (Themida/Oreans/NPS): las tablas de punteros y parte del codigo real pueden no verse en el estado desempaquetado del proyecto Ghidra.
- Offsets de estructuras del ANEXO_C: los de CUser/CMob/CItem vienen del repo (clientes Ep6); verificar con el binario antes de depender de un offset concreto.
