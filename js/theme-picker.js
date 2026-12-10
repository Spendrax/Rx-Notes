// The 🎨 button: pick a ready-made theme or choose each colour yourself.
// Colours are saved in this browser and applied as CSS variables.
import { el, $ } from './dom.js';
import { t, getLang } from './i18n.js';
import { COLOR_KEYS, presets, defaultColors, matchingPreset, isLowContrast, cleanColors } from './themes.js';

const KEY = 'rxnotes.colors';
const OLD_THEME_KEY = 'rxnotes.theme'; // older versions only had dark/light

function loadColors() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return cleanColors(JSON.parse(saved));
  } catch { /* unreadable: use the default */ }
  return localStorage.getItem(OLD_THEME_KEY) === 'light' ? presets[1].colors : defaultColors;
}

let colors = loadColors();

function apply(next) {
  colors = next;
  COLOR_KEYS.forEach(key => document.documentElement.style.setProperty(`--${key}`, colors[key]));
  document.querySelector('meta[name="theme-color"]').content = colors.paper;
  localStorage.setItem(KEY, JSON.stringify(colors));
}

// Preset buttons: rebuilt to show which one is selected.
function renderPresets() {
  const current = matchingPreset(colors);
  const lang = getLang() === 'fr' ? 1 : 0;
  $('theme-presets').replaceChildren(...presets.map(preset => {
    const button = el('button', { type: 'button', className: 'theme-preset', onclick: () => { apply(preset.colors); refresh(); } },
      el('span', { className: 'swatches' }, ...COLOR_KEYS.map(key => {
        const dot = el('span');
        dot.style.background = preset.colors[key];
        return dot;
      })),
      preset.name[lang]);
    button.setAttribute('aria-pressed', String(preset === current));
    return button;
  }));
}

// One colour picker per colour. Built once: rebuilding it while a picker is open would close it.
function buildColorInputs() {
  $('theme-colors').replaceChildren(...COLOR_KEYS.map(key => {
    const input = el('input', { type: 'color', id: `color-${key}` });
    input.addEventListener('input', () => {
      apply({ ...colors, [key]: input.value });
      renderPresets();
      $('contrast-warning').hidden = !isLowContrast(colors);
    });
    return el('label', { className: 'color-row', htmlFor: input.id }, el('span', {}, t(`color_${key}`)), input);
  }));
}

// Puts the current colours into the dialog.
function refresh() {
  renderPresets();
  COLOR_KEYS.forEach(key => { $(`color-${key}`).value = colors[key]; });
  $('contrast-warning').hidden = !isLowContrast(colors);
}

export function setupThemePicker() {
  apply(colors);
  $('theme-button').addEventListener('click', () => {
    buildColorInputs(); // labels follow the current language
    refresh();
    $('themes').showModal();
  });
  $('theme-reset').addEventListener('click', () => { apply(defaultColors); refresh(); });
  $('theme-close').addEventListener('click', () => $('themes').close());
}
