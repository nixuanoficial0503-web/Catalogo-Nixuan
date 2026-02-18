// ============================================================================
// NIXUAN — Idempotency Checker (Webhook Events)
// ============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../supabase/clients/database.types';
import { logger } from './logger';

export interface IdempotencyResult {
  isNew: boolean;
  eventId: string;
}

/**
 * Verifica si un evento de webhook ya fue procesado.
 * Si es nuevo, lo registra como 'processing'.
 *
 * @returns isNew=true si es un evento nuevo, false si ya fue procesado
 */
export async function checkIdempotency(
  client: SupabaseClient<Database>,
  eventId: string,
  eventType: string,
  source: string,
  payload: Record<string, unknown> = {}
): Promise<IdempotencyResult> {
  // 1. Verificar si ya existe
  const { data: existing } = await client
    .from('webhook_events')
    .select('id, status')
    .eq('event_id', eventId)
    .single();

  if (existing) {
    logger.info('Webhook event already processed (idempotent skip)', {
      eventId,
      eventType,
      existingStatus: existing.status,
    });
    return { isNew: false, eventId };
  }

  // 2. Registrar como processing
  const { error: insertError } = await client
    .from('webhook_events')
    .insert({
      event_id: eventId,
      event_type: eventType,
      source,
      payload,
      status: 'processing',
    });

  if (insertError) {
    // Si falla por unique constraint, otro worker ya lo está procesando
    if (insertError.code === '23505') {
      logger.info('Webhook event race condition (another worker)', {
        eventId,
      });
      return { isNew: false, eventId };
    }
    throw insertError;
  }

  return { isNew: true, eventId };
}

/**
 * Marca un evento como procesado exitosamente.
 */
export async function markEventProcessed(
  client: SupabaseClient<Database>,
  eventId: string
): Promise<void> {
  await client
    .from('webhook_events')
    .update({
      status: 'processed',
      processed_at: new Date().toISOString(),
    })
    .eq('event_id', eventId);
}

/**
 * Marca un evento como fallido.
 */
export async function markEventFailed(
  client: SupabaseClient<Database>,
  eventId: string,
  errorMessage: string
): Promise<void> {
  await client
    .from('webhook_events')
    .update({
      status: 'failed',
      error_message: errorMessage,
      processed_at: new Date().toISOString(),
    })
    .eq('event_id', eventId);
}
