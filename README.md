# MiCompañero

Frontend en React + Vite para la comunidad de la clase: registro de estudiantes y listado de compañeros. Consume una API REST externa.

## Funcionalidades

- **Inicio** (`/#/`): muro de publicaciones.
- **Mi perfil y compañeros** (`/#/perfil`): datos personales, cambio de contraseña, buscador, Siguiendo y Seguidores.
- **Red social**: seguir y dejar de seguir usuarios desde la vista de perfil, con actualización dinámica.
- **Notificaciones**: campana con conteo y lectura individual o masiva.
- **Sesión**: autenticación JWT con token almacenado en `localStorage`.

## Instalación

```bash
git clone https://github.com/cayocft/mi-clase-react.git
cd mi-clase-react
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://backend-react-fcsl.onrender.com/api-backend
```

## Ejecución

```bash
npm run dev       # desarrollo → http://localhost:5173/
npm run build     # build de producción → dist/
npm run preview   # previsualizar el build
npm run deploy    # publicar en GitHub Pages
```

Deploy: https://cayocft.github.io/mi-clase-react/

## Stack

React 19 · React Router (HashRouter) · Tailwind CSS 4 · Vite 8
