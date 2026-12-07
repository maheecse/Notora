# Notora

A private notes workspace for students. Register with an institutional `ac.bd` email, verify it, then manage personal study notes.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Firebase web config (`VITE_FIREBASE_*`).
3. `npm run dev` to run locally, `npm run build` for production.

## Firebase configuration
- Authentication: enable Email/Password. Add your Vercel domain under Authorized domains.
- Firestore: create a database, then paste the contents of `firestore.rules` into the Rules tab and publish.
- Collection: `notes` with fields `title` (string), `content` (string, first line `Type: <type>`), `userId` (string), `createdAt` (timestamp).

## Deployment (Vercel)
Import the GitHub repo, add the `VITE_FIREBASE_*` variables in project settings, and deploy. `vercel.json` rewrites all routes to `index.html`.

## Screenshots
[Add screenshots here]
