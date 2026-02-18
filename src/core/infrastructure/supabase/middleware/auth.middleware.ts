// ============================================================================
// NIXUAN — Auth Middleware Helper
// ============================================================================

import { getSupabaseServerClient } from '../clients/server.client';
import { AuthenticationError, AuthorizationError } from '../../../domain/errors';
import type { AuthUser } from '../../../domain/types/auth.types';
import type { UserRole } from '../../../domain/types/enums';
import { logger } from '../../shared/logger';

/**
 * Obtiene el usuario autenticado del request.
 * Lanza AuthenticationError si no hay sesión válida.
 */
export async function requireAuth(): Promise<AuthUser> {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new AuthenticationError('Sesión inválida o expirada');
  }

  // Obtener rol del perfil público
  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single();

  const authUser: AuthUser = {
    id: user.id,
    email: user.email ?? '',
    role: (profile?.role as UserRole) ?? 'customer',
  };

  logger.debug('Auth verified', { userId: authUser.id, role: authUser.role });

  return authUser;
}

/**
 * Requiere que el usuario tenga un rol específico.
 */
export async function requireRole(role: UserRole): Promise<AuthUser> {
  const user = await requireAuth();

  if (user.role !== role) {
    throw new AuthorizationError(
      `Se requiere rol '${role}' para esta acción`
    );
  }

  return user;
}

/**
 * Obtiene el usuario si existe, null si no hay sesión.
 * No lanza error.
 */
export async function getOptionalAuth(): Promise<AuthUser | null> {
  try {
    return await requireAuth();
  } catch {
    return null;
  }
}
