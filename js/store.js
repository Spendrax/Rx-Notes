// Saves the dictionary in the browser (localStorage), on this device only.
import { seedEntries } from './seed/index.js';

const KEY = 'rxnotes.entries';
const SEEN_KEY = 'rxnotes.seenStarters'; // starter ids already offered, so deleted ones don't come back

export function loadEntries() {
  const saved = localStorage.getItem(KEY);
  if (saved === null) return withLatestStarters([]);
  try {
    return withLatestStarters(JSON.parse(saved));
  } catch {
    // Keep the unreadable data aside instead of overwriting it, then start fresh.
    localStorage.setItem(`${KEY}.backup`, saved);
    return withLatestStarters([]);
  }
}

export function saveEntries(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
}

// After an app update: starter entries the student never edited get the newest text,
// and new starter entries are added. Entries the student edited or deleted are left alone.
function withLatestStarters(entries) {
  const seen = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'));
  const latest = new Map(seedEntries.map(entry => [entry.id, entry]));
  const ids = new Set(entries.map(entry => entry.id));

  const updated = entries.map(entry => (entry.example && latest.has(entry.id) ? structuredClone(latest.get(entry.id)) : entry));
  const added = seedEntries.reduce((out, entry) => {
    if (!seen.has(entry.id) && !ids.has(entry.id)) out.push(structuredClone(entry));
    return out;
  }, []);

  localStorage.setItem(SEEN_KEY, JSON.stringify([...new Set([...seen, ...latest.keys()])]));
  return [...updated, ...added];
}
