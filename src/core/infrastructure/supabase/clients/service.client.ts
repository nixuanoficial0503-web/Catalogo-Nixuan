// ============================================================================
// NIXUAN — Supabase Service Client (service_role — bypasses RLS)
// ============================================================================
// ⚠️ SOLO usar en:
//   - Webhook handlers (Stripe, WhatsApp)
//   - Funciones de administración server-side
//   - Workers de notificaciones
// NUNCA exponer en el frontend o en cookies de usuario.
// ============================================================================

import { createClient } from '@supabase/supabase-js';

import type { Database } from './database.types';

let serviceClient: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabaseServiceClient() {
  if (serviceClient) return serviceClient;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY'
    );
  }

  serviceClient = createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return serviceClient;
}
