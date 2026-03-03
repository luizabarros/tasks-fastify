export class AppError extends Error {
  readonly statusCode: number
  readonly message: string

  constructor(message: string, statusCode = 400) {
    super(message)
    this.statusCode = statusCode
    this.message = message
    Object.setPrototypeOf(this, AppError.prototype)
  }

  static notFound(resource: string): AppError {
    return new AppError(`${resource} not found`, 404)
  }

  static badRequest(message: string): AppError {
    return new AppError(message, 400)
  }

  static internalError(message: string): AppError {
    return new AppError(message, 500)
  }
}