// ============================================================================
// NIXUAN — Centralized Error Handler
// ============================================================================

import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { DomainError, ValidationError } from '../../domain/errors';
import { logger } from './logger';

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    statusCode: number;
    fields?: Array<{ field: string; message: string }>;
  };
}

/**
 * Maneja errores en API routes y retorna NextResponse apropiado.
 * Uso: return handleApiError(error)
 */
export function handleApiError(error: unknown): NextResponse<ApiErrorResponse> {
  // ── Zod Validation Errors ──
  if (error instanceof ZodError) {
    const fields = error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    const validationError = ValidationError.fromFields(fields);

    logger.warn('Validation error', {
      fields,
      path: error.errors.map((e) => e.path.join('.')),
    });

    return NextResponse.json(validationError.toJSON(), {
      status: 400,
    });
  }

  // ── Domain Errors (operational, expected) ──
  if (error instanceof DomainError) {
    const level = error.statusCode >= 500 ? 'error' : 'warn';

    logger[level](`${error.name}: ${error.message}`, {
      code: error.code,
      statusCode: error.statusCode,
    });

    return NextResponse.json(error.toJSON(), {
      status: error.statusCode,
    });
  }

  // ── Unknown Errors (unexpected, log full stack) ──
  const message =
    error instanceof Error ? error.message : 'Error interno del servidor';
  const stack = error instanceof Error ? error.stack : undefined;

  logger.error('Unhandled error', {
    message,
    stack,
    type: error?.constructor?.name ?? typeof error,
  });

  return NextResponse.json(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor',
        statusCode: 500,
      },
    },
    { status: 500 }
  );
}

/**
 * Wrapper para API route handlers con manejo de errores automático.
 * Uso:
 * export const GET = withErrorHandler(async (req) => { ... });
 */
export function withErrorHandler(
  handler: (req: Request, context?: unknown) => Promise<NextResponse>
) {
  return async (req: Request, context?: unknown): Promise<NextResponse> => {
    try {
      return await handler(req, context);
    } catch (error) {
      return handleApiError(error);
    }
  };
}
