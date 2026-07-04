import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import api from '../api/axios.js';
import { User, Mail, Calendar, Shield, Loader2 } from 'lucide-react';

export const Profile = () => {
  const { user: reduxUser } = useSelector((state) => state.auth);

  // Fetch fresh profile data
  const { data: userData, isLoading, error } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const response = await api.get('/auth/me');
      return response.data.data.user;
    },
    initialData: reduxUser, // Use redux values as initial data before fetching
  });

  const user = userData || reduxUser;

  // Generate initials for avatar
  const getInitials = (name = '') => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const formattedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'N/A';

  if (isLoading && !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600 dark:text-indigo-400 mb-4" />
        <p className="text-slate-505 dark:text-slate-400 text-sm">Loading user profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          User Profile
        </h1>
        <p className="text-slate-505 dark:text-slate-400 mt-1">
          View your authentication and account settings below.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative" />

        {/* User Details Form Section */}
        <div className="px-6 pb-8 pt-0 relative flex flex-col items-center sm:items-start">
          
          {/* Avatar overlap */}
          <div className="h-24 w-24 rounded-3xl bg-indigo-605 border-4 border-white dark:border-slate-900 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-indigo-650/20 -mt-12 mb-4 relative z-10 select-none">
            {getInitials(user?.name)}
          </div>

          <div className="text-center sm:text-left mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {user?.name}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Smart Notes Workspace Member
            </p>
          </div>

          <div className="w-full border-t border-slate-100 dark:border-slate-800/80 pt-6 space-y-5">
            {/* Name Details Row */}
            <div className="flex items-center space-x-3.5 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-800/50">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-505 dark:text-slate-400 border border-slate-200 dark:border-slate-850">
                <User className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Full Name
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {user?.name}
                </p>
              </div>
            </div>

            {/* Email Details Row */}
            <div className="flex items-center space-x-3.5 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-800/50">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-205 dark:border-slate-850">
                <Mail className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Email Address
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {user?.email}
                </p>
              </div>
            </div>

            {/* Account Creation Date Row */}
            <div className="flex items-center space-x-3.5 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-800/50">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-205 dark:border-slate-850">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Member Since
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {formattedDate}
                </p>
              </div>
            </div>

            {/* Read Only notice */}
            <div className="flex items-center space-x-2.5 p-4 rounded-2xl bg-amber-50/50 border border-amber-200 text-amber-800 dark:bg-amber-950/10 dark:border-amber-900/50 dark:text-amber-400 text-xs leading-relaxed">
              <Shield className="h-4 w-4 shrink-0" />
              <span>
                Account fields are loaded directly from your registration details. Editing profile settings is currently read-only.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
