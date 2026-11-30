# Login-Fastapi

A learning project for implementing authentication with FastAPI, with a React
frontend for account registration and sign-in.

## Frontend

The frontend lives in `frontend/`. It uses Vite and proxies `/auth` and `/signup`
to the FastAPI server during development.

1. Start the FastAPI app on `http://127.0.0.1:8000`.
2. In `frontend/`, run `npm install` once and then `npm run dev`.
3. Open the local URL printed by Vite.

Set `BACKEND_URL` when starting Vite to proxy to a different backend, for example
`BACKEND_URL=http://localhost:8000 npm run dev`. For a frontend hosted separately
from the API, set `VITE_API_BASE_URL` to the API's base URL and configure the
backend to allow that frontend origin with CORS.

Successful sign-in stores the returned access token in browser local storage.
