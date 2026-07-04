# Smart Notes Workspace - Frontend Web App

A production-grade, highly interactive personal note management dashboard built with React 19, Redux Toolkit, TanStack Query, and Tailwind CSS.

## Tech Stack
* **Runtime**: React 19 (Vite)
* **Routing**: React Router DOM (v7)
* **Global State**: Redux Toolkit (Authentication & Theme)
* **Server State & Caching**: TanStack Query (v5)
* **HTTP Client**: Axios (with custom interceptors for Auth & 401 handling)
* **Forms & Validation**: React Hook Form with Zod Resolvers
* **Styling**: Tailwind CSS (v4)
* **Iconography**: Lucide React

## Key Features
* Responsive Desktop, Tablet, and Mobile layouts.
* Dark / Light Theme switching with system preference detection and localStorage persistence.
* Client-side form validation with real-time Zod schema warnings.
* Cards grid view with category badges, status indicators, and pinning indicators.
* Advanced search, category/status filtering, and page-by-page pagination.
* Secure page guards (`ProtectedRoute` and `PublicRoute`).

## Getting Started

### Prerequisites
* Node.js (v18+)
* Backend API server running (by default on `http://localhost:5000`)

### Installation
1. Open your terminal in the frontend directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   * Copy `.env.example` to `.env`
   * Configure `VITE_API_URL` to point to your backend server (e.g. `http://localhost:5000`)

### Running the App
* **Development Mode** (Hot Module Reloading):
  ```bash
  npm run dev
  ```
* **Build Production Bundle**:
  ```bash
  npm run build
  ```
* **Preview Production Build locally**:
  ```bash
  npm run preview
  ```

---

## Folder Structure
```
src/
  api/          # Axios instance and interceptors configuration
  components/   # Reusable UI components (NoteCard, ConfirmDialog, Layout, Guards)
  pages/        # Route page views (Login, Register, Dashboard, NotesList, Create, Edit, Detail, Profile)
  store/        # Redux store slices (Auth, Theme)
  utils/        # Shared validations schemas (Zod)
  App.jsx       # Routing declaration
  index.css     # Global styles and Tailwind entrypoint
  main.jsx      # React App DOM bootstrap
```
