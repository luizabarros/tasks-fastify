import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { AppError } from './app-error.js'
import { ZodError } from 'zod'

export function errorHandler(
  error: FastifyError | AppError | ZodError | Error,
  _request: FastifyRequest,
  reply: FastifyReply,
): void {
  if (error instanceof AppError) {
    reply.status(error.statusCode).send({
      status: 'error',
      message: error.message,
    })
    return
  }

  if (error instanceof ZodError) {
    reply.status(422).send({
      status: 'validation_error',
      message: 'Validation failed',
      issues: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  reply.status(500).send({
    status: 'error',
    message: 'Internal server error',
  })
}