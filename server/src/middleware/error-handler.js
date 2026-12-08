import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { AppError } from '../utils/app-error.js';
import { toValidationDetails } from './validate.js';

const MONGO_DUPLICATE_KEY = 11000;

// Turns any thrown error into an AppError so the response shape is always the same.
function toAppError(err) {
  if (err instanceof AppError) return err;

  if (err instanceof ZodError) {
    return new AppError(400, 'Invalid request data', 'VALIDATION_ERROR', toValidationDetails(err.issues));
  }

  // express.json() errors: malformed JSON, body too large, etc.
  if (err.type === 'entity.parse.failed') {
    return new AppError(400, 'Request body is not valid JSON', 'VALIDATION_ERROR');
  }
  if (err.expose && err.status >= 400 && err.status < 500) {
    return new AppError(err.status, err.message, 'VALIDATION_ERROR');
  }

  if (err instanceof mongoose.Error.CastError) {
    return new AppError(400, `Invalid value for ${err.path}`, 'VALIDATION_ERROR');
  }
  if (err.code === MONGO_DUPLICATE_KEY) {
    return new AppError(409, 'A record with this value already exists', 'DUPLICATE_KEY');
  }

  return new AppError(500, 'Something went wrong', 'INTERNAL_ERROR');
}

// Express recognises error middleware by its 4 arguments, so `next` must stay in the signature.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const appError = toAppError(err);
  const isServerError = appError.status >= 500;

  if (isServerError) console.error(err);

  res.status(appError.status).json({
    success: false,
    error: {
      message: appError.message,
      code: appError.code,
      ...(appError.details && { details: appError.details }),
      ...(isServerError && env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};
