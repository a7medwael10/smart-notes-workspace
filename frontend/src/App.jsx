import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { initTheme } from './store/slices/themeSlice.js';
import { Layout } from './components/Layout.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { PublicRoute } from './components/PublicRoute.jsx';
import { Login } from './pages/Login.jsx';
import { Register } from './pages/Register.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { NotesList } from './pages/NotesList.jsx';
import { NoteCreate } from './pages/NoteCreate.jsx';
import { NoteEdit } from './pages/NoteEdit.jsx';
import { NoteDetails } from './pages/NoteDetails.jsx';
import { Profile } from './pages/Profile.jsx';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Synchronize HTML classes with the current Redux theme setting on boot
    dispatch(initTheme());
  }, [dispatch]);

  return (
    <Routes>
      {/* Public Guest Routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Private Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/notes" element={<NotesList />} />
          <Route path="/notes/create" element={<NoteCreate />} />
          <Route path="/notes/edit/:id" element={<NoteEdit />} />
          <Route path="/notes/:id" element={<NoteDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
