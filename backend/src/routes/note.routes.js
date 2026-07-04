import { Router } from 'express';
import * as noteController from '../controllers/note.controller.js';
import {
  createNoteValidator,
  updateNoteValidator,
  noteIdValidator,
} from '../validators/note.validator.js';
import { validateRequest } from '../middleware/validation.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// Protect all note routes
router.use(protect);

router.get('/stats', noteController.getStats);

router
  .route('/')
  .post(createNoteValidator, validateRequest, noteController.createNote)
  .get(noteController.getNotes);

router
  .route('/:id')
  .get(noteIdValidator, validateRequest, noteController.getNoteById)
  .patch(updateNoteValidator, validateRequest, noteController.updateNote)
  .delete(noteIdValidator, validateRequest, noteController.deleteNote);

export default router;
