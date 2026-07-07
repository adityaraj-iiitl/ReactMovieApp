const KEY = 'favorites_v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('favorites.read error', e);
    return [];
  }
}

function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.error('favorites.write error', e);
  }
}

export function getFavorites() {
  return read();
}

export function isFavorite(id) {
  return read().some((s) => s.id === id);
}

export function addFavorite(show) {
  const list = read();
  if (!list.some((s) => s.id === show.id)) {
    list.push(show);
    write(list);
    window.dispatchEvent(new Event('favoritesChanged'));
  }
}

export function removeFavorite(id) {
  const list = read().filter((s) => s.id !== id);
  write(list);
  window.dispatchEvent(new Event('favoritesChanged'));
}

export function toggleFavorite(show) {
  if (isFavorite(show.id)) {
    removeFavorite(show.id);
    return false;
  } else {
    addFavorite(show);
    return true;
  }
}
