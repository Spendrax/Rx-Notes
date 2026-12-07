// Saves the dictionary in the browser (localStorage), on this device only.
import { seedEntries } from './seed.js';

const KEY = 'rxnotes.entries';

export function loadEntries() {
  const saved = localStorage.getItem(KEY);
  if (saved === null) return structuredClone(seedEntries);
  try {
    return JSON.parse(saved);
  } catch {
    // Keep the unreadable data aside instead of overwriting it, then start fresh.
    localStorage.setItem(`${KEY}.backup`, saved);
    return structuredClone(seedEntries);
  }
}

export function saveEntries(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
}
