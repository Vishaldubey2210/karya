import { NextResponse } from 'next/server'
import { logger } from './logger'

export class ApiError extends Error {
  status: number
  code: string

  constructor(message: string, status = 500, code = 'INTERNAL_ERROR') {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export function handleApiError(context: string, err: unknown, meta?: Record<string, unknown>) {
  if (err instanceof ApiError) {
    logger.warn(context, err.message, { ...meta, code: err.code, status: err.status })
    return NextResponse.json(
      { error: err.message, code: err.code, status: err.status },
      { status: err.status }
    )
  }

  logger.error(context, 'Unhandled server error', err, meta)
  return NextResponse.json(
    {
      error: 'An unexpected server error occurred. Please try again later.',
      code: 'INTERNAL_SERVER_ERROR',
      status: 500,
    },
    { status: 500 }
  )
}

export function withApiErrorHandler<T extends unknown[]>(
  context: string,
  handler: (...args: T) => Promise<NextResponse>
) {
  return async (...args: T): Promise<NextResponse> => {
    try {
      return await handler(...args)
    } catch (err) {
      return handleApiError(context, err)
    }
  }
}

