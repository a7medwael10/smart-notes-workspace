import { validationResult } from 'express-validator';
import { BadRequestError } from '../utils/errors.js';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMsg = errors.array().map((err) => `${err.path}: ${err.msg}`).join(', ');
    const err = new BadRequestError(`Validation failed: ${errorMsg}`);
    err.errorsList = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return next(err);
  }
  next();
};
