// All interface text, in English and French.
const LANG_KEY = 'rxnotes.lang';

const strings = {
  en: {
    appTitle: 'Rx Notes',
    disclaimer: 'Study aid only. Always check your drug guide, your course notes and the prescriber’s order. Example entries are marked and should be verified.',
    search: 'Search a drug (generic or brand), use, tag…',
    allCategories: 'All categories',
    allTags: 'All tags',
    add: '+ Add',
    flashcards: 'Flashcards',
    export: 'Export',
    import: 'Import',
    toggleTheme: 'Switch light / dark mode',
    install: 'Install',
    installApple: 'To install Rx Notes: tap the Share button (square with an arrow) in Safari, then “Add to Home Screen”.',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    name: 'Generic name',
    brands: 'Brand names',
    category: 'Category',
    tags: 'Tags',
    tagsHint: 'Tags (separated by commas)',
    use: 'Used for',
    mechanism: 'Mechanism of action (how it works)',
    nursing: 'Nursing considerations',
    sideEffects: 'Side effects',
    example: 'Example – verify',
    newEntry: 'New entry',
    editEntry: 'Edit entry',
    confirmDelete: 'Delete this entry?',
    empty: 'No entries found.',
    count: n => `${n} ${n === 1 ? 'entry' : 'entries'}`,
    showAnswer: 'Show answer',
    gotIt: 'Got it ✓',
    again: 'Study again',
    remaining: n => `${n} card${n === 1 ? '' : 's'} left`,
    deckDone: 'Deck finished! 🎉',
    noCards: 'No entries to study. Change your search or filters.',
    importDone: n => `Imported ${n} ${n === 1 ? 'entry' : 'entries'}.`,
    importError: 'This file is not a valid dictionary export.',
  },
  fr: {
    appTitle: 'Rx Notes',
    disclaimer: 'Outil d’étude seulement. Vérifiez toujours votre guide des médicaments, vos notes de cours et l’ordonnance. Les fiches d’exemple sont identifiées et doivent être vérifiées.',
    search: 'Chercher un médicament (générique ou commercial), un usage…',
    allCategories: 'Toutes les catégories',
    allTags: 'Toutes les étiquettes',
    add: '+ Ajouter',
    flashcards: 'Cartes éclair',
    export: 'Exporter',
    import: 'Importer',
    toggleTheme: 'Passer en mode clair / sombre',
    install: 'Installer',
    installApple: 'Pour installer Rx Notes : touchez le bouton Partager (carré avec une flèche) dans Safari, puis « Sur l’écran d’accueil ».',
    edit: 'Modifier',
    delete: 'Supprimer',
    save: 'Enregistrer',
    cancel: 'Annuler',
    close: 'Fermer',
    name: 'Nom générique',
    brands: 'Noms commerciaux',
    category: 'Catégorie',
    tags: 'Étiquettes',
    tagsHint: 'Étiquettes (séparées par des virgules)',
    use: 'Utilisé pour',
    mechanism: 'Mécanisme d’action',
    nursing: 'Considérations infirmières',
    sideEffects: 'Effets secondaires',
    example: 'Exemple – à vérifier',
    newEntry: 'Nouvelle fiche',
    editEntry: 'Modifier la fiche',
    confirmDelete: 'Supprimer cette fiche?',
    empty: 'Aucune fiche trouvée.',
    count: n => `${n} fiche${n > 1 ? 's' : ''}`,
    showAnswer: 'Voir la réponse',
    gotIt: 'Je le sais ✓',
    again: 'À revoir',
    remaining: n => `${n} carte${n > 1 ? 's' : ''} restante${n > 1 ? 's' : ''}`,
    deckDone: 'Paquet terminé! 🎉',
    noCards: 'Aucune fiche à étudier. Changez votre recherche ou vos filtres.',
    importDone: n => `${n} fiche${n > 1 ? 's' : ''} importée${n > 1 ? 's' : ''}.`,
    importError: 'Ce fichier n’est pas une exportation valide du dictionnaire.',
  },
};

let lang = localStorage.getItem(LANG_KEY) || (navigator.language.startsWith('fr') ? 'fr' : 'en');

export const getLang = () => lang;

export function setLang(next) {
  lang = next;
  localStorage.setItem(LANG_KEY, next);
}

// Some strings are functions that take a number (e.g. "3 entries").
export function t(key, arg) {
  const value = strings[lang][key];
  return typeof value === 'function' ? value(arg) : value;
}

// Fills every element marked with data-i18n, data-i18n-placeholder or data-i18n-label.
export function applyStrings() {
  document.documentElement.lang = lang;
  document.title = t('appTitle');
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-label]').forEach(node => node.setAttribute('aria-label', t(node.dataset.i18nLabel)));
}
