import jwt from 'jsonwebtoken'

export type Role = 'ADMIN' | 'OWNER' | 'TENANT'

export interface AuthPayload {
  userId: string
  email: string
  name: string
  role: Role
  ownerId?: string | null
  tenantId?: string | null
}

function getSecret(name: 'JWT_SECRET' | 'JWT_REFRESH_SECRET'): string {
  const value = process.env[name]
  if (value && value.length >= 16) return value
  if (process.env.NODE_ENV === 'production') {
    throw new Error(`Missing or weak required environment variable: ${name}`)
  }
  console.warn(`⚠️ ${name} is not set — using a development-only secret.`)
  return name === 'JWT_SECRET'
    ? 'aqarak-local-dev-access-secret-only'
    : 'aqarak-local-dev-refresh-secret-only'
}

const ACCESS_SECRET = getSecret('JWT_SECRET')
const REFRESH_SECRET = getSecret('JWT_REFRESH_SECRET')

export function signAccessToken(payload: AuthPayload): string {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: '2h' })
}

export function signRefreshToken(payload: AuthPayload): string {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' })
}

export function verifyAccessToken(token: string): AuthPayload {
  return jwt.verify(token, ACCESS_SECRET) as AuthPayload
}

export function verifyRefreshToken(token: string): AuthPayload {
  return jwt.verify(token, REFRESH_SECRET) as AuthPayload
}
