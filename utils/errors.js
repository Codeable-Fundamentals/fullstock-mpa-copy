export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class DatabaseError extends AppError {
  constructor(message = "Database operation failed", originalError = null) {
    super(message, 500);
    if (originalError) {
      this.cause = originalError;
    }
    this.name = "DatabaseError";
    this.originalError = originalError;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(message, 404);
    this.name = "NotFoundError";
  }
}

export class BadRequest extends AppError {
  constructor(message = "Bad request") {
    super(message, 400);
    this.name = "BadRequestError";
  }
}

export class AuthError extends AppError {
  constructor(message = "Invalid credentials") {
    super(message, 401);
    this.name = "AuthError";
  }
}
