// ============================================================================
// NIXUAN — Rate Limiter (In-Memory + Vercel KV compatible)
// ============================================================================
// Rate limiter basado en sliding window counter.
// En Vercel serverless, la memoria se comparte dentro de la misma instancia
// pero no entre instancias. Para producción con alto tráfico, migrar a
// Vercel KV (Redis) o Upstash.
//
// Para el volumen esperado de NIXUAN (streetwear), in-memory es suficiente
// como primera línea de defensa.
// ============================================================================

import { RateLimitError } from '../../domain/errors';
import { logger } from './logger';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitConfig {
  /** Máximo de requests permitidos en la ventana */
  maxRequests: number;
  /** Duración de la ventana en milisegundos */
  windowMs: number;
}

/** Configuraciones predefinidas por tipo de endpoint */
export const RATE_LIMIT_CONFIGS = {
  /** Endpoints públicos (catálogo, productos) */
  public: { maxRequests: 60, windowMs: 60_000 } as RateLimitConfig,

  /** Endpoints autenticados (carrito, perfil) */
  authenticated: { maxRequests: 30, windowMs: 60_000 } as RateLimitConfig,

  /** Endpoints sensibles (checkout, auth) */
  sensitive: { maxRequests: 10, windowMs: 60_000 } as RateLimitConfig,

  /** Webhooks (Stripe, WhatsApp) — más permisivos */
  webhook: { maxRequests: 100, windowMs: 60_000 } as RateLimitConfig,
} as const;

// Almacenamiento en memoria
const store = new Map<string, RateLimitEntry>();

// Limpieza periódica para evitar memory leak
const CLEANUP_INTERVAL = 5 * 60_000; // 5 minutos
let lastCleanup = Date.now();

function cleanup(): void {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;

  let cleaned = 0;
  for (const [key, entry] of store) {
    if (entry.resetAt < now) {
      store.delete(key);
      cleaned++;
    }
  }

  if (cleaned > 0) {
    logger.debug('Rate limiter cleanup', { cleaned, remaining: store.size });
  }

  lastCleanup = now;
}

/**
 * Extrae IP del request (compatible con Vercel)
 */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;
  return 'unknown';
}

/**
 * Genera key de rate limit
 */
export function getRateLimitKey(
  req: Request,
  prefix: string,
  userId?: string
): string {
  const identifier = userId ?? getClientIp(req);
  return `${prefix}:${identifier}`;
}

/**
 * Verifica rate limit. Lanza RateLimitError si se excede.
 *
 * @example
 * checkRateLimit(getRateLimitKey(req, 'checkout', userId), RATE_LIMIT_CONFIGS.sensitive);
 */
export function checkRateLimit(key: string, config: RateLimitConfig): void {
  cleanup();

  const now = Date.now();
  const entry = store.get(key);

  // Primera request o ventana expirada
  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + config.windowMs });
    return;
  }

  // Incrementar contador
  entry.count++;

  if (entry.count > config.maxRequests) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    logger.warn('Rate limit exceeded', {
      key,
      count: entry.count,
      max: config.maxRequests,
      retryAfter,
    });
    throw new RateLimitError(retryAfter);
  }
}

/**
 * Obtiene headers de rate limit para incluir en la respuesta.
 */
export function getRateLimitHeaders(
  key: string,
  config: RateLimitConfig
): Record<string, string> {
  const entry = store.get(key);
  const remaining = entry
    ? Math.max(0, config.maxRequests - entry.count)
    : config.maxRequests;
  const resetAt = entry?.resetAt ?? Date.now() + config.windowMs;

  return {
    'X-RateLimit-Limit': config.maxRequests.toString(),
    'X-RateLimit-Remaining': remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(resetAt / 1000).toString(),
  };
}
