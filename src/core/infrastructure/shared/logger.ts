// ============================================================================
// NIXUAN — Structured Logger
// ============================================================================
// Logger estructurado para producción.
// En Vercel, los logs se envían a stdout y se capturan automáticamente.
// Formato JSON para fácil parsing en herramientas de observabilidad.
// ============================================================================

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  service: string;
  data?: Record<string, unknown>;
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const MIN_LEVEL: LogLevel =
  (process.env.LOG_LEVEL as LogLevel) ??
  (process.env.NODE_ENV === 'production' ? 'info' : 'debug');

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS[level] >= LOG_LEVELS[MIN_LEVEL];
}

function formatEntry(
  level: LogLevel,
  message: string,
  data?: Record<string, unknown>
): LogEntry {
  return {
    level,
    message,
    timestamp: new Date().toISOString(),
    service: 'nixuan',
    ...(data && { data }),
  };
}

function write(entry: LogEntry): void {
  const output = JSON.stringify(entry);

  switch (entry.level) {
    case 'error':
      console.error(output);
      break;
    case 'warn':
      console.warn(output);
      break;
    case 'debug':
      console.debug(output);
      break;
    default:
      console.log(output);
  }
}

export const logger = {
  debug(message: string, data?: Record<string, unknown>): void {
    if (shouldLog('debug')) write(formatEntry('debug', message, data));
  },

  info(message: string, data?: Record<string, unknown>): void {
    if (shouldLog('info')) write(formatEntry('info', message, data));
  },

  warn(message: string, data?: Record<string, unknown>): void {
    if (shouldLog('warn')) write(formatEntry('warn', message, data));
  },

  error(message: string, data?: Record<string, unknown>): void {
    if (shouldLog('error')) write(formatEntry('error', message, data));
  },

  /**
   * Crea un logger con contexto (ej: requestId, userId)
   */
  child(context: Record<string, unknown>) {
    return {
      debug: (msg: string, data?: Record<string, unknown>) =>
        logger.debug(msg, { ...context, ...data }),
      info: (msg: string, data?: Record<string, unknown>) =>
        logger.info(msg, { ...context, ...data }),
      warn: (msg: string, data?: Record<string, unknown>) =>
        logger.warn(msg, { ...context, ...data }),
      error: (msg: string, data?: Record<string, unknown>) =>
        logger.error(msg, { ...context, ...data }),
    };
  },
};
