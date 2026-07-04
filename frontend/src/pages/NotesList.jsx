import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios.js';
import NoteCard from '../components/NoteCard.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
  FileQuestion,
  Loader2,
} from 'lucide-react';

export const NotesList = () => {
  const queryClient = useQueryClient();

  // Filters State
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  // Confirm delete state
  const [deleteId, setDeleteId] = useState(null);

  // Query paginated notes list
  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ['notes', { search, category, status, sortBy, page }],
    queryFn: async () => {
      const response = await api.get('/notes', {
        params: {
          search,
          category,
          status,
          sortBy,
          page,
          limit: 6,
        },
      });
      return response.data.data;
    },
  });

  // Delete note mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['recentNotes'] });
      setDeleteId(null);
    },
  });

  const handleDeleteTrigger = (id) => {
    setDeleteId(id);
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('');
    setStatus('');
    setSortBy('newest');
    setPage(1);
  };

  const notes = data?.notes || [];
  const pagination = data?.pagination || { total: 0, page: 1, limit: 6, totalPages: 1 };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          All Notes
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Search, filter, and organize your complete workspace repository.
        </p>
      </div>

      {/* Control Panel: Search & Filters */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        
        {/* Search & Sort Row */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by title or content..."
              className="block w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-2xl text-sm placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 transition-all text-slate-900 dark:text-slate-100"
            />
            {search && (
              <button
                onClick={() => {
                  setSearch('');
                  setPage(1);
                }}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-305 text-sm rounded-2xl focus:ring-indigo-500/20 focus:border-indigo-500 p-2.5 outline-none transition-all"
            >
              <option value="">All Categories</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Study">Study</option>
              <option value="Ideas">Ideas</option>
              <option value="Finance">Finance</option>
              <option value="Other">Other</option>
            </select>

            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-305 text-sm rounded-2xl focus:ring-indigo-500/20 focus:border-indigo-500 p-2.5 outline-none transition-all"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="draft">Draft</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-305 text-sm rounded-2xl focus:ring-indigo-500/20 focus:border-indigo-500 p-2.5 outline-none transition-all"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Alphabetical</option>
            </select>

            {(search || category || status || sortBy !== 'newest') && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400 mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">Searching notes...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 dark:border-red-950 bg-red-55/5 dark:bg-red-950/10 p-6 text-center">
          <h2 className="text-lg font-bold text-red-650 dark:text-red-400 mb-2">Failed to Fetch Notes</h2>
          <p className="text-slate-650 dark:text-slate-400 text-sm">
            Something went wrong while retrieving your notes list. Please try again.
          </p>
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-16 text-center bg-white dark:bg-slate-900/40">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-105 dark:bg-slate-800/80 text-slate-500 mb-4">
            <FileQuestion className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            No notes found
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No notes matched your search criteria or your notebook is currently empty.
          </p>
          {(search || category || status) && (
            <button
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-150 ${isFetching ? 'opacity-60' : 'opacity-100'}`}>
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onDelete={handleDeleteTrigger}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-6">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Showing Page <span className="font-semibold text-slate-850 dark:text-slate-200">{pagination.page}</span> of <span className="font-semibold text-slate-850 dark:text-slate-200">{pagination.totalPages}</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={pagination.page === 1 || isFetching}
                  className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pNum) => (
                  <button
                    key={pNum}
                    onClick={() => setPage(pNum)}
                    disabled={isFetching}
                    className={`h-9 w-9 text-sm font-semibold rounded-xl transition-colors ${
                      pNum === pagination.page
                        ? 'bg-indigo-650 text-white'
                        : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}

                <button
                  onClick={() => setPage((prev) => Math.min(prev + 1, pagination.totalPages))}
                  disabled={pagination.page === pagination.totalPages || isFetching}
                  className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Note"
        message="Are you sure you want to delete this note? This action is permanent and cannot be undone."
        confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete'}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default NotesList;
