import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerSchema } from '../utils/schemas.js';
import { setAuthStart, setAuthSuccess, setAuthFailure } from '../store/slices/authSlice.js';
import api from '../api/axios.js';
import { BookOpen, User, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

export const Register = () => {
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setApiError(null);
    dispatch(setAuthStart());

    try {
      const response = await api.post('/auth/register', data);
      const { user, token } = response.data.data;
      dispatch(setAuthSuccess({ user, token }));
      navigate('/');
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to register. Please try again.';
      setApiError(message);
      dispatch(setAuthFailure(message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-200">
      <div className="w-full max-w-md">
        
        {/* Logo / Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/20 mb-4">
            <BookOpen className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            Create Account
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm text-center">
            Sign up to start organizing your ideas and tasks
          </p>
        </div>

        {/* Register Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-xl shadow-slate-100/50 dark:shadow-none">
          {apiError && (
            <div className="mb-6 flex items-start space-x-2.5 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 p-4 text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Name Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <User className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-550 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all text-sm ${
                    errors.name 
                      ? 'border-red-300 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                  placeholder="John Doe"
                  {...register('name')}
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 inline-block"></span>
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-550 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all text-sm ${
                    errors.email 
                      ? 'border-red-300 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                  placeholder="name@example.com"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 inline-block"></span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-2xl text-slate-900 dark:text-slate-550 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all text-sm ${
                    errors.password 
                      ? 'border-red-300 dark:border-red-900 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                  placeholder="•••••••• (Min. 8 characters)"
                  {...register('password')}
                />
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-650 dark:text-red-400 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 inline-block"></span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/10 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Sign in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
