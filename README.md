# UFC Manager · Frontend

Aplicación web para gestionar luchadores y sus peleas. Es el cliente de una API REST (Node + Express + MongoDB) y se encarga de la autenticación, la navegación y la interfaz.

## Tecnologías

| Tecnología | Uso |
|---|---|
| [React 19](https://react.dev) + TypeScript | Interfaz y tipado |
| [Vite](https://vite.dev) | Servidor de desarrollo y empaquetado |
| [React Router](https://reactrouter.com) | Navegación y rutas protegidas |
| [Emotion](https://emotion.sh) | Estilos (`styled` + tema global) |
| ESLint | Análisis estático del código |

## Funcionalidades

- **Autenticación con JWT**: inicio de sesión con validación en el cliente y errores por campo devueltos por el servidor. El token se guarda en `localStorage` y la sesión se restaura al recargar la página.
- **Rutas protegidas**: sin sesión se redirige a `/login`, y tras entrar se vuelve a la página solicitada.
- **Inicio**: contadores de luchadores registrados, en activo y creados por el usuario.
- **Luchadores**: listado con búsqueda por nombre o apodo (con *debounce*), paginación, alta, edición y borrado con confirmación.
- **Peleas**: selección de luchador (guardada en la URL como `?luchador=id`), récord, tabla de peleas con filtro por rival, y alta, edición y borrado solo para administradores.
- **Perfil**: datos del usuario y número de luchadores que ha creado.
- **Permisos por rol**:
  - Un usuario solo puede editar o borrar los luchadores que ha creado.
  - Un administrador puede gestionar todos los luchadores y las peleas.
  - La interfaz oculta las acciones no permitidas, pero la validación real se hace en el backend.
- **Página 404** para rutas inexistentes.
- **Gestión de errores**: mensaje claro si no hay conexión con el servidor, botón de reintento y cierre de sesión automático ante un 401.

## Requisitos

- [Node.js](https://nodejs.org) 20.19 o superior
- npm
- El **backend** en marcha (ver [Conexión con el backend](#conexión-con-el-backend))

## Instalación

```bash
npm install
cp .env.example .env     # en Windows: copy .env.example .env
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Variables de entorno

| Variable | Obligatoria | Por defecto | Descripción |
|---|---|---|---|
| `VITE_API_URL` | No | `http://localhost:3000` | URL base del backend, sin barra final |

Ejemplo de `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

Notas:

- Vite solo expone al navegador las variables con prefijo `VITE_`.
- Hay que **reiniciar** `npm run dev` después de cambiar el `.env`.
- Todo lo que empiece por `VITE_` acaba en el código público del navegador: **nunca pongas secretos ahí**.
- El archivo `.env` no debe subirse al repositorio. Añádelo al `.gitignore`.

## Conexión con el backend

El frontend necesita que el backend esté funcionando y que acepte su origen por CORS.

### 1. Arrancar el backend

En la carpeta del backend, crea un `.env` con estas variables (usa tus propios valores):

| Variable | Descripción |
|---|---|
| `MONGO_URI` | Cadena de conexión a MongoDB |
| `JWT_SECRET` | Clave para firmar tokens (mínimo 32 caracteres) |
| `JWT_EXPIRES_IN` | Caducidad del token (por defecto `1h`) |
| `PORT` | Puerto del servidor (por defecto `3000`) |
| `CORS_ORIGINS` | Orígenes permitidos en producción, separados por comas |
| `NODE_ENV` | `development` o `production` |

Después:

```bash
npm install
npm run seed     # opcional: carga datos de prueba
npm run dev      # arranca el servidor
```

Debe aparecer `Servidor iniciado en http://localhost:3000`.

### 2. Apuntar el frontend al backend

Comprueba que `VITE_API_URL` coincide con la dirección y el puerto del backend y arranca el frontend con `npm run dev`.

### 3. CORS

- **Desarrollo**: el backend acepta cualquier puerto de `http://localhost`. Ojo: `http://127.0.0.1` **no** está permitido, así que abre la app siempre desde `localhost`.
- **Producción**: añade el dominio del frontend a `CORS_ORIGINS` en el backend, por ejemplo `CORS_ORIGINS=https://mi-frontend.com`.
- El backend expone la cabecera `X-Total-Count`, que el cliente puede leer.

### 4. Comprobar que funciona

Abre las herramientas del navegador (pestaña **Network**) e inicia sesión. Deberías ver `POST /auth/login` con estado 200 y, en las peticiones siguientes, la cabecera `Authorization: Bearer ...`.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Ejecuta ESLint |

## Rutas de la aplicación

| Ruta | Acceso | Descripción |
|---|---|---|
| `/login` | Público | Inicio de sesión |
| `/` | Autenticado | Inicio con contadores |
| `/luchadores` | Autenticado | Listado, búsqueda y paginación |
| `/luchadores/nuevo` | Autenticado | Crear luchador |
| `/luchadores/:id/editar` | Dueño o admin | Editar luchador |
| `/peleas?luchador=:id` | Autenticado | Peleas de un luchador |
| `/luchadores/:luchadorId/peleas/nueva` | Admin | Crear pelea |
| `/luchadores/:luchadorId/peleas/:peleaId/editar` | Admin | Editar pelea |
| `/perfil` | Autenticado | Datos del usuario |
| `*` | Público | Página 404 |

## Endpoints del backend utilizados

| Método | Endpoint | Uso |
|---|---|---|
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/perfil` | Recuperar el usuario a partir del token |
| POST | `/auth/logout` | Cerrar sesión |
| GET | `/luchadores?page&limit&q&activo&creadoPor` | Listado paginado y filtros |
| GET / PUT / DELETE | `/luchadores/:id` | Consultar, editar y borrar luchador |
| POST | `/luchadores` | Crear luchador |
| GET / POST | `/luchadores/:id/peleas` | Listar y crear peleas |
| GET / PUT / DELETE | `/luchadores/:id/peleas/:peleaId` | Consultar, editar y borrar pelea |

## Estructura del proyecto

```
src/
├── components/   Piezas reutilizables (formularios, tablas, navbar, diálogo de confirmación…)
├── context/      AuthContext: estado de sesión
├── hooks/        useGet, useApi, useAuth, useDebounce, useTotal
├── pages/        Pantallas asociadas a rutas
├── services/     api.ts: cliente HTTP y gestión de errores
├── styles/       Tema global de Emotion
├── types/        Interfaces de TypeScript
└── utils/        Permisos y formato de fechas
```

### Decisiones de diseño

- **`api.ts`** centraliza las peticiones: añade el token, convierte los errores del servidor en `ApiError` y soporta cancelación con `AbortController`.
- **`useGet`** (lecturas) y **`useApi`** (escrituras) separan la lógica de datos de los componentes.
- **`useDebounce`** evita lanzar una petición por cada tecla en los buscadores.
- **Validación doble**: los formularios validan en el cliente con las mismas reglas que el backend y además muestran los errores que devuelve el servidor.

## Problemas frecuentes

| Síntoma | Causa probable |
|---|---|
| Pantalla en blanco al abrir la app | Comprueba que `index.html` apunta a `/src/main.tsx` |
| "No se pudo conectar con el servidor" | Backend apagado o `VITE_API_URL` incorrecta |
| Error de CORS en la consola | Abres la app desde `127.0.0.1` o, en producción, falta el dominio en `CORS_ORIGINS` |
| Te devuelve al login continuamente | Token caducado (`JWT_EXPIRES_IN`) o `JWT_SECRET` distinto al usado al emitirlo |
| Cambié el `.env` y no se nota | Reinicia `npm run dev` |
| Error 429 al iniciar sesión | Límite de intentos del backend; espera unos minutos |