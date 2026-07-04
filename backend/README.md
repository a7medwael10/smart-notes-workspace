# Smart Notes Workspace - Backend API

The backend server for the Smart Notes Workspace personal note management application. Built using Node.js, Express, MongoDB, and Mongoose.

## Tech Stack
* **Runtime**: Node.js (ES Modules)
* **Framework**: Express.js
* **Database**: MongoDB & Mongoose
* **Security**: JWT & bcrypt
* **Validation**: express-validator

## Folder Structure
```
src/
  config/      # Database configuration
  controllers/ # HTTP Request handlers
  middleware/  # Custom middleware (auth, errors, validations, 404)
  models/      # Mongoose schemas & models
  routes/      # Route declarations
  services/    # Core business logic
  utils/       # Error utilities & custom errors
  validators/  # Input schemas & validators
  app.js       # App configuration
  server.js    # Entry point
```

## Getting Started

### Prerequisites
* Node.js (v18+)
* MongoDB installed and running locally

### Installation
1. Open your terminal in the backend directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   * Copy `.env.example` to `.env`
   * Configure `PORT`, `MONGO_URI`, and `JWT_SECRET`

### Running the App
* **Development Mode** (with watch mode):
  ```bash
  npm run dev
  ```
* **Production Mode**:
  ```bash
  npm start
  ```

---

## API Documentation

### 1. Authentication APIs

#### Register User
* **Endpoint**: `POST /auth/register`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
* **Validations**:
  * `name`: Required, min 2 chars.
  * `email`: Required, must be a valid email format.
  * `password`: Required, min 8 chars.
* **Success Response (201 Created)**:
  ```json
  {
    "status": "success",
    "data": {
      "user": {
        "id": "60c72b2f9b1d8b2e1c8b4567",
        "name": "John Doe",
        "email": "john@example.com",
        "createdAt": "2026-07-04T18:00:00.000Z",
        "updatedAt": "2026-07-04T18:00:00.000Z"
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
  ```

#### Login User
* **Endpoint**: `POST /auth/login`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
* **Validations**:
  * `email`: Required, valid email format.
  * `password`: Required.
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "user": {
        "id": "60c72b2f9b1d8b2e1c8b4567",
        "name": "John Doe",
        "email": "john@example.com",
        "createdAt": "2026-07-04T18:00:00.000Z",
        "updatedAt": "2026-07-04T18:00:00.000Z"
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
  ```

#### Get Current Authenticated User (Me)
* **Endpoint**: `GET /auth/me`
* **Access**: Protected (Requires `Authorization: Bearer <token>` header)
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "user": {
        "id": "60c72b2f9b1d8b2e1c8b4567",
        "name": "John Doe",
        "email": "john@example.com",
        "createdAt": "2026-07-04T18:00:00.000Z",
        "updatedAt": "2026-07-04T18:00:00.000Z"
      }
    }
  }
  ```

---

### 2. Notes APIs

#### Create Note
* **Endpoint**: `POST /notes`
* **Access**: Protected
* **Request Body**:
  ```json
  {
    "title": "My Note Title",
    "content": "Detailed body content of the note...",
    "category": "Work",
    "tags": ["urgent", "project"],
    "status": "active",
    "isPinned": false
  }
  ```
* **Validations**:
  * `title`: Required, max 100 chars.
  * `content`: Required.
  * `category`: Required, max 50 chars.
  * `tags`: Optional, must be an array of strings.
  * `status`: Optional, must be one of `['draft', 'completed', 'active']`.
  * `isPinned`: Optional, must be boolean.
* **Success Response (201 Created)**:
  ```json
  {
    "status": "success",
    "data": {
      "note": {
        "id": "60c72c8f9b1d8b2e1c8b9876",
        "title": "My Note Title",
        "content": "Detailed body content of the note...",
        "category": "Work",
        "tags": ["urgent", "project"],
        "status": "active",
        "isPinned": false,
        "userId": "60c72b2f9b1d8b2e1c8b4567",
        "createdAt": "2026-07-04T18:05:00.000Z",
        "updatedAt": "2026-07-04T18:05:00.000Z"
      }
    }
  }
  ```

#### Get Notes List (With search, filtering, sorting, pagination)
* **Endpoint**: `GET /notes`
* **Access**: Protected
* **Query Parameters**:
  * `search`: Matches title/content (case-insensitive substring match).
  * `category`: Exact filter by category.
  * `status`: Exact filter by status (`draft`, `completed`, `active`).
  * `sortBy`: `newest`, `oldest`, `alphabetical` (defaults to `newest`).
  * `page`: Page number (defaults to `1`).
  * `limit`: Items per page (defaults to `6`).
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "notes": [
        {
          "_id": "60c72c8f9b1d8b2e1c8b9876",
          "title": "My Note Title",
          "content": "Detailed body content...",
          "category": "Work",
          "tags": ["urgent"],
          "status": "active",
          "isPinned": false,
          "userId": "60c72b2f9b1d8b2e1c8b4567",
          "createdAt": "2026-07-04T18:05:00.000Z",
          "updatedAt": "2026-07-04T18:05:00.000Z"
        }
      ],
      "pagination": {
        "total": 1,
        "page": 1,
        "limit": 6,
        "totalPages": 1
      }
    }
  }
  ```

#### Get Note Details
* **Endpoint**: `GET /notes/:id`
* **Access**: Protected (Returns 403 Forbidden if the note belongs to another user)
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "note": {
        "_id": "60c72c8f9b1d8b2e1c8b9876",
        "title": "My Note Title",
        "content": "Detailed body content...",
        "category": "Work",
        "tags": ["urgent"],
        "status": "active",
        "isPinned": false,
        "userId": "60c72b2f9b1d8b2e1c8b4567",
        "createdAt": "2026-07-04T18:05:00.000Z",
        "updatedAt": "2026-07-04T18:05:00.000Z"
      }
    }
  }
  ```

#### Update Note
* **Endpoint**: `PATCH /notes/:id`
* **Access**: Protected (Returns 403 Forbidden if the note belongs to another user)
* **Request Body** (All fields optional):
  ```json
  {
    "title": "Updated Title",
    "isPinned": true,
    "status": "completed"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "note": {
        "_id": "60c72c8f9b1d8b2e1c8b9876",
        "title": "Updated Title",
        "content": "Detailed body content...",
        "category": "Work",
        "tags": ["urgent"],
        "status": "completed",
        "isPinned": true,
        "userId": "60c72b2f9b1d8b2e1c8b4567",
        "createdAt": "2026-07-04T18:05:00.000Z",
        "updatedAt": "2026-07-04T18:10:00.000Z"
      }
    }
  }
  ```

#### Delete Note
* **Endpoint**: `DELETE /notes/:id`
* **Access**: Protected (Returns 403 Forbidden if the note belongs to another user)
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "message": "Note deleted successfully",
    "data": {
      "id": "60c72c8f9b1d8b2e1c8b9876"
    }
  }
  ```

#### Get Dashboard Statistics
* **Endpoint**: `GET /notes/stats`
* **Access**: Protected
* **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "data": {
      "stats": {
        "totalNotes": 12,
        "pinnedNotes": 3,
        "draftNotes": 4,
        "completedNotes": 5
      }
    }
  }
  ```
