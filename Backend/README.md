# Auth backend

The API base URL is `http://localhost:3000` when running locally. Its health
check is `/health`, and authentication endpoints are under `/api/auth`.

## Run locally

1. Copy `.env.example` to `.env` and set `MONGO_URI`, `GOOGLE_CLIENT_ID`, and a
   long random `JWT_SECRET`.
2. From this directory, run `npm install` and then `npm run dev`.
3. Set `VITE_API_URL=http://localhost:3000/api/auth` and
   `VITE_GOOGLE_CLIENT_ID` in `Frontend/.env`.

The API provides `POST /api/auth/register`, `POST /api/auth/login`, and
`POST /api/auth/google`.

## Deploy on Render

Create a **Web Service** from the repository with `Backend` as its root
directory, `npm install` as the build command, and `npm start` as the start
command. Add `MONGO_URI`, `GOOGLE_CLIENT_ID`, `JWT_SECRET`, and `FRONTEND_URL`
to the Render environment. Set `FRONTEND_URL` to the deployed frontend origin.
Render assigns the backend's public URL after the service is created; use
`https://<your-render-service>.onrender.com/api/auth` as the frontend's
`VITE_API_URL`.

Add the deployed frontend origin to the authorized JavaScript origins in the
Google OAuth client configuration. The backend URL's `/health` endpoint can be
used to check that the service is running.
