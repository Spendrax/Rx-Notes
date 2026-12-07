// Export the dictionary to a .json file and import one (to share with classmates).
import { el } from './dom.js';
import { cleanImport } from './entries.js';

export function exportEntries(entries) {
  const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
  const link = el('a', { href: URL.createObjectURL(blob), download: 'rx-notes.json' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// Returns the cleaned entries, or throws if the file is not a dictionary export.
export async function readImportFile(file) {
  return cleanImport(JSON.parse(await file.text()), () => crypto.randomUUID());
}
