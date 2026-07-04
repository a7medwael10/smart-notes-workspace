import { body, param } from 'express-validator';

export const createNoteValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),

  body('content')
    .notEmpty()
    .withMessage('Content is required'),

  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required')
    .isLength({ max: 50 })
    .withMessage('Category cannot exceed 50 characters'),

  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array of strings')
    .custom((value) => {
      if (value && !value.every((item) => typeof item === 'string')) {
        throw new Error('All tags must be strings');
      }
      return true;
    }),

  body('status')
    .optional()
    .isIn(['draft', 'completed', 'active'])
    .withMessage('Status must be draft, completed, or active'),

  body('isPinned')
    .optional()
    .isBoolean()
    .withMessage('isPinned must be a boolean value'),
];

export const updateNoteValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid note ID'),

  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),

  body('content')
    .optional()
    .notEmpty()
    .withMessage('Content cannot be empty'),

  body('category')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Category cannot be empty')
    .isLength({ max: 50 })
    .withMessage('Category cannot exceed 50 characters'),

  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array of strings')
    .custom((value) => {
      if (value && !value.every((item) => typeof item === 'string')) {
        throw new Error('All tags must be strings');
      }
      return true;
    }),

  body('status')
    .optional()
    .isIn(['draft', 'completed', 'active'])
    .withMessage('Status must be draft, completed, or active'),

  body('isPinned')
    .optional()
    .isBoolean()
    .withMessage('isPinned must be a boolean value'),
];

export const noteIdValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid note ID'),
];
