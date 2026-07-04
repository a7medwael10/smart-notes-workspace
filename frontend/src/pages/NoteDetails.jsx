import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import {
  ArrowLeft,
  Edit3,
  Trash2,
  Calendar,
  Tag,
  Pin,
  Clock,
  ChevronRight,
} from 'lucide-react';

export const NoteDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  // Fetch note by ID
  const { data: note, isLoading, error } = useQuery({
    queryKey: ['note', id],
    queryFn: async () => {
      const response = await api.get(`/notes/${id}`);
      return response.data.data.note;
    },
    enabled: !!id,
  });

  // Delete note mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      await api.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['recentNotes'] });
      navigate('/notes');
    },
  });

  const handleDeleteConfirm = () => {
    deleteMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="h-10 w-10 animate-spin border-4 border-indigo-650 border-t-transparent rounded-full mb-4"></div>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Loading note contents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-955 bg-red-55/5 dark:bg-red-955/10 p-6 text-center">
        <h2 className="text-lg font-bold text-red-655 dark:text-red-400 mb-2">Error Loading Note</h2>
        <p className="text-slate-655 dark:text-slate-400 text-sm">
          This note could not be loaded. It might have been deleted, or you might not have access to it.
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

  const { title, content, category, tags, status, isPinned, createdAt, updatedAt } = note;

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50';
      case 'draft':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50';
      case 'active':
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 dark:border-blue-900/50';
    }
  };

  const formattedCreatedDate = new Date(createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedUpdatedDate = new Date(updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      {/* Breadcrumbs & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/notes" className="hover:text-indigo-650 transition-colors">
            Notes
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-slate-900 dark:text-slate-50 font-semibold truncate max-w-[200px]">
            {title}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Link
            to={`/notes/edit/${id}`}
            className="inline-flex items-center justify-center space-x-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 dark:bg-slate-900 transition-colors"
          >
            <Edit3 className="h-4 w-4" />
            <span>Edit</span>
          </Link>
          <button
            onClick={() => setConfirmDeleteOpen(true)}
            className="inline-flex items-center justify-center space-x-2 bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/20 dark:hover:bg-red-950/40 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Main Details Sheet */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-205 dark:border-slate-800/80 p-6 md:p-10 shadow-sm relative overflow-hidden">
        
        {/* Pinned Watermark/Badge */}
        {isPinned && (
          <div className="absolute top-6 right-6 flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 dark:bg-indigo-950/30 dark:border-indigo-900/40 dark:text-indigo-400">
            <Pin className="h-3.5 w-3.5 fill-current rotate-45" />
            <span className="text-xs font-semibold uppercase tracking-wider">Pinned</span>
          </div>
        )}

        {/* Meta Header */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pr-24">
          <span className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1 text-sm font-semibold text-slate-655 dark:text-slate-300">
            {category}
          </span>
          <span className={`rounded-xl px-3 py-1 text-sm font-semibold uppercase tracking-wider ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>

        {/* Note Title */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-50 mb-6 tracking-tight leading-tight">
          {title}
        </h1>

        {/* Time stamps */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-slate-450 dark:text-slate-500 pb-6 border-b border-slate-100 dark:border-slate-800/60 mb-8">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1.5 shrink-0" />
            <span>Created on {formattedCreatedDate}</span>
          </div>
          {createdAt !== updatedAt && (
            <div className="flex items-center sm:border-l sm:pl-4 border-slate-200 dark:border-slate-800">
              <Clock className="h-4 w-4 mr-1.5 shrink-0" />
              <span>Last edited {formattedUpdatedDate}</span>
            </div>
          )}
        </div>

        {/* Note Body Content */}
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg whitespace-pre-wrap break-words leading-relaxed">
            {content}
          </p>
        </div>

        {/* Tags footer */}
        {tags && tags.length > 0 && (
          <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800/60">
            <div className="flex items-center space-x-2 mb-3 text-slate-400">
              <Tag className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center text-sm font-semibold text-indigo-650 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 px-3 py-1 rounded-xl"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={confirmDeleteOpen}
        title="Delete Note"
        message="Are you sure you want to permanently delete this note? This action cannot be reverted."
        confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete'}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
};

export default NoteDetails;
