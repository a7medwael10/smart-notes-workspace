import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../api/axios.js';
import NoteCard from '../components/NoteCard.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import {
  FileText,
  Pin,
  FileCode2,
  CheckCircle2,
  Plus,
  ArrowRight,
  TrendingUp,
  Loader2,
  FileQuestion,
} from 'lucide-react';

export const Dashboard = () => {
  const queryClient = useQueryClient();
  const { user } = useSelector((state) => state.auth);
  
  // Confirm Delete Dialog state
  const [deleteId, setDeleteId] = useState(null);

  // Query stats
  const { data: statsData, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await api.get('/notes/stats');
      return response.data.data.stats;
    },
  });

  // Query recent notes (limit to 3, sorted by newest)
  const { data: notesData, isLoading: notesLoading, error: notesError } = useQuery({
    queryKey: ['recentNotes'],
    queryFn: async () => {
      const response = await api.get('/notes?limit=3&sortBy=newest');
      return response.data.data.notes;
    },
  });

  // Delete note mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['recentNotes'] });
      queryClient.invalidateQueries({ queryKey: ['notes'] });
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

  const stats = statsData || { totalNotes: 0, pinnedNotes: 0, draftNotes: 0, completedNotes: 0 };
  const recentNotes = notesData || [];

  const statCards = [
    {
      title: 'Total Notes',
      value: stats.totalNotes,
      icon: FileText,
      color: 'from-blue-500 to-indigo-600 shadow-blue-500/10 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30',
    },
    {
      title: 'Pinned Notes',
      value: stats.pinnedNotes,
      icon: Pin,
      color: 'from-violet-500 to-purple-600 shadow-violet-500/10 text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/20 border-violet-100 dark:border-violet-900/30',
    },
    {
      title: 'Draft Notes',
      value: stats.draftNotes,
      icon: FileCode2,
      color: 'from-amber-500 to-orange-650 shadow-amber-500/10 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/30',
    },
    {
      title: 'Completed Notes',
      value: stats.completedNotes,
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-600 shadow-emerald-500/10 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30',
    },
  ];

  const isLoading = statsLoading || notesLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400 mb-4" />
        <p className="text-slate-500 dark:text-slate-400 text-sm">Loading workspace dashboard...</p>
      </div>
    );
  }

  if (statsError || notesError) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-950 bg-red-55/5 dark:bg-red-950/10 p-6 text-center">
        <h2 className="text-lg font-bold text-red-650 dark:text-red-400 mb-2">Error Loading Dashboard</h2>
        <p className="text-slate-650 dark:text-slate-400 text-sm">
          Something went wrong while retrieving note information. Please reload the page or try logging out and in.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Hello, {user?.name || 'User'}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back to your workspace. Here is a summary of your notes.
          </p>
        </div>
        <Link
          to="/notes/create"
          className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-3 rounded-2xl shadow-lg shadow-indigo-600/10 focus:outline-none transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Note</span>
        </Link>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`flex flex-col p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-200 hover:shadow-md`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl border ${card.color.split(' ')[2]} ${card.color.split(' ')[3]} ${card.color.split(' ')[4]}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.title}
              </span>
              <span className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 mt-1">
                {card.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Recent Notes Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
            Recent Notes
          </h2>
          <Link
            to="/notes"
            className="inline-flex items-center text-sm font-semibold text-indigo-650 hover:text-indigo-755 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
          >
            <span>View all notes</span>
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </div>

        {recentNotes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-455 mb-4">
              <FileQuestion className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              No notes created yet
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Get started by creating your first note in the workspace.
            </p>
            <div className="mt-6">
              <Link
                to="/notes/create"
                className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Create note</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onDelete={handleDeleteTrigger}
              />
            ))}
          </div>
        )}
      </div>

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

export default Dashboard;
