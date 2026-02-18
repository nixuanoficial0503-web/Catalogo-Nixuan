// ============================================================================
// NIXUAN — Domain Errors
// ============================================================================

// ── Base Domain Error ─────────────────────────────────────────────────────

export abstract class DomainError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(
    message: string,
    code: string,
    statusCode: number,
    isOperational = true
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON() {
    return {
      error: {
        code: this.code,
        message: this.message,
        statusCode: this.statusCode,
      },
    };
  }
}

// ── Validation Error (400) ────────────────────────────────────────────────

export interface FieldError {
  field: string;
  message: string;
}

export class ValidationError extends DomainError {
  public readonly fields: FieldError[];

  constructor(message: string, fields: FieldError[] = []) {
    super(message, 'VALIDATION_ERROR', 400);
    this.fields = fields;
  }

  static fromFields(fields: FieldError[]): ValidationError {
    const message = fields.map((f) => `${f.field}: ${f.message}`).join(', ');
    return new ValidationError(`Datos inválidos: ${message}`, fields);
  }

  toJSON() {
    return {
      error: {
        code: this.code,
        message: this.message,
        statusCode: this.statusCode,
        fields: this.fields,
      },
    };
  }
}

// ── Not Found Error (404) ─────────────────────────────────────────────────

export class NotFoundError extends DomainError {
  constructor(resource: string, identifier?: string) {
    const msg = identifier
      ? `${resource} no encontrado: ${identifier}`
      : `${resource} no encontrado`;
    super(msg, 'NOT_FOUND', 404);
  }
}

// ── Authorization Error (401 / 403) ──────────────────────────────────────

export class AuthenticationError extends DomainError {
  constructor(message = 'No autenticado') {
    super(message, 'AUTHENTICATION_ERROR', 401);
  }
}

export class AuthorizationError extends DomainError {
  constructor(message = 'No tienes permisos para realizar esta acción') {
    super(message, 'AUTHORIZATION_ERROR', 403);
  }
}

// ── Business Rule Error (422) ─────────────────────────────────────────────

export class BusinessRuleError extends DomainError {
  constructor(message: string, code = 'BUSINESS_RULE_VIOLATION') {
    super(message, code, 422);
  }
}

// ── Stock Error (409) ─────────────────────────────────────────────────────

export class InsufficientStockError extends BusinessRuleError {
  public readonly variantId: string;
  public readonly requested: number;
  public readonly available: number;

  constructor(variantId: string, requested: number, available: number) {
    super(
      `Stock insuficiente para variante ${variantId}: solicitado ${requested}, disponible ${available}`,
      'INSUFFICIENT_STOCK'
    );
    this.variantId = variantId;
    this.requested = requested;
    this.available = available;
    this.statusCode = 409;
  }
}

// ── Payment Error (402) ───────────────────────────────────────────────────

export class PaymentError extends DomainError {
  constructor(message: string, code = 'PAYMENT_ERROR') {
    super(message, code, 402);
  }
}

// ── Rate Limit Error (429) ────────────────────────────────────────────────

export class RateLimitError extends DomainError {
  public readonly retryAfter: number;

  constructor(retryAfter = 60) {
    super(
      'Demasiadas solicitudes. Intenta de nuevo más tarde.',
      'RATE_LIMIT_EXCEEDED',
      429
    );
    this.retryAfter = retryAfter;
  }
}

// ── Conflict Error (409) ──────────────────────────────────────────────────

export class ConflictError extends DomainError {
  constructor(message: string) {
    super(message, 'CONFLICT', 409);
  }
}

// ── External Service Error (502) ──────────────────────────────────────────

export class ExternalServiceError extends DomainError {
  public readonly service: string;

  constructor(service: string, message: string) {
    super(
      `Error en servicio externo (${service}): ${message}`,
      'EXTERNAL_SERVICE_ERROR',
      502,
      true
    );
    this.service = service;
  }
}
