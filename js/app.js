// Main screen: tabs (medications / protocols), list, search, filters, tools, language and theme.
// What each tab contains is described in kinds.js.
import { el, $ } from './dom.js';
import { t, getLang, setLang, applyStrings } from './i18n.js';
import { kinds } from './kinds.js';
import { loadEntries, saveEntries } from './store.js';
import { visibleEntries, collectOptions, firstLetter, mergeEntries } from './entries.js';
import { openEditor } from './editor.js';
import { openFlashcards } from './flashcards.js';
import { exportEntries, readImportFile } from './transfer.js';
import { setupInstallButton } from './install.js';

const TAB_KEY = 'rxnotes.tab';
let current = kinds[localStorage.getItem(TAB_KEY)] ? localStorage.getItem(TAB_KEY) : 'meds';
const lists = Object.fromEntries(Object.entries(kinds).map(([id, kind]) => [id, loadEntries(kind.storageKey, kind.starters)]));
const filters = { query: '', category: '', tag: '' };

const kind = () => kinds[current];

function setEntries(next) {
  lists[current] = next;
  saveEntries(kind().storageKey, next);
  render();
}

/* ---------- List ---------- */

function fillSelect(select, allLabel, options, selected) {
  select.replaceChildren(
    el('option', { value: '' }, allLabel),
    ...options.map(value => el('option', { value, selected: value === selected }, value)));
}

// One section of an entry; className sets its colour (see styles.css).
const section = (title, text, className) => (text ? [el('h3', { className }, title), el('p', { className }, text)] : []);

function entryCard(view) {
  const { secondaryKey, sections } = kind();
  return el('details', { className: 'entry' },
    el('summary', {},
      el('span', { className: 'name' }, view.name),
      view[secondaryKey] ? el('span', { className: 'brands' }, view[secondaryKey]) : '',
      view.category ? el('span', { className: 'cat' }, view.category) : '',
      view.example ? el('span', { className: 'badge' }, t('example')) : ''),
    ...sections.flatMap(s => section(t(s.label), view[s.key], s.className)),
    view.tags.length ? el('p', { className: 'tags' }, ...view.tags.map(tag => el('span', { className: 'tag' }, tag))) : '',
    el('button', { type: 'button', onclick: () => edit(view.raw) }, t('edit')));
}

function render() {
  const lang = getLang();
  const { labels } = kind();
  const entries = lists[current];
  const views = visibleEntries(entries, filters, lang);
  const categories = collectOptions(entries, lang, 'category');

  document.querySelectorAll('[data-tab]').forEach(button => button.setAttribute('aria-selected', button.dataset.tab === current));
  $('disclaimer').textContent = t(labels.disclaimer);
  $('search').placeholder = t(labels.search);
  $('search').setAttribute('aria-label', t(labels.search));
  fillSelect($('category'), t(labels.allCategories), categories, filters.category);
  fillSelect($('tag'), t('allTags'), collectOptions(entries, lang, 'tags'), filters.tag);
  $('category-options').replaceChildren(...categories.map(value => el('option', { value })));
  $('count').textContent = t(labels.count, views.length);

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
  $('list').replaceChildren(...(items.length ? items : [el('p', { className: 'empty' }, t(labels.empty))]));
}

function edit(entry = null) {
  openEditor(kind(), entry, {
    onSave: saved => setEntries(entry ? lists[current].map(old => (old.id === saved.id ? saved : old)) : [...lists[current], saved]),
    onDelete: id => setEntries(lists[current].filter(old => old.id !== id)),
  });
}

/* ---------- Tabs ---------- */

function switchTab(id) {
  current = id;
  localStorage.setItem(TAB_KEY, id);
  Object.assign(filters, { query: '', category: '', tag: '' });
  $('search').value = '';
  render();
}

document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => switchTab(button.dataset.tab)));

/* ---------- Search, filters, tools ---------- */

$('search').addEventListener('input', event => { filters.query = event.target.value; render(); });
$('category').addEventListener('change', event => { filters.category = event.target.value; render(); });
$('tag').addEventListener('change', event => { filters.tag = event.target.value; render(); });
$('add').addEventListener('click', () => edit());
$('study').addEventListener('click', () => openFlashcards(kind(), visibleEntries(lists[current], filters, getLang())));
$('export').addEventListener('click', () => exportEntries(kind(), lists[current]));
$('import').addEventListener('click', () => $('import-file').click());

$('import-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const incoming = await readImportFile(kind(), file);
    setEntries(mergeEntries(lists[current], incoming));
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

Object.entries(kinds).forEach(([id, k]) => saveEntries(k.storageKey, lists[id]));
refreshLanguage();
render();
setupInstallButton();

// Offline support (needs https, e.g. GitHub Pages, or localhost).
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
