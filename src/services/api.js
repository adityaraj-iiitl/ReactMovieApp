import axios from 'axios';

// Centralized API client for TVmaze
// Reads optional Basic Auth from Vite env variables:
// VITE_TVMAZE_USERNAME and VITE_TVMAZE_API_KEY (password)

const TVMAZE_BASE = 'https://api.tvmaze.com';

const username = typeof import.meta !== 'undefined' && import.meta.env?.VITE_TVMAZE_USERNAME;
const apiKey = typeof import.meta !== 'undefined' && import.meta.env?.VITE_TVMAZE_API_KEY;

const axiosConfig = {
  baseURL: TVMAZE_BASE,
  timeout: 10000,
};

if (username && apiKey) {
  axiosConfig.auth = { username, password: apiKey };
}

const client = axios.create(axiosConfig);

client.interceptors.request.use((cfg) => {
  console.debug('[API] Request', cfg.method.toUpperCase(), cfg.url);
  return cfg;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('[API] Error', err?.response?.status, err?.response?.data || err.message);
    return Promise.reject(err);
  }
);

// Normalize TVmaze show object into app-friendly shape
function normalizeShow(show) {
  if (!show) return null;
  return {
    id: show.id,
    title: show.name,
    poster: show.image?.medium || show.image?.original || null,
    year: show.premiered ? new Date(show.premiered).getFullYear() : null,
    summary: show.summary || '',
    raw: show,
  };
}

export async function getPopularShows(page = 0) {
  // TVmaze has /shows?page=:page to list shows; no "popular" endpoint exists.
  // Use the first page as a proxy for popular shows.
  const res = await client.get(`/shows?page=${page}`);
  return Array.isArray(res.data) ? res.data.map(normalizeShow) : [];
}

export async function searchShows(query) {
  if (!query) return [];
  const res = await client.get(`/search/shows?q=${encodeURIComponent(query)}`);
  // returns array of { score, show }
  return Array.isArray(res.data) ? res.data.map((item) => normalizeShow(item.show)) : [];
}

export async function getShowById(id) {
  const res = await client.get(`/shows/${id}`);
  return normalizeShow(res.data);
}

export async function getShowCast(id) {
  const res = await client.get(`/shows/${id}/cast`);
  // returns array of { person, character, ... }
  return Array.isArray(res.data) ? res.data : [];
}

export async function getShowEpisodes(id) {
  const res = await client.get(`/shows/${id}/episodes`);
  return Array.isArray(res.data) ? res.data : [];
}

export async function getShowSeasons(id) {
  const res = await client.get(`/shows/${id}/seasons`);
  return Array.isArray(res.data) ? res.data : [];
}

export default client;
