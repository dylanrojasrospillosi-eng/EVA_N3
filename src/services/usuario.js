import { apiFetch } from './api'

// GET /users → devuelve la lista de usuarios registrados
export async function obtenerUsuarios() {
  const datos = await apiFetch('/users', {}, 'No se pudieron obtener los usuarios')
  return datos.users
}

// todas las llamadas de amigos exigen token (apiFetch lo agrega solo)

// GET /users/search?q=<texto> → { users } con { id, name, lastName }
// (mínimo 2 caracteres, máximo 20 resultados, nunca incluye el correo)
export async function buscarUsuarios(texto) {
  const datos = await apiFetch(
    `/users/search?q=${encodeURIComponent(texto)}`,
    {},
    'No se pudieron buscar usuarios',
  )
  return datos.users
}

// GET /users/me/following → { following } con los usuarios que sigo
export async function obtenerAmigos() {
  const datos = await apiFetch(
    '/users/me/following',
    {},
    'No se pudieron obtener tus amigos',
  )
  return datos.following
}

// GET /auth/me → datos privados del perfil + sus listas de relaciones
export async function obtenerPerfil() {
  const datos = await apiFetch(
    '/auth/me',
    {},
    'No se pudo obtener tu perfil',
  )
  return datos.user
}

// PUT /auth/me → el correo nunca se incluye para evitar que pueda editarse
export async function actualizarPerfil({ name, lastName, rut }) {
  const datos = await apiFetch(
    '/auth/me',
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, lastName, rut }),
    },
    'No se pudo actualizar tu perfil',
  )
  return datos.user
}

// PUT /auth/me/password → cambia la contraseña actual
export async function cambiarPassword({ currentPassword, newPassword }) {
  return apiFetch(
    '/auth/me/password',
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    },
    'No se pudo cambiar la contraseña',
  )
}

// GET /users/me/followers. Si el backend todavía no expone la ruta,
// usa las referencias que devuelve /auth/me y consulta sus nombres.
export async function obtenerSeguidores() {
  try {
    const datos = await apiFetch(
      '/users/me/followers',
      {},
      'No se pudieron obtener tus seguidores',
    )
    return datos.followers || datos.users || []
  } catch (error) {
    if (error.status !== 404) throw error
  }

  const perfil = await obtenerPerfil()
  const referencias = perfil.followers || []
  if (!referencias.length) return []

  const usuarios = await Promise.all(
    referencias.map(async (referencia) => {
      if (typeof referencia === 'object') return referencia
      try {
        const datos = await apiFetch(
          `/users/${referencia}`,
          {},
          'No se pudo obtener el usuario',
        )
        return datos.user
      } catch {
        return { id: referencia, name: 'Usuario', lastName: '' }
      }
    }),
  )
  return usuarios.filter(Boolean)
}

// POST /users/:id/follow → { following: true, followersCount }
// 409 = ya lo sigo (el estado queda correcto igual)
export async function seguirUsuario(usuarioId) {
  return apiFetch(
    `/users/${usuarioId}/follow`,
    { method: 'POST' },
    'No se pudo seguir al usuario',
  )
}

// DELETE /users/:id/follow → { following: false, followersCount }
// 409 = no lo sigo (el estado queda correcto igual)
export async function dejarDeSeguirUsuario(usuarioId) {
  return apiFetch(
    `/users/${usuarioId}/follow`,
    { method: 'DELETE' },
    'No se pudo dejar de seguir al usuario',
  )
}

// POST /auth/login → inicia sesión y devuelve { user, token }
export async function iniciarSesion(credenciales) {
  return apiFetch(
    '/auth/login',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credenciales),
    },
    'No se pudo iniciar sesión',
  )
}

// POST /auth/register → crea un usuario y devuelve { user, token }
export async function registrarUsuario(usuario) {
  return apiFetch(
    '/auth/register',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // avisamos que enviamos JSON
      body: JSON.stringify(usuario), // el body debe viajar como texto
    },
    'No se pudo registrar el usuario',
  )
}
