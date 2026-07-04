import { AppError } from '../utils/errors.js';

export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;
  error.status = err.status || 'error';

  // Log error for debugging
  console.error('Error Details:', err);

  // Mongoose Bad ObjectId (Cast Error)
  if (err.name === 'CastError') {
    error.message = `Resource not found with id of ${err.value}`;
    error.statusCode = 404;
    error.status = 'fail';
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error.message = `Duplicate field value entered: ${field}. Please use another value.`;
    error.statusCode = 400;
    error.status = 'fail';
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message).join(', ');
    error.message = `Validation Error: ${message}`;
    error.statusCode = 400;
    error.status = 'fail';
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError') {
    error.message = 'Not authorized, invalid token';
    error.statusCode = 401;
    error.status = 'fail';
  }

  if (err.name === 'TokenExpiredError') {
    error.message = 'Not authorized, token expired';
    error.statusCode = 401;
    error.status = 'fail';
  }

  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    errors: err.errorsList || undefined, // For express-validator errors
  });
};
