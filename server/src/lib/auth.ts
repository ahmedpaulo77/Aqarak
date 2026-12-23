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

const ACCESS_SECRET = process.env.JWT_SECRET || 'aqarak-dev-access-secret-key-2026'
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'aqarak-dev-refresh-secret-key-2026'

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
