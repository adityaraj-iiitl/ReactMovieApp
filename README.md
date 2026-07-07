# React Movie App

This repository contains a React + Vite movie/show browser migrated to use the TVmaze API. It includes:

- Search and listing of shows
- Show detail page with summary, cast, seasons, and episodes
- Local favourites persisted to `localStorage`

Live demo: https://react-movie-app-omega-one.vercel.app/

Quick start

```bash
# from this project folder
npm install
npm run dev
```

Build for production

```bash
npm run build
```

Notes

- The app uses TVmaze public APIs; no API key is required.
- If you deploy to a different URL, update the Live demo link above.

Files of interest

- `src/pages/Home.jsx` — show listing and search
- `src/pages/ShowDetail.jsx` — detail page with cast/seasons/episodes
- `src/components/MovieCard.jsx` — card UI and favourites toggle
- `src/services/api.js` — TVmaze client and normalizers

If you want me to add a more detailed README (screenshots, CI/CD, environment variables), tell me what to include and I will update it.
