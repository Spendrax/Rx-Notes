// Main screen: list, search, filters, add/edit form, language and theme.
import { el, $ } from './dom.js';
import { t, getLang, setLang, applyStrings } from './i18n.js';
import { loadEntries, saveEntries } from './store.js';
import { visibleEntries, collectOptions, localizeEntry, firstLetter, mergeEntries } from './entries.js';
import { openFlashcards } from './flashcards.js';
import { exportEntries, readImportFile } from './transfer.js';
import { setupInstallButton } from './install.js';

let entries = loadEntries();
const filters = { query: '', category: '', tag: '' };
let editingId = null;

/* ---------- List ---------- */

function fillSelect(select, allLabel, options, selected) {
  select.replaceChildren(
    el('option', { value: '' }, allLabel),
    ...options.map(value => el('option', { value, selected: value === selected }, value)));
}

// One section of an entry; className sets its colour (see styles.css).
const section = (title, text, className) => (text ? [el('h3', { className }, title), el('p', { className }, text)] : []);

function entryCard(view) {
  return el('details', { className: 'entry' },
    el('summary', {},
      el('span', { className: 'name' }, view.name),
      view.brands ? el('span', { className: 'brands' }, view.brands) : '',
      el('span', { className: 'cat' }, view.category),
      view.example ? el('span', { className: 'badge' }, t('example')) : ''),
    ...section(t('use'), view.use, 'use'),
    ...section(t('mechanism'), view.mechanism, 'mechanism'),
    ...section(t('nursing'), view.nursing, 'nursing'),
    ...section(t('sideEffects'), view.sideEffects, 'side-effects'),
    view.tags.length ? el('p', { className: 'tags' }, ...view.tags.map(tag => el('span', { className: 'tag' }, tag))) : '',
    el('button', { type: 'button', onclick: () => openEditor(view.raw) }, t('edit')));
}

function render() {
  const lang = getLang();
  const views = visibleEntries(entries, filters, lang);
  const categories = collectOptions(entries, lang, 'category');

  fillSelect($('category'), t('allCategories'), categories, filters.category);
  fillSelect($('tag'), t('allTags'), collectOptions(entries, lang, 'tags'), filters.tag);
  $('category-options').replaceChildren(...categories.map(value => el('option', { value })));
  $('count').textContent = t('count', views.length);

  // A–Z: a letter heading each time the first letter changes.
  let letter = '';
  const items = views.reduce((out, view) => {
    const first = firstLetter(view.name);
    if (first !== letter) {
      letter = first;
      out.push(el('h2', { className: 'letter' }, letter));
    }
    out.push(entryCard(view));
    return out;
  }, []);
  $('list').replaceChildren(...(items.length ? items : [el('p', { className: 'empty' }, t('empty'))]));
}

/* ---------- Add / edit ---------- */

const form = $('editor-form');
const field = name => form.elements.namedItem(name);

function openEditor(entry = null) {
  const view = entry ? localizeEntry(entry, getLang()) : null;
  editingId = entry ? entry.id : null;
  ['name', 'brands', 'category', 'use', 'mechanism', 'nursing', 'sideEffects'].forEach(name => { field(name).value = view ? view[name] : ''; });
  field('tags').value = view ? view.tags.join(', ') : '';
  $('editor-title').textContent = t(entry ? 'editEntry' : 'newEntry');
  $('delete').hidden = !entry;
  $('editor').showModal();
}

form.addEventListener('submit', event => {
  if (event.submitter?.value !== 'save') return;
  // Saved in the language it was typed in; edited examples stop being "examples".
  const entry = {
    id: editingId ?? crypto.randomUUID(),
    example: false,
    name: field('name').value.trim(),
    brands: field('brands').value.trim(),
    category: field('category').value.trim(),
    tags: field('tags').value.split(',').reduce((tags, tag) => { if (tag.trim()) tags.push(tag.trim()); return tags; }, []),
    use: field('use').value.trim(),
    mechanism: field('mechanism').value.trim(),
    nursing: field('nursing').value.trim(),
    sideEffects: field('sideEffects').value.trim(),
  };
  entries = editingId ? entries.map(old => (old.id === editingId ? entry : old)) : [...entries, entry];
  saveEntries(entries);
  render();
});

$('delete').addEventListener('click', () => {
  if (!confirm(t('confirmDelete'))) return;
  entries = entries.filter(entry => entry.id !== editingId);
  saveEntries(entries);
  $('editor').close();
  render();
});

/* ---------- Search, filters, tools ---------- */

$('search').addEventListener('input', event => { filters.query = event.target.value; render(); });
$('category').addEventListener('change', event => { filters.category = event.target.value; render(); });
$('tag').addEventListener('change', event => { filters.tag = event.target.value; render(); });
$('add').addEventListener('click', () => openEditor());
$('study').addEventListener('click', () => openFlashcards(visibleEntries(entries, filters, getLang())));
$('export').addEventListener('click', () => exportEntries(entries));
$('import').addEventListener('click', () => $('import-file').click());

$('import-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const incoming = await readImportFile(file);
    entries = mergeEntries(entries, incoming);
    saveEntries(entries);
    render();
    alert(t('importDone', incoming.length));
  } catch {
    alert(t('importError'));
  }
});

/* ---------- Language and theme ---------- */

function refreshLanguage() {
  applyStrings();
  $('lang-toggle').textContent = getLang() === 'en' ? 'FR' : 'EN';
}

$('lang-toggle').addEventListener('click', () => {
  setLang(getLang() === 'en' ? 'fr' : 'en');
  filters.category = '';  // filter values are language-specific
  filters.tag = '';
  refreshLanguage();
  render();
});

const THEME_KEY = 'rxnotes.theme';
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('theme-toggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(THEME_KEY, theme);
}
setTheme(localStorage.getItem(THEME_KEY) || 'dark');
$('theme-toggle').addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ---------- Start ---------- */

saveEntries(entries);
refreshLanguage();
render();
setupInstallButton();

// Offline support (needs https, e.g. GitHub Pages, or localhost).
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
