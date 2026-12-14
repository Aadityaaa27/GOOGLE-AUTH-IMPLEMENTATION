# Google Auth frontend

Copy `.env.example` to `.env` and set:

- `VITE_API_URL` to the backend auth base URL. Locally this is
  `http://localhost:5000/api/auth`; on Render it is
  `https://<your-render-service>.onrender.com/api/auth`.
- `VITE_GOOGLE_CLIENT_ID` to the same Google OAuth client ID configured on the
  backend.

In the Google OAuth client settings, add `http://localhost:5173` as an
authorized JavaScript origin for local development. Add the deployed frontend
origin there as well when deploying.

Run `npm install` and `npm run dev` from this directory. The backend run and
Render deployment steps are in [`../Backend/README.md`](../Backend/README.md).
