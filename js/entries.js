// Pure data logic (no DOM): language, search, filters, import cleaning, merging.
// A text value is either a plain string (entries the student typed)
// or { en, fr } (the bilingual starter entries).

const TEXT_FIELDS = ['name', 'brands', 'category', 'use', 'mechanism', 'nursing', 'sideEffects'];

export const localize = (value, lang) =>
  value && typeof value === 'object' ? (value[lang] || value.en || value.fr || '') : (value || '');

// Lowercase and drop accents, so "hepar" finds "Héparine".
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const firstLetter = name => normalize(name).charAt(0).toUpperCase();

export function localizeEntry(entry, lang) {
  return {
    id: entry.id,
    example: entry.example === true,
    name: localize(entry.name, lang),
    brands: localize(entry.brands, lang),
    category: localize(entry.category, lang),
    use: localize(entry.use, lang),
    mechanism: localize(entry.mechanism, lang),
    nursing: localize(entry.nursing, lang),
    sideEffects: localize(entry.sideEffects, lang),
    tags: (entry.tags || []).map(tag => localize(tag, lang)),
    raw: entry,
  };
}

// Entries that match the search and filters, in the current language, sorted A–Z.
export function visibleEntries(entries, { query = '', category = '', tag = '' }, lang) {
  const q = normalize(query.trim());
  return entries
    .reduce((out, entry) => {
      const view = localizeEntry(entry, lang);
      const text = normalize([view.name, view.brands, view.category, view.use, view.mechanism, view.nursing, view.sideEffects, ...view.tags].join(' '));
      const matches = (!q || text.includes(q))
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

export function cleanImport(data, makeId) {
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
    TEXT_FIELDS.forEach(field => { entry[field] = cleanText(item[field]); });
    if (localize(entry.name, 'en')) out.push(entry);
    return out;
  }, []);
}

// Imported entries replace existing ones with the same id; new ones are added at the end.
export const mergeEntries = (existing, incoming) =>
  [...new Map([...existing, ...incoming].map(entry => [entry.id, entry])).values()];
