// The two tabs of the app. Each tab describes its fields here, and the list, search,
// add/edit form, flashcards and export all read this description.
// Labels are keys of the texts in i18n.js. `className` sets a section's colour (styles.css).
import { seedEntries } from './seed/index.js';

export const kinds = {
  meds: {
    tab: 'tabMeds',
    storageKey: 'rxnotes.entries',
    starters: seedEntries,
    exportName: 'rx-notes-medications.json',
    labels: {
      name: 'name', secondary: 'brands', category: 'category', allCategories: 'allCategories',
      search: 'search', count: 'count', empty: 'empty', newEntry: 'newEntry', editEntry: 'editEntry',
      disclaimer: 'disclaimer',
    },
    secondaryKey: 'brands', // shown in small text next to the name
    sections: [
      { key: 'use', label: 'use', className: 'use', rows: 2 },
      { key: 'mechanism', label: 'mechanism', className: 'mechanism', rows: 3 },
      { key: 'nursing', label: 'nursing', className: 'nursing', rows: 4 },
      { key: 'sideEffects', label: 'sideEffects', className: 'side-effects', rows: 2 },
    ],
  },

  protocols: {
    tab: 'tabProtocols',
    storageKey: 'rxnotes.protocols',
    starters: [], // facility protocols are internal documents: each student adds their own
    exportName: 'rx-notes-protocols.json',
    labels: {
      name: 'protocolName', secondary: 'protocolRef', category: 'facility', allCategories: 'allFacilities',
      search: 'searchProtocols', count: 'countProtocols', empty: 'emptyProtocols', newEntry: 'newProtocol',
      editEntry: 'editProtocol', disclaimer: 'protocolDisclaimer',
    },
    secondaryKey: 'reference',
    categoryPlaceholder: 'facilityPlaceholder',
    sections: [
      { key: 'indications', label: 'indications', className: 'use', rows: 2 },
      { key: 'contraindications', label: 'contraindications', className: 'side-effects', rows: 2 },
      { key: 'preparation', label: 'preparation', className: 'mechanism', rows: 3 },
      { key: 'steps', label: 'steps', className: 'use', rows: 5 },
      { key: 'monitoring', label: 'monitoring', className: 'nursing', rows: 3 },
      { key: 'complications', label: 'complications', className: 'side-effects', rows: 3 },
    ],
  },
};

// Every text field of a tab (used to check imported files).
export const textFields = kind => ['name', kind.secondaryKey, 'category', ...kind.sections.map(section => section.key)];
