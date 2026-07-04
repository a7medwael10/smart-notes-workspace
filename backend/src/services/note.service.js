import Note from '../models/note.model.js';
import { NotFoundError, ForbiddenError } from '../utils/errors.js';

export const createNote = async (noteData, userId) => {
  const note = await Note.create({
    ...noteData,
    userId,
  });
  return note;
};

export const getNoteById = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note) {
    throw new NotFoundError('Note not found');
  }

  if (note.userId.toString() !== userId.toString()) {
    throw new ForbiddenError('You do not have permission to access this note');
  }

  return note;
};

export const getNotes = async (queryParams, userId) => {
  const {
    search,
    category,
    status,
    sortBy = 'newest',
    page = 1,
    limit = 6,
  } = queryParams;

  const query = { userId };

  // Filter by category
  if (category) {
    query.category = category;
  }

  // Filter by status
  if (status) {
    query.status = status;
  }

  // Search by title/content
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
  }

  // Sort settings
  let sort = {};
  if (sortBy === 'newest') {
    sort = { createdAt: -1 };
  } else if (sortBy === 'oldest') {
    sort = { createdAt: 1 };
  } else if (sortBy === 'alphabetical') {
    sort = { title: 1 };
  } else {
    sort = { createdAt: -1 }; // Default
  }

  // Pagination settings
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 6;
  const skip = (pageNum - 1) * limitNum;

  const total = await Note.countDocuments(query);
  const notes = await Note.find(query)
    .sort(sort)
    .skip(skip)
    .limit(limitNum);

  return {
    notes,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

export const updateNote = async (noteId, updateData, userId) => {
  // Verifies note exists and belongs to the user
  const note = await getNoteById(noteId, userId);

  // Apply updates
  Object.keys(updateData).forEach((key) => {
    if (updateData[key] !== undefined) {
      note[key] = updateData[key];
    }
  });

  await note.save();
  return note;
};

export const deleteNote = async (noteId, userId) => {
  // Verifies note exists and belongs to the user
  const note = await getNoteById(noteId, userId);
  await note.deleteOne();
  return { id: noteId };
};

export const getDashboardStats = async (userId) => {
  const totalNotes = await Note.countDocuments({ userId });
  const pinnedNotes = await Note.countDocuments({ userId, isPinned: true });
  const draftNotes = await Note.countDocuments({ userId, status: 'draft' });
  const completedNotes = await Note.countDocuments({ userId, status: 'completed' });

  return {
    totalNotes,
    pinnedNotes,
    draftNotes,
    completedNotes,
  };
};
