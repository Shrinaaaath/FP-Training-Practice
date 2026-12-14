# FP-Training-Practice----

# NEXORA - Online Learning Platform

NEXORA is a learning website with courses, enrolment, a personal "My Learning"
dashboard and a profile page.

| Part | Folder | Tech |
|---|---|---|
| Original site | `index.html`, `courses.html`, ... `css/`, `js/` | HTML, CSS, JavaScript |
| Frontend | `react-app/` | React, Vite, React Router |
| Backend API | `backend/` | Node.js, Express, MongoDB (Mongoose) |

The React app is the converted version of the original HTML site (same pages,
class names and design). The original HTML files are kept unchanged.

## Requirements

- Node.js 18 or newer
- MongoDB running locally (MongoDB Compass can be used to view the data)

## Run it

**1. Backend (API on http://localhost:5000)**

```
cd backend
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)
npm run seed                (loads the 6 courses + a demo account)
npm run dev
```

Edit `backend/.env` and set `JWT_SECRET` to any long random text.
The default database is `mongodb://127.0.0.1:27017/nexora`.

**2. Frontend (site on http://localhost:5173)**

```
cd react-app
npm install
npm run dev
```

Open http://localhost:5173 (use the address Vite prints if the port differs).
The frontend sends every `/api` request to the backend through a proxy
(see `react-app/vite.config.js`), so keep both servers running.

**Demo account:** `demo@nexora.com` / `demo123`

## How it fits together

```
React pages  --/api-->  Express routes  -->  controllers  -->  MongoDB
```

- Passwords are stored hashed (bcrypt). Login uses a JWT in an httpOnly cookie.
- Collections: `users`, `courses`, `enrollments`, `activities`.
- `npm run seed` can be run again safely; it updates the courses instead of duplicating them.

## API overview

| Endpoint | Purpose |
|---|---|
| `POST /api/auth/register`, `/login`, `/logout`, `GET /api/auth/me` | Accounts |
| `GET /api/courses` (`?search=`), `/courses/categories`, `/courses/:slug` | Courses |
| `GET/POST /api/enrollments`, `PATCH/DELETE /api/enrollments/:id` | My Learning (login required) |
| `GET/PUT /api/profile`, `GET /api/activity` | Profile and weekly activity (login required) |

## Project structure

```
backend/
  server.js            starts the API
  src/app.js           middleware and routes
  src/models/          User, Course, Enrollment, Activity
  src/controllers/     the logic for each endpoint
  src/routes/          URL -> controller
  src/middleware/      login check, error handling
  src/seed.js          loads sample data
react-app/
  src/pages/           one file per page (index, courses, login, ...)
  src/components/      Header, Footer, ProtectedRoute, ...
  src/context/         AuthContext (who is logged in)
  src/js/              api.js, login.js, my-learning.js helpers
  src/css/styles.css   the original stylesheet, unchanged
```
