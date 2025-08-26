/* Error types */

/**
 * Application error
 */
export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, new.target.prototype); // Restore prototype chain
  }
}

/**
 * Validation error
 */
export class ValidationError extends AppError {
  public readonly validationErrors: string[];

  constructor(message: string, validationErrors: string[]) {
    super(message, 400);
    this.validationErrors = validationErrors;
  }
}
