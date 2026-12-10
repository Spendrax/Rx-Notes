// Colour themes. A theme is 5 colours; styles.css mixes every other shade from them.
// This file has no page code, so it can be tested on its own.

export const COLOR_KEYS = ['paper', 'text', 'accent', 'notes', 'alert'];

// Ready-made themes. `name` is [english, french].
export const presets = [
  { id: 'neon', name: ['Neon (black)', 'Néon (noir)'], colors: { paper: '#050505', text: '#f7f7f7', accent: '#f58fd8', notes: '#ffe45c', alert: '#ff5a67' } },
  { id: 'paper', name: ['White paper', 'Papier blanc'], colors: { paper: '#fdfcfb', text: '#1d1a1c', accent: '#c2338f', notes: '#8f6a00', alert: '#c81e32' } },
  { id: 'mint', name: ['Mint', 'Menthe'], colors: { paper: '#07120f', text: '#eafaf4', accent: '#4fe0b0', notes: '#ffd166', alert: '#ff6b6b' } },
  { id: 'ocean', name: ['Ocean', 'Océan'], colors: { paper: '#06101f', text: '#eaf2ff', accent: '#5cc8ff', notes: '#ffd95c', alert: '#ff6b81' } },
  { id: 'sunset', name: ['Sunset', 'Coucher de soleil'], colors: { paper: '#140a08', text: '#fff1e8', accent: '#ff9f5a', notes: '#ffe066', alert: '#ff5470' } },
  { id: 'lavender', name: ['Lavender', 'Lavande'], colors: { paper: '#f7f4fb', text: '#221a2e', accent: '#7a4fd1', notes: '#8a5a00', alert: '#c0263a' } },
  { id: 'forest', name: ['Forest', 'Forêt'], colors: { paper: '#f4f8f2', text: '#18251a', accent: '#2f7d4f', notes: '#8a6400', alert: '#b3261e' } },
];

export const defaultColors = presets[0].colors;

// The preset these colours come from, or null if they were customized.
export const matchingPreset = colors =>
  presets.find(preset => COLOR_KEYS.every(key => preset.colors[key] === colors[key])) || null;

// Contrast ratio between two #rrggbb colours (WCAG formula): 1 = none, 21 = black on white.
export function contrast(a, b) {
  const luminance = hex => {
    const [r, g, b] = [1, 3, 5].map(i => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// True if some text would be hard to read on the background (below 4.5:1, the usual minimum).
export const isLowContrast = colors =>
  ['text', 'accent', 'notes', 'alert'].some(key => contrast(colors[key], colors.paper) < 4.5);

// Keeps only valid #rrggbb values for the 5 keys (saved data could be old or edited).
export function cleanColors(saved) {
  return COLOR_KEYS.reduce((out, key) => {
    const value = saved && saved[key];
    out[key] = /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : defaultColors[key];
    return out;
  }, {});
}
