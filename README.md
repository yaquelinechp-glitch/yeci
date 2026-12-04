# aconso Partner Academy — Demo

Portal de capacitación y gestión de partners para **aconso**, desarrollado como
**prototipo funcional de demostración**.

> ⚠️ **Esto es una demo, no un sistema en producción.** No debe usarse todavía con
> datos reales de partners, clientes o empleados.

## Demo en línea

- URL: https://yeci-386i.onrender.com
- Plan free de Render: la primera carga puede tardar hasta ~50 s si la instancia
  estaba dormida.

## Acceso de prueba

En la pantalla de login hay **botones de acceso demo**: un clic inicia sesión
directamente, sin escribir credenciales.

| Perfil | Email | Contraseña |
| --- | --- | --- |
| Administrador | `admin@aconso.com` | `admin123` |
| Partner (Hanseatic) | `l.brandt@hanseatic-hr.de` | `admin123` |
| Partner (Alpenblick) | `m.kessler@alpenblick-consulting.ch` | `admin123` |

Todas las cuentas usan la misma contraseña demo. Son cuentas ficticias.

## Qué incluye

**Panel de administración**
- Dashboard con métricas, pipeline y progreso de capacitación.
- Partners, pipeline de oportunidades, cursos y analítica de cursos.
- Reportes, exportación de costos, conflictos y reporte LMS.
- Seguridad y gestión de usuarios.

**Panel de partner**
- Dashboard con el mismo estilo visual del panel admin.
- Pipeline, cursos, capacitación y comisiones.
- Usuarios del partner, conflictos y notificaciones.

**General**
- Landing pública, login y registro.
- Interfaz responsive (probada en anchos de 320 a 390 px).
- Español / inglés / alemán (i18n).

## Stack

- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router, Zustand, i18next.
- **Backend:** Django 6, Django REST Framework, SimpleJWT, PostgreSQL.
- **Despliegue:** Render (`render.yaml`), build del frontend servido por Django.

## Ejecutar en local

Requisitos:
- **Python 3.12+** (probado con 3.14).
- **Node.js 22 LTS o superior** (probado con 24 y 25).
- Conexión a internet para los videos de demo (YouTube).

```bash
# Backend
cd backend
python -m venv ../venv

# Windows
../venv/Scripts/pip install -r requirements.txt
../venv/Scripts/python manage.py migrate
../venv/Scripts/python manage.py seed_data
../venv/Scripts/python manage.py runserver 8000

# macOS / Linux
../venv/bin/pip install -r requirements.txt
../venv/bin/python manage.py migrate
../venv/bin/python manage.py seed_data
../venv/bin/python manage.py runserver 8000
```

```bash
# Frontend (otra terminal)
cd frontend
npm ci          # instala exactamente las versiones del package-lock
npm run dev
```

Abrir http://localhost:5173. El frontend redirige `/api` y `/uploads` a
`localhost:8000`.

Si el puerto 8000 está ocupado, usa `python manage.py runserver 8001` y cambia el
proxy en `frontend/vite.config.ts`. Si el 5173 está ocupado, Vite elige el
siguiente puerto automáticamente.

### Videos de la demo

Los cursos de ejemplo usan **URLs públicas de YouTube**, no archivos locales. No
hace falta descargar ni subir videos para probar la reproducción. Si no hay
internet, el player mostrará un error; el resto de la app funciona igual.

### Solución de problemas

- **`npm warn reify invalid or damaged lockfile detected`**: es un aviso de npm 11
  con este `package-lock.json`. El install continúa y termina bien. Si molesta,
  usa `npm install` en lugar de `npm ci`.
- **Aviso de chunk > 500 kB al compilar**: es normal en esta demo (React + varias
  librerías). No impide el build.
- **`{"detail": "Frontend not built"}` (503)**: estás ejecutando solo Django sin
  compilar el frontend. Usa `npm run dev` en otra terminal, o compila con
  `npm run build:prod`.
- **Puerto ocupado**: cambia el puerto de Django (`runserver 8001`) y ajusta el
  proxy en `frontend/vite.config.ts`, o deja que Vite elija otro puerto.
- **Un video no carga**: verifica la conexión a internet y que el video permita
  embed. Los cursos de demo usan YouTube.

## Limitaciones conocidas

1. **Credenciales demo compartidas**: `admin123` para todas las cuentas. No usar
   con datos reales.
2. **Datos ficticios**: la base solo contiene partners y cursos de ejemplo.
3. **Uploads efímeros**: los archivos nuevos que se suban a `backend/uploads/` se
   pierden en cada deploy o reinicio de Render. Falta migrar a almacenamiento
   persistente (S3, R2 o similar).
4. **Postgres free de Render**: el plan gratuito caduca a los 30 días. Antes de
   eso hay que pasar a un plan pago o usar Neon/Supabase.
5. **Build**: el deploy usa `npm run build:prod` (Vite). `npm run build` incluye
   `tsc` y todavía reporta errores de tipos que no afectan al bundle.
6. **Seguridad pendiente**: verificar la firma del login con Google, poner
   `IsAuthenticated` por defecto en la API, proteger `/uploads/`, restringir CORS
   y activar cookies seguras/HSTS antes de cualquier uso real.

## Uso y alcance

- El código es de autoría del desarrollador y se entrega para **evaluación
  interna**. No incluye garantía ni soporte.
- La marca, el nombre y el material de **aconso** pertenecen a aconso. Esta demo
  no debe publicarse ni promocionarse sin su autorización.
- **No cargar datos personales reales** (partners, clientes, empleados) hasta
  definir hosting, seguridad, backups y cumplimiento de protección de datos
  (GDPR, dado que aconso opera en Alemania/Suiza).

## Próximos pasos sugeridos

1. Revisar la demo y priorizar qué módulos son realmente necesarios.
2. Definir si se usará con datos reales: ahí entran hosting, seguridad y GDPR.
3. Acordar por escrito alcance, autoría, licencia y soporte antes de invertir más
   tiempo.
4. Reemplazar las credenciales demo y los datos ficticios por un entorno real
   controlado.
