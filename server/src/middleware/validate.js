import { AppError } from '../utils/app-error.js';

const REQUEST_PARTS = ['params', 'query', 'body'];

export const toValidationDetails = (issues, prefix = []) =>
  issues.map((issue) => ({
    field: [...prefix, ...issue.path].join('.'),
    message: issue.message,
  }));

// Usage: router.post('/', validate({ body: createSchema }), controller)
// Parsed data goes to req.validated because Express 5 makes req.query read-only.
export const validate = (schemas) => (req, res, next) => {
  const validated = {};
  const details = [];

  for (const part of REQUEST_PARTS) {
    if (!schemas[part]) continue;
    const result = schemas[part].safeParse(req[part] ?? {});
    if (result.success) {
      validated[part] = result.data;
    } else {
      details.push(...toValidationDetails(result.error.issues, [part]));
    }
  }

  if (details.length > 0) {
    return next(new AppError(400, 'Invalid request data', 'VALIDATION_ERROR', details));
  }

  req.validated = validated;
  next();
};
