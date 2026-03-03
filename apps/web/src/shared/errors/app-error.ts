export class AppError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AppError'
    Object.setPrototypeOf(this, AppError.prototype)
  }

  static fromUnknown(error: unknown): AppError {
    if (error instanceof AppError) return error
    if (error instanceof Error) return new AppError(error.message)
    return new AppError('Unexpected error')
  }
}