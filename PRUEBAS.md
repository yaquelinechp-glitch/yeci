# Plan de pruebas — aconso Partner Academy (demo)

- **Versión:** demo `ef0c826` (o el build que estés probando)
- **Entorno:** https://yeci-386i.onrender.com (o local en http://localhost:5173)
- **Objetivo:** validar la demo antes de mostrarla, sin depender de archivos de video locales.

## 1. Alcance

Se cubren: acceso y sesión, panel de administración, panel de partner, constructor de
cursos, reproducción de video por URL (YouTube/Vimeo), quizzes, checkpoints y
comportamiento responsive.

**Fuera de alcance:** carga de archivos pesados, envío de emails, pagos, integración
real con Google y pruebas de seguridad ofensivas.

## 2. Datos de acceso

| Perfil | Email | Contraseña |
| --- | --- | --- |
| Administrador | `admin@aconso.com` | `admin123` |
| Partner Hanseatic | `l.brandt@hanseatic-hr.de` | `admin123` |
| Partner Alpenblick | `m.kessler@alpenblick-consulting.ch` | `admin123` |

En `/login` también funcionan los **botones de acceso demo** (un clic).

## 3. Datos de prueba (URLs de video)

Usar estos enlaces en el constructor de cursos. No requieren subir archivos.

| Caso | URL |
| --- | --- |
| YouTube estándar | `https://www.youtube.com/watch?v=aqz-KE-bpKQ` |
| YouTube corto | `https://youtu.be/aqz-KE-bpKQ` |
| YouTube con inicio | `https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=30` |
| YouTube embed | `https://www.youtube.com/embed/aqz-KE-bpKQ` |
| Vimeo | `https://vimeo.com/76979871` |
| URL no-video (fallback iframe) | `https://example.com/` |
| URL vacía | (dejar el campo vacío) |

> `aqz-KE-bpKQ` es Big Buck Bunny (Creative Commons) y permite embebido.
> Si YouTube muestra “Video unavailable”, prueba otro video que permita embed.

## 4. Nota sobre los videos de la demo

Los cursos de ejemplo usan **URLs públicas de YouTube**, así que no dependen de
archivos locales ni de la carpeta `uploads/` (excluida del ZIP).

- Hace falta conexión a internet para reproducirlos.
- Si un video muestra “Video unavailable”, prueba otro que permita embed.
- Para probar el flujo completo, crea un curso nuevo con una URL de la tabla anterior.
- Los casos marcados “sin video” no dependen de archivos ni de internet.

## 5. Casos de prueba

### A. Acceso y sesión

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| A1 | Login demo admin | Abrir `/login` → clic en el botón demo de administrador | Entra a `/admin` sin escribir credenciales. |
| A2 | Login demo partner | Clic en el botón demo de Hanseatic | Entra a `/partner` con datos del partner. |
| A3 | Login demo Alpenblick | Clic en el botón demo de Alpenblick | Entra a `/partner` con el partner correcto. |
| A4 | Login manual correcto | Escribir `admin@aconso.com` / `admin123` → enviar | Entra a `/admin`. |
| A5 | Login con contraseña incorrecta | Email válido + contraseña errónea → enviar | Muestra error, no navega y no crea sesión. |
| A6 | Ruta protegida sin sesión (admin) | Cerrar sesión → abrir `/admin` directo | Redirige a `/login`. |
| A7 | Ruta protegida sin sesión (partner) | Cerrar sesión → abrir `/partner` directo | Redirige a `/login`. |
| A8 | Cerrar sesión | Estando dentro → menú de usuario → cerrar sesión | Vuelve al inicio/login y las rutas protegidas quedan bloqueadas. |
| A9 | Login responsive | Abrir `/login` a 320, 360 y 390 px de ancho | Sin scroll horizontal; la tarjeta se ve completa; los emails largos se recortan con “…”. |
| A10 | Cambio de idioma | Cambiar ES → EN → DE en el login | Los textos cambian sin recargar y sin romper el layout. |

### B. Panel de administración (sin video)

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| B1 | Dashboard admin | Entrar a `/admin` | Cargan métricas y gráficos; sin errores en consola. |
| B2 | Listado de partners | Ir a `/admin/partners` | Se listan partners; búsqueda/filtros responden. |
| B3 | Detalle de partner | Abrir un partner del listado | Se ve su información, estado y datos de contacto. |
| B4 | Pipeline admin | Ir a `/admin/pipeline` → crear oportunidad → cambiar etapa | La oportunidad se crea y persiste al recargar. |
| B5 | Reportes | Ir a `/admin/reports` | Cargan tablas/gráficos y los filtros no rompen la vista. |
| B6 | Exportar costos | Ir a `/admin/cost-export` → generar exportación | Se descarga un archivo Excel válido. |
| B7 | Conflictos | Ir a `/admin/conflicts` → revisar un conflicto | Se puede ver el detalle y resolver/marcar. |
| B8 | Seguridad | Ir a `/admin/security` | Se ven intentos de login y usuarios; sin datos sensibles en claro. |
| B9 | Reporte LMS | Ir a `/admin/lms-report` | Carga el progreso de capacitación sin errores. |
| B10 | Notificación masiva | Header → campana → enviar anuncio | El anuncio se crea y aparece para los partners. |

### C. Panel de partner (sin video)

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| C1 | Dashboard partner | Entrar a `/partner` | Cargan métricas con el estilo del panel admin. |
| C2 | Pipeline partner | Ir a `/partner/pipeline` → crear/mover una oportunidad | Se guarda y se refleja al recargar. |
| C3 | Comisiones | Ir a `/partner/commissions` | Se listan comisiones y totales coherentes. |
| C4 | Usuarios del partner | Ir a `/partner/users` → invitar/crear usuario | El usuario aparece en la lista con estado correcto. |
| C5 | Conflictos | Ir a `/partner/conflicts` → registrar un conflicto | Se crea y queda visible para el partner. |
| C6 | Notificaciones | Ir a `/partner/notifications` → abrir una → marcar todas | El contador baja y el estado “leído” persiste. |
| C7 | Capacitación | Ir a `/partner/training` | Carga el resumen LMS y el onboarding sin errores. |

### D. Constructor de cursos con YouTube (sin archivos)

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| D1 | Crear curso | Admin → Cursos → crear curso → completar título, descripción, categoría, nivel y track → guardar | El curso aparece en el listado como borrador/publicado. |
| D2 | Agregar video por URL | Abrir el curso → fase 1, día 1 → pegar `https://www.youtube.com/watch?v=aqz-KE-bpKQ` → agregar | El video aparece en la lista con miniatura de YouTube. |
| D3 | URL corta | Agregar `https://youtu.be/aqz-KE-bpKQ` | Se reconoce como YouTube y reproduce. |
| D4 | URL con inicio | Agregar `https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=30` → reproducir | El player inicia aproximadamente en 0:30. |
| D5 | URL embed | Agregar `https://www.youtube.com/embed/aqz-KE-bpKQ` | Se reproduce sin error. |
| D6 | Vimeo | Agregar `https://vimeo.com/76979871` | Se reconoce como Vimeo y reproduce. |
| D7 | URL no-video | Agregar `https://example.com/` | No rompe la app; se muestra como iframe/fallback. |
| D8 | URL vacía | Dejar el campo vacío y pulsar agregar | El botón está deshabilitado o no agrega nada. |
| D9 | Quiz del video | Seleccionar el video de YouTube → pestaña Quiz → crear 3 preguntas (única, múltiple, V/F) → guardar | Las preguntas quedan guardadas y se cuentan en la pestaña. |
| D10 | Checkpoints | En el video → crear un checkpoint con pregunta y tiempo → guardar | El checkpoint aparece en la lista y se reproduce en el player. |

### E. Capacitación del partner con YouTube

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| E1 | Asignar curso | Admin → Cursos → asignar el curso nuevo al partner Hanseatic | El partner ve el curso asignado en `/partner/courses`. |
| E2 | Reproducir video | Partner → Cursos → abrir el curso → reproducir el video de YouTube | El video carga y avanza el progreso. |
| E3 | Completar video | Ver el video hasta el final (o marcarlo como completado si la UI lo permite) | El progreso del curso aumenta y persiste al recargar. |
| E4 | Responder quiz | Abrir el quiz del video → responder → enviar | Muestra puntaje y aprueba/reprueba según `pass_mark`. |
| E5 | Checkpoint interactivo | Reproducir hasta el checkpoint → responder | Pausa/reanuda según corresponda y registra la respuesta. |
| E6 | Certificado | Completar el curso → descargar certificado (si está disponible) | Se genera/descarga el certificado sin error. |

### F. Regresión y móvil

| ID | Caso | Pasos | Resultado esperado |
| --- | --- | --- | --- |
| F1 | Sidebar desktop | Abrir `/admin` a ≥1024 px | El sidebar se ajusta al texto, sin espacio vacío excesivo y con links distribuidos. |
| F2 | Sidebar móvil | Abrir `/partner` a <1024 px → abrir menú | El menú se abre/cierra y no tapa el contenido de forma permanente. |
| F3 | Tablas y kanban en móvil | `/admin/pipeline` y `/admin/partners` a 360 px | Las tablas hacen scroll horizontal; el kanban no desborda la pantalla. |
| F4 | Sin errores de assets | Abrir la demo y revisar consola/Network | Sin 404 de JS/CSS ni errores de React. |
| F5 | Título de pestaña | Abrir cualquier ruta | La pestaña dice “aconso Partner Academy”. |
| F6 | Persistencia | Crear un dato, recargar y volver a entrar | El dato sigue ahí (sesión y base de datos). |

## 6. Plantilla de registro

| Campo | Valor |
| --- | --- |
| ID | |
| Fecha / hora | |
| Entorno | |
| Navegador / ancho | |
| Resultado | OK / Falla |
| Evidencia | captura o video |
| Notas | |

## 7. Criterios de salida

- Todos los casos A, B y C en OK.
- Al menos D1–D9 y E1–E4 en OK (los flujos con YouTube).
- Ningún error bloqueante en consola.
- Sin scroll horizontal en login a 320 px.
- Los datos persisten tras recargar.
