// Pure data logic (no DOM): language, search, filters, import cleaning, merging.
// A text value is either a plain string (entries the student typed)
// or { en, fr } (the bilingual starter entries).

export const localize = (value, lang) =>
  value && typeof value === 'object' ? (value[lang] || value.en || value.fr || '') : (value || '');

// Lowercase and drop accents, so "hepar" finds "Héparine".
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const firstLetter = name => normalize(name).charAt(0).toUpperCase();

const NOT_TEXT = ['id', 'example', 'tags'];

// The entry in one language: every text field becomes a plain string (works for both tabs).
export function localizeEntry(entry, lang) {
  const texts = Object.entries(entry).reduce((out, [key, value]) => {
    if (!NOT_TEXT.includes(key)) out[key] = localize(value, lang);
    return out;
  }, {});
  return {
    ...texts,
    name: texts.name || '',
    category: texts.category || '',
    id: entry.id,
    example: entry.example === true,
    tags: (entry.tags || []).map(tag => localize(tag, lang)),
    raw: entry,
  };
}

// Everything searchable in a localized entry, as one lowercase, accent-free string.
const searchText = view =>
  normalize(Object.entries(view).reduce((out, [key, value]) => {
    if (typeof value === 'string' && key !== 'id') out.push(value);
    return out;
  }, view.tags.slice()).join(' '));

// Entries that match the search and filters, in the current language, sorted A–Z.
export function visibleEntries(entries, { query = '', category = '', tag = '' }, lang) {
  const q = normalize(query.trim());
  return entries
    .reduce((out, entry) => {
      const view = localizeEntry(entry, lang);
      const matches = (!q || searchText(view).includes(q))
        && (!category || view.category === category)
        && (!tag || view.tags.includes(tag));
      if (matches) out.push(view);
      return out;
    }, [])
    .sort((a, b) => a.name.localeCompare(b.name, lang));
}

// Every distinct category (field 'category') or tag (field 'tags') for the filter menus.
export function collectOptions(entries, lang, field) {
  const values = entries.reduce((set, entry) => {
    const view = localizeEntry(entry, lang);
    [].concat(view[field]).forEach(value => value && set.add(value));
    return set;
  }, new Set());
  return [...values].sort((a, b) => a.localeCompare(b, lang));
}

// Validates one imported item (the file comes from outside, so trust nothing in it).
function cleanText(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && (typeof value.en === 'string' || typeof value.fr === 'string')) {
    return { en: String(value.en ?? ''), fr: String(value.fr ?? '') };
  }
  return '';
}

// `fields` = the text fields allowed for this tab (see textFields in kinds.js).
export function cleanImport(data, makeId, fields) {
  if (!Array.isArray(data)) throw new Error('not a list');
  return data.reduce((out, item) => {
    if (!item || typeof item !== 'object') return out;
    const entry = {
      id: typeof item.id === 'string' && item.id ? item.id : makeId(),
      example: item.example === true,
      tags: Array.isArray(item.tags)
        ? item.tags.reduce((tags, tag) => { const clean = cleanText(tag); if (localize(clean, 'en')) tags.push(clean); return tags; }, [])
        : [],
    };
    fields.forEach(field => { entry[field] = cleanText(item[field]); });
    if (localize(entry.name, 'en')) out.push(entry);
    return out;
  }, []);
}

// Imported entries replace existing ones with the same id; new ones are added at the end.
export const mergeEntries = (existing, incoming) =>
  [...new Map([...existing, ...incoming].map(entry => [entry.id, entry])).values()];
