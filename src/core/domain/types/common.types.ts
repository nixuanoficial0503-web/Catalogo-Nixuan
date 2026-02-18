// ============================================================================
// NIXUAN — Domain Types (Common)
// ============================================================================

/** Resultado paginado genérico */
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/** Parámetros de paginación */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/** Parámetros de ordenamiento */
export interface SortParams {
  field: string;
  direction: 'asc' | 'desc';
}

/** Resultado genérico de operación */
export interface OperationResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

/** Precio en centavos */
export type CentsAmount = number;

/** UUID string */
export type UUID = string;

/** ISO 8601 date string */
export type ISODateString = string;

/** Moneda soportada */
export type Currency = 'COP' | 'USD';
