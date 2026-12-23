const API_BASE = import.meta.env.VITE_API_URL || '/api'

export function getToken() {
  return localStorage.getItem('aqarak_token')
}

let refreshPromise: Promise<string | null> | null = null

async function tryRefreshToken(): Promise<string | null> {
  const refreshToken = localStorage.getItem('aqarak_refresh')
  if (!refreshToken) return null

  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
      .then(async (res) => {
        if (!res.ok) return null
        const data = await res.json()
        if (data?.accessToken && data?.refreshToken) {
          localStorage.setItem('aqarak_token', data.accessToken)
          localStorage.setItem('aqarak_refresh', data.refreshToken)
          return data.accessToken as string
        }
        return null
      })
      .catch(() => null)
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

export async function api<T>(path: string, options: RequestInit = {}, retried = false): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  // Auto-refresh expired access tokens once (skip auth endpoints to avoid loops).
  if (res.status === 401 && !retried && !path.startsWith('/auth/login') && !path.startsWith('/auth/refresh')) {
    const newToken = await tryRefreshToken()
    if (newToken) {
      return api<T>(path, options, true)
    }
    localStorage.removeItem('aqarak_token')
    localStorage.removeItem('aqarak_refresh')
  }

  if (!res.ok) {
    let message = 'حدث خطأ غير متوقع'
    try {
      const body = await res.json()
      if (body?.error) message = body.error
    } catch {
      // ignore json parse failure
    }
    throw new Error(message)
  }

  return res.json() as Promise<T>
}
