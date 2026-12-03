<<<<<<< HEAD
# AI Career Copilot

A MERN-style career preparation app for students and job seekers. The React frontend connects to the Express/Mongoose API for registration and login, dashboard history, resume analysis, job matching, interview feedback, and career chat.

## Run locally

1. Install Node.js 20+ and MongoDB, then start MongoDB. Node.js 20+ is required by the current Nodemailer release used for SMTP email delivery.
2. Create `.env` in this project root. Set `PORT=5000`, `MONGODB_URI`, a private `JWT_SECRET`, `GEMINI_API_KEY`, and SMTP settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`; optionally `SMTP_FROM`) for verification email. The default model is `gemini-3.8-flash`; overload fallback models are configured by `GEMINI_FALLBACK_MODELS`.
3. Run `npm install` once.
4. In one terminal at the project root, run `npm run server`.
5. In another terminal at the project root, run `npm run dev` and open the Vite URL, usually `http://localhost:5173`. The frontend API defaults to `http://localhost:5000/api`; set `VITE_API_URL` in the root `.env` if your backend uses a different port.
6. Create an account in the app.

## Included API

- `GET /api/health`
- `POST /api/auth/register`, `POST /api/auth/verify-email`, `POST /api/auth/resend-verification`, `POST /api/auth/login`
- `GET /api/me`, `PATCH /api/me`
- `GET /api/dashboard`
- `GET /api/roadmap`
- `POST /api/roadmap/generate` with `{ targetRole }`
- `PATCH /api/roadmap/items/:itemId` with `{ status }`
- `POST /api/analysis/resume` with `{ resumeText, fileName, targetRole }`
- `POST /api/analysis/resume-upload` with multipart field `resume` (PDF/DOCX, max 10 MB) and optional `targetRole`
- `POST /api/analysis/job-match` with `{ resumeText, jobDescription, targetRole }`
- `POST /api/analysis/job-match-upload` with multipart fields `resume`, `jobDescription`, and optional `targetRole`
- `POST /api/interview/start` with `{ targetRole, language }`
- `POST /api/interview/transcribe` with multipart audio field `audio` and optional `language`
- `POST /api/interview/turn` with `{ targetRole, language, question, answer, history }`
- `POST /api/interview/feedback` with `{ answer }`
- `POST /api/chat` with `{ message }`

Protected routes use `Authorization: Bearer <token>`.

## Backend structure

- `backend/routes/` contains separate `authRoutes.js`, `profileRoutes.js`, `analysisRoutes.js`, `careerRoutes.js`, and `roadmapRoutes.js`; `server.js` mounts each router under `/api`.
- `backend/controllers/` contains request handling and business logic.
- `backend/models/` contains Mongoose schemas.
- `backend/middleware/` contains shared request middleware such as authentication.

## Frontend structure

- `frontend/main.jsx` is the small React entry point; `frontend/App.jsx` owns authentication, navigation, theme, and feature state.
- `frontend/api/client.js` centralizes authenticated API requests.
- `frontend/pages/` keeps the landing, auth, dashboard, resume, job match, roadmap, interview, and assistant screens separate. These pages are lazy-loaded when opened.
- `frontend/components/` contains shared branding and theme controls.
- `frontend/hooks/useInterviewAudio.js` manages microphone capture and transcription separately from interview UI.
- `frontend/style.css` contains the shared visual system and responsive styles.

## Current scope

Visitors first see a public landing page with sign-in and account creation options. New accounts verify their email with a six-digit code that expires after 10 minutes; codes are stored as hashes and limited to five attempts. The interface supports light and dark themes. Resume review, job matching, adaptive mock interview questions and feedback, and career chat call Gemini from the backend. The mock interviewer speaks with browser speech synthesis; voice answers are recorded in the browser and transcribed by Gemini on the backend, with typing as a fallback. The recording is held in memory and not stored by this app. The API key stays on the server and Gemini interaction storage is disabled. Resume review accepts PDF/DOCX uploads; text is extracted in memory and the original file is not stored. Logout asks for confirmation first.

The skill roadmap is generated for a selected target role and uses missing skills from the latest matching job analysis when available. It is saved per account, and skill progress can be marked as not started, in progress, or completed.
=======
# group-Project-carrerCopilot
>>>>>>> f758fe24d8429a1682e74d5d935946c2e0e95089
