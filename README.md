# StudyZone — Deploy to GitHub & Vercel

This repository contains a static front-end in the `public/` folder and a simple `server.js` for local testing.

Quick steps to push this project to your GitHub repo and deploy on Vercel:

1. Initialize git (if not already) and add remote:

```bash
git init
git add .
git commit -m "Initial commit - StudyZone"
git remote add origin https://github.com/ratneshkumarmth95-alt/silent-zone.git
git branch -M main
git push -u origin main
```

2. Deploy on Vercel (recommended):

```bash
npm install -g vercel
vercel login
vercel --prod
```

Notes and optimizations for Vercel:
- The `vercel.json` config serves the static site from `public/`.
- The existing `server.js` writes to `db.json` on disk — this will not persist on Vercel serverless environment. For production API usage migrate to serverless functions and an external database (Firebase, Supabase, MongoDB Atlas, etc.).
- Keep secrets out of the repo; use Vercel Environment Variables for API keys.

If you'd like, I can:
- Convert the API routes into Vercel Serverless Functions under `api/`.
- Set up a remote push from this machine to the GitHub repo.
