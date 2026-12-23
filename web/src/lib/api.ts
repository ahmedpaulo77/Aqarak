const API_BASE = import.meta.env.VITE_API_URL || '/api'

export function getToken() {
  return localStorage.getItem('aqarak_token')
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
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
