# Rx Notes

Rx Notes is a small bilingual (English / French) study app for nursing students. Look up medications and notes fast, organize them, and study them with flashcards.

> **Study aid only.** It does not replace a drug guide, course notes or the prescriber’s order. The 257 starter medications are marked “Example – verify” and have no doses on purpose.

## Features

- **Two tabs: Medications and Protocols.** The Protocols tab is for facility protocols (*protocoles d’établissement*, e.g. Hôpital régional de Saint-Jérôme, Hôpital de Saint-Eustache): protocol name, number and version date, facility, indications, contraindications, preparation and equipment, steps, monitoring, complications. It starts empty because these protocols are internal documents: each student enters the ones from their own facility. Filter by facility, search every field, study with flashcards, export/import to share with classmates.
- **257 starter medications** in 12 drug classes, in English and French: generic name, Canadian brand names, what it’s used for, **mechanism of action**, nursing considerations and side effects
- **Handwritten study-note look** with **custom colours**: the 🎨 button offers 7 ready-made themes (Neon, White paper, Mint, Ocean, Sunset, Lavender, Forest) or lets you pick each colour (background, text, accent, notes, alerts). It warns when a choice makes text hard to read.

- **Search bar**: instant, ignores accents (`heparine` finds *Héparine*) and finds brand names (`lasix` finds *Furosemide*)
- **Categories, tags and A–Z list** with letter headings
- **Add, edit, delete** your own entries, with the same fields
- **Flashcards** for whatever is shown (search + filters apply): “Got it” or “Study again”
- **Export / import** a `.json` file to share a list with classmates (imports are checked; same entries get updated, not duplicated)
- **English / French** toggle
- **Works offline**, with an **Install** button to add it to the phone or computer like an app (on iPhone/iPad, the button shows the Safari steps)

Data is saved in the browser on each device (localStorage). Nothing is sent to a server. Use Export to back it up or move it to another device.

## Publish on GitHub Pages

1. Create a repository on GitHub and upload all these files (keep the folders).
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
3. After a minute, the app is at https://spendrax.github.io/Rx-Notes/
4. On a phone, open that link and choose **Add to Home screen**.

## Run it on your computer

The app uses JavaScript modules, so it needs a small local server (double-clicking `index.html` won’t work):

```bash
npm start          # or: python3 -m http.server
npm test           # checks search, filters, import and merge
```

## Files

| File | What it does |
|------|--------------|
| `index.html` | Page layout and the two pop-ups (edit form, flashcards) |
| `css/styles.css` | Look (colours of each section, grid paper). Only 5 base colours; the other shades are mixed from them |
| `js/themes.js` | The ready-made themes and the readability (contrast) check |
| `js/theme-picker.js` | The 🎨 colour window |
| `fonts/` | Patrick Hand handwritten font (free, SIL Open Font License), stored in the app so it works offline |
| `js/kinds.js` | Describes the two tabs (Medications, Protocols): their fields, labels and colours. Add a field here and the list, form and flashcards follow |
| `js/app.js` | Main screen: tabs, list, search, filters, tools, language, theme |
| `js/editor.js` | Add / edit form, built from the current tab’s fields |
| `js/entries.js` | Data logic: search, filters, import checking, merging (no screen code) |
| `js/seed/` | The starter medications: one file per drug class, plus `brand-names.js` (all brand names in one list) and `index.js` (puts them together) |
| `js/store.js` | Saving in the browser; after an update, adds new starter medications without bringing back deleted ones |
| `js/flashcards.js` | Flashcard mode |
| `js/transfer.js` | Export / import files |
| `js/install.js` | The Install button |
| `js/i18n.js` | All interface text in English and French |
| `js/dom.js` | Tiny helper to build page elements safely |
| `sw.js`, `manifest.json`, `icon.svg` | Offline support and home-screen install |
| `tests/entries.test.js` | Automatic checks |

Entries a student types are saved in the language they typed them in. Starter entries switch language with the toggle.

## Adding a starter medication

Open the file for its drug class in `js/seed/` and copy an existing `drug(...)` block. Each text is written as `['English', 'Français']`. Add its brand names to `js/seed/brand-names.js`. Run `npm test` to check that nothing is missing.
