import { timingSafeEqual } from 'node:crypto'
import { env } from '../config/environment.js'
import { HttpError } from '../utils/httpError.js'

export function requireAdmin(req, _res, next) {
  if (!env.adminApiKey) return next(new HttpError(503, 'Admin API is not configured'))
  const provided = Buffer.from(req.get('x-admin-key') || '')
  const expected = Buffer.from(env.adminApiKey)
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return next(new HttpError(401, 'Admin authentication required'))
  next()
}
