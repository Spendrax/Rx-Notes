// Saves each tab's list in the browser (localStorage), on this device only.

// `starters` = the tab's built-in entries (empty for protocols).
export function loadEntries(storageKey, starters) {
  const saved = localStorage.getItem(storageKey);
  if (saved === null) return withLatestStarters(storageKey, [], starters);
  try {
    return withLatestStarters(storageKey, JSON.parse(saved), starters);
  } catch {
    // Keep the unreadable data aside instead of overwriting it, then start fresh.
    localStorage.setItem(`${storageKey}.backup`, saved);
    return withLatestStarters(storageKey, [], starters);
  }
}

export function saveEntries(storageKey, entries) {
  localStorage.setItem(storageKey, JSON.stringify(entries));
}

// After an app update: starter entries the student never edited get the newest text,
// and new starter entries are added. Entries the student edited or deleted are left alone.
function withLatestStarters(storageKey, entries, starters) {
  const seenKey = `${storageKey}.seenStarters`; // starter ids already offered, so deleted ones don't come back
  const seen = new Set(JSON.parse(localStorage.getItem(seenKey) || '[]'));
  const latest = new Map(starters.map(entry => [entry.id, entry]));
  const ids = new Set(entries.map(entry => entry.id));

  const updated = entries.map(entry => (entry.example && latest.has(entry.id) ? structuredClone(latest.get(entry.id)) : entry));
  const added = starters.reduce((out, entry) => {
    if (!seen.has(entry.id) && !ids.has(entry.id)) out.push(structuredClone(entry));
    return out;
  }, []);

  localStorage.setItem(seenKey, JSON.stringify([...new Set([...seen, ...latest.keys()])]));
  return [...updated, ...added];
}
