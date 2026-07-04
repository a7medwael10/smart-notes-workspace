# Smart Notes Workspace

A modern, production-ready Full Stack personal notes management application. It allows authenticated users to create, search, filter, paginate, sort, pin, and update notes securely, with support for light/dark themes.

## Tech Stack
* **Frontend**: React 19, React Router, Redux Toolkit, TanStack Query, Axios, React Hook Form, Zod, Tailwind CSS v4, Lucide Icons.
* **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, express-validator.

## Project Structure

```
smart-notes-workspace/
├── backend/            # Express REST API Server
│   ├── src/
│   │   ├── config/      # DB Connection
│   │   ├── controllers/ # HTTP Route Request Handlers
│   │   ├── middleware/  # JWT Auth, Errors, Validations, 404
│   │   ├── models/      # Mongoose Schemas (User, Note)
│   │   ├── routes/      # Express API Endpoints
│   │   ├── services/    # Business Logic layer
│   │   ├── utils/       # AppError hierarchy
│   │   ├── validators/  # express-validators
│   │   ├── app.js       # App setup
│   │   └── server.js    # Entry point
│   ├── .env.example
│   ├── package.json
│   ├── README.md        # API Endpoint Docs & Setup instructions
│   └── smart_notes_workspace.postman_collection.json # API Postman Collection
│
└── frontend/           # Vite React Web Client
    ├── src/
    │   ├── api/         # Axios Interceptors configuration
    │   ├── components/  # Layout, Protections, NoteCard, ConfirmDialog
    │   ├── pages/       # Login, Register, Dashboard, Note CRUD, Profile
    │   ├── store/       # Redux Slices (Auth, Theme)
    │   ├── utils/       # Zod schemas
    │   ├── App.jsx      # Route switches
    │   ├── index.css    # Tailwind CSS imports & global classes
    │   └── main.jsx     # App entry point
    ├── .env.example
    ├── package.json
    └── README.md        # Client architecture details & Setup instructions
```

## Running the Application

### 1. Database Setup
Make sure MongoDB is running on your machine:
```bash
# Example for starting local MongoDB server on Linux
sudo systemctl start mongod
```

### 2. Run Backend API
```bash
cd backend
npm install
cp .env.example .env # Configure PORT, MONGO_URI, JWT_SECRET
npm run dev          # Runs on http://localhost:5000
```

### 3. Run Frontend Client
In a new terminal:
```bash
cd frontend
npm install
cp .env.example .env # Configure VITE_API_URL
npm run dev          # Runs on http://localhost:3000
```

Open your browser at `http://localhost:3000`.

---

## Git Commit History Milestones
Here are suggested Git commit messages for this project structure:
1. `feat: initial repository scaffold for backend and frontend`
2. `feat: implement backend API with user auth, notes CRUD, ownership filters, validation schemas, and error handlers`
3. `feat: add postman collection and detailed API documentation README`
4. `feat: implement frontend state management with Redux slices and Axios client interceptors`
5. `feat: build frontend authentication views for Login and Register pages with Zod validation`
6. `feat: build dashboard statistics layout and paginated notes grid with search and sort operations`
7. `feat: add create, edit, details page views and delete confirmation dialog`
8. `feat: implement light/dark themes and profile read-only settings`
