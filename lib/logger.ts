type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogPayload {
  timestamp: string
  level: LogLevel
  context: string
  message: string
  meta?: Record<string, unknown>
  error?: {
    name: string
    message: string
    stack?: string
  }
}

function serializeError(err: unknown): LogPayload['error'] | undefined {
  if (!err) return undefined
  if (err instanceof Error) {
    return {
      name: err.name,
      message: err.message,
      stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined,
    }
  }
  return {
    name: 'UnknownError',
    message: typeof err === 'string' ? err : JSON.stringify(err),
  }
}

function emit(level: LogLevel, context: string, message: string, meta?: Record<string, unknown>, err?: unknown) {
  const payload: LogPayload = {
    timestamp: new Date().toISOString(),
    level,
    context,
    message,
    ...(meta ? { meta } : {}),
    ...(err ? { error: serializeError(err) } : {}),
  }

  const line = JSON.stringify(payload)
  if (level === 'error') {
    console.error(line)
  } else if (level === 'warn') {
    console.warn(line)
  } else {
    console.log(line)
  }
}

export const logger = {
  debug: (context: string, message: string, meta?: Record<string, unknown>) => {
    if (process.env.NODE_ENV !== 'production') emit('debug', context, message, meta)
  },
  info: (context: string, message: string, meta?: Record<string, unknown>) =>
    emit('info', context, message, meta),
  warn: (context: string, message: string, meta?: Record<string, unknown>, err?: unknown) =>
    emit('warn', context, message, meta, err),
  error: (context: string, message: string, err?: unknown, meta?: Record<string, unknown>) =>
    emit('error', context, message, meta, err),
}

