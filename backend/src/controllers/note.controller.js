import * as noteService from '../services/note.service.js';

export const createNote = async (req, res, next) => {
  try {
    const note = await noteService.createNote(req.body, req.user._id);
    res.status(201).json({
      status: 'success',
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const getNotes = async (req, res, next) => {
  try {
    const result = await noteService.getNotes(req.query, req.user._id);
    res.status(200).json({
      status: 'success',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getNoteById = async (req, res, next) => {
  try {
    const note = await noteService.getNoteById(req.params.id, req.user._id);
    res.status(200).json({
      status: 'success',
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req, res, next) => {
  try {
    const note = await noteService.updateNote(req.params.id, req.body, req.user._id);
    res.status(200).json({
      status: 'success',
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNote = async (req, res, next) => {
  try {
    const result = await noteService.deleteNote(req.params.id, req.user._id);
    res.status(200).json({
      status: 'success',
      message: 'Note deleted successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const stats = await noteService.getDashboardStats(req.user._id);
    res.status(200).json({
      status: 'success',
      data: { stats },
    });
  } catch (error) {
    next(error);
  }
};
