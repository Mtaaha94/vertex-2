# The Apps Vertex

React/Vite frontend and Express/TypeScript backend, served by one Node process.

## Requirements

- Node.js 22.12 or newer and npm
- `MONGODB_URI`: a MongoDB connection string (required in development and production)
- `ADMIN_ACCESS_CODE`: a unique passcode of at least 16 characters for the admin CRM in production
- `GEMINI_API_KEY`: a standard Gemini API key if Gemini features are added or enabled. The current server has no Gemini API calls.

Create a MongoDB Atlas cluster, add a database user with read/write access, and allow the host's network access in Atlas. In Atlas, choose **Connect → Drivers → Node.js** and copy the `mongodb+srv://` connection string. Replace its username and password with the database user's credentials, URL-encoding reserved characters in the password. Set that value as `MONGODB_URI`; optionally set `MONGODB_DB` (default `vertex`).

Copy `.env.example` to `.env` for local development and set your own values. Never commit `.env` or real secrets. The server reads `.env` locally through `dotenv`; on a host, configure variables in its environment settings. The URI already provided in `.env` stays local; add the same value to the host's secret environment settings when deploying.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. The development server serves the Vite frontend and API. Check `http://localhost:3000/health` for readiness; it returns HTTP 503 if MongoDB is unreachable.

## Import existing JSON leads once

After configuring `MONGODB_URI`, run:

```sh
npm run build
npm run migrate:leads
```

The migration reads `data/leads.json`. To import a different legacy file, pass its path: `npm run migrate:leads -- /path/to/leads.json`. It upserts by lead ID, so rerunning it does not duplicate records or overwrite records changed in MongoDB. Back up the JSON file before removing it. The server never reads JSON leads at runtime.

## Production build

```sh
npm run build
npm start
```

The build creates frontend assets and compiles/bundles the TypeScript server to `dist/server.js`. `npm start` runs `node dist/server.js`. The server binds to `0.0.0.0` on `PORT` or 3000.

For Render or Railway, set the build command to `npm install && npm run build`, the start command to `npm start`, and configure `MONGODB_URI`, `ADMIN_ACCESS_CODE`, and any other needed environment variables in the host dashboard. Set `ALLOWED_ORIGINS` to a comma-separated list of exact browser origins when a separate frontend calls `/api` (for example, `https://example.com,https://www.example.com`). Same-origin requests work without it. Set `TRUST_PROXY_MODE` for your host's proxy topology.

Leads, RFPs, admin sessions, and login-attempt state are stored in MongoDB. Sessions and login-attempt records have TTL indexes; session validity is also checked on every request because TTL cleanup is asynchronous. `/health` and `/api/health` report database reachability. The site, admin CRM, and API routes are served from the same process.
