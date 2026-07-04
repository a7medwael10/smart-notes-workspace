import React from 'react';
import { Link } from 'react-router-dom';
import { Pin, Eye, Edit3, Trash2, Calendar } from 'lucide-react';

export const NoteCard = ({ note, onDelete }) => {
  const { _id, title, content, category, tags, status, isPinned, createdAt } = note;

  // Truncate content for preview
  const truncatedContent =
    content.length > 120 ? `${content.substring(0, 120)}...` : content;

  // Status badge colors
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

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 ${
      isPinned 
        ? 'border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/10 dark:bg-indigo-950/5' 
        : 'border-slate-200 dark:border-slate-800'
    }`}>
      
      {/* Pin Indicator */}
      {isPinned && (
        <div className="absolute top-4 right-4 text-indigo-600 dark:text-indigo-400" title="Pinned Note">
          <Pin className="h-4 w-4 fill-current rotate-45" />
        </div>
      )}

      <div>
        {/* Category & Status */}
        <div className="flex items-center space-x-2 mb-3 pr-6">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {category}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2 line-clamp-1 pr-6">
          {title}
        </h3>

        {/* Preview Content */}
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 whitespace-pre-wrap break-words leading-relaxed">
          {truncatedContent}
        </p>
      </div>

      <div>
        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer actions and date */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center text-xs text-slate-400 dark:text-slate-500">
            <Calendar className="h-3.5 w-3.5 mr-1" />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              to={`/notes/${_id}`}
              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-950/40 transition-colors"
              title="View Note"
            >
              <Eye className="h-4 w-4" />
            </Link>
            <Link
              to={`/notes/edit/${_id}`}
              className="p-2 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:text-slate-400 dark:hover:text-amber-400 dark:hover:bg-amber-950/40 transition-colors"
              title="Edit Note"
            >
              <Edit3 className="h-4 w-4" />
            </Link>
            <button
              onClick={() => onDelete(_id)}
              className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-950/40 transition-colors"
              title="Delete Note"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
