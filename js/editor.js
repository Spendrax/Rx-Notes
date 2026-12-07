// Add / edit form. Its fields are built from the current tab's description (kinds.js),
// so medications and protocols share this one form.
import { el, $ } from './dom.js';
import { t, getLang } from './i18n.js';
import { localizeEntry } from './entries.js';
import { textFields } from './kinds.js';

const form = $('editor-form');
const field = name => form.elements.namedItem(name);
let editing = null; // { kind, entry, onSave, onDelete } while the form is open

function labelled(labelKey, input) {
  return el('label', {}, el('span', {}, t(labelKey)), input);
}

function buildFields(kind) {
  const category = el('input', { name: 'category', placeholder: kind.categoryPlaceholder ? t(kind.categoryPlaceholder) : '' });
  category.setAttribute('list', 'category-options'); // suggestions = this tab's existing categories
  $('editor-fields').replaceChildren(
    labelled(kind.labels.name, el('input', { name: 'name', required: true })),
    labelled(kind.labels.secondary, el('input', { name: kind.secondaryKey })),
    labelled(kind.labels.category, category),
    labelled('tagsHint', el('input', { name: 'tags' })),
    ...kind.sections.map(section => labelled(section.label, el('textarea', { name: section.key, rows: section.rows }))));
}

// entry = null for a new one. onSave(entry) and onDelete(id) update the list.
export function openEditor(kind, entry, { onSave, onDelete }) {
  buildFields(kind);
  const view = entry ? localizeEntry(entry, getLang()) : null;
  textFields(kind).forEach(name => { field(name).value = view ? view[name] || '' : ''; });
  field('tags').value = view ? view.tags.join(', ') : '';
  $('editor-title').textContent = t(entry ? kind.labels.editEntry : kind.labels.newEntry);
  $('delete').hidden = !entry;
  editing = { kind, entry, onSave, onDelete };
  $('editor').showModal();
}

form.addEventListener('submit', event => {
  if (event.submitter?.value !== 'save' || !editing) return;
  const { kind, entry: old, onSave } = editing;
  // Saved in the language it was typed in; edited examples stop being "examples".
  const start = {
    id: old ? old.id : crypto.randomUUID(),
    example: false,
    tags: field('tags').value.split(',').reduce((tags, tag) => { if (tag.trim()) tags.push(tag.trim()); return tags; }, []),
  };
  onSave(textFields(kind).reduce((entry, name) => { entry[name] = field(name).value.trim(); return entry; }, start));
});

$('delete').addEventListener('click', () => {
  if (!editing || !confirm(t('confirmDelete'))) return;
  editing.onDelete(editing.entry.id);
  $('editor').close();
});
