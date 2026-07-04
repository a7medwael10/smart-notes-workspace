import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { noteSchema } from '../utils/schemas.js';
import api from '../api/axios.js';
import { Save, X, Loader2, ArrowLeft } from 'lucide-react';

export const NoteEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch current note details
  const { data: note, isLoading: isNoteLoading, error: noteError } = useQuery({
    queryKey: ['note', id],
    queryFn: async () => {
      const response = await api.get(`/notes/${id}`);
      return response.data.data.note;
    },
    enabled: !!id,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: '',
      content: '',
      category: '',
      tagsString: '',
      status: 'active',
      isPinned: false,
    },
  });

  // Pre-fill the form once note data arrives
  useEffect(() => {
    if (note) {
      reset({
        title: note.title,
        content: note.content,
        category: note.category,
        tagsString: note.tags ? note.tags.join(', ') : '',
        status: note.status,
        isPinned: note.isPinned,
      });
    }
  }, [note, reset]);

  // Update Note mutation
  const updateMutation = useMutation({
    mutationFn: async (updatedFields) => {
      const response = await api.patch(`/notes/${id}`, updatedFields);
      return response.data.data.note;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['note', id] });
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['recentNotes'] });
      navigate(`/notes/${id}`);
    },
  });

  const onSubmit = (data) => {
    const tags = data.tagsString
      ? data.tagsString
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0)
      : [];

    const notePayload = {
      title: data.title,
      content: data.content,
      category: data.category,
      tags,
      status: data.status,
      isPinned: data.isPinned,
    };

    updateMutation.mutate(notePayload);
  };

  if (isNoteLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 text-sm">Fetching note details...</p>
      </div>
    );
  }

  if (noteError) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-950 bg-red-55/5 dark:bg-red-950/10 p-6 text-center">
        <h2 className="text-lg font-bold text-red-650 dark:text-red-400 mb-2">Failed to Fetch Note</h2>
        <p className="text-slate-650 dark:text-slate-400 text-sm">
          The requested note could not be retrieved, or you do not have permission to view it.
        </p>
        <Link
          to="/notes"
          className="mt-4 inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Back to all notes
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Back link & Title */}
      <div className="flex items-center space-x-4">
        <Link
          to={`/notes/${id}`}
          className="p-2 border border-slate-205 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Edit Note
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Update your note contents and configure pins, statuses, and tags.
          </p>
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
        
        {updateMutation.isError && (
          <div className="mb-6 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 p-4 text-sm text-red-650 dark:text-red-400">
            Error updating note: {updateMutation.error?.response?.data?.message || updateMutation.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Title Field */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
              Title
            </label>
            <input
              type="text"
              placeholder="Give your note a title..."
              className={`block w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-650/20 focus:border-indigo-650 transition-all text-sm ${
                errors.title 
                  ? 'border-red-350 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                  : 'border-slate-200 dark:border-slate-800'
              }`}
              {...register('title')}
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Grid Row: Category & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Category Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                Category
              </label>
              <input
                type="text"
                list="default-categories"
                placeholder="e.g. Work, Study, Personal..."
                className={`block w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-650/20 focus:border-indigo-650 transition-all text-sm ${
                  errors.category 
                    ? 'border-red-355 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                    : 'border-slate-200 dark:border-slate-800'
                }`}
                {...register('category')}
              />
              <datalist id="default-categories">
                <option value="Work" />
                <option value="Personal" />
                <option value="Study" />
                <option value="Ideas" />
                <option value="Finance" />
              </datalist>
              {errors.category && (
                <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                  {errors.category.message}
                </p>
              )}
            </div>

            {/* Status Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                Status
              </label>
              <select
                className={`block w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-650/20 focus:border-indigo-650 transition-all text-sm border-slate-200 dark:border-slate-800`}
                {...register('status')}
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Content Field */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
              Content
            </label>
            <textarea
              rows={8}
              placeholder="Start writing note details here..."
              className={`block w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-650/20 focus:border-indigo-650 transition-all text-sm resize-y ${
                errors.content 
                  ? 'border-red-305 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                  : 'border-slate-200 dark:border-slate-800'
              }`}
              {...register('content')}
            />
            {errors.content && (
              <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>
                {errors.content.message}
              </p>
            )}
          </div>

          {/* Tags Field */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
              Tags
            </label>
            <input
              type="text"
              placeholder="e.g. project, urgent, meeting (comma-separated)"
              className="block w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-650/20 focus:border-indigo-650 transition-all text-sm"
              {...register('tagsString')}
            />
            <p className="mt-1.5 text-xs text-slate-450 dark:text-slate-500">
              Separate tags using a comma. They will be saved as searchable tags.
            </p>
          </div>

          {/* Pin Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
            <div className="space-y-0.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Pin to Dashboard
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pinned notes will be highlighted and appear at the top.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register('isPinned')}
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link
              to={`/notes/${id}`}
              className="inline-flex justify-center items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="h-4 w-4 mr-2" />
              <span>Cancel</span>
            </Link>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="inline-flex justify-center items-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  <span>Update Note</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteEdit;
