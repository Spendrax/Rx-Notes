# Rx Notes

Rx Notes is a small bilingual (English / French) study app for nursing students. Look up medications and notes fast, organize them, and study them with flashcards.

> **Study aid only.** It does not replace a drug guide, course notes or the prescriber’s order. The 22 starter entries are marked “Example – verify” and have no doses on purpose.

## Features

- **Search bar**: instant, ignores accents (`heparine` finds *Héparine*)
- **Categories, tags and A–Z list** with letter headings
- **Add, edit, delete** your own entries (name, category, tags, used for, nursing considerations, side effects)
- **Flashcards** for whatever is shown (search + filters apply): “Got it” or “Study again”
- **Export / import** a `.json` file to share a list with classmates (imports are checked; same entries get updated, not duplicated)
- **English / French** toggle, **dark mode**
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
| `css/styles.css` | Look, light and dark themes |
| `js/app.js` | Main screen: list, search, filters, add/edit, language, theme |
| `js/entries.js` | Data logic: search, filters, import checking, merging (no screen code) |
| `js/seed.js` | The 22 bilingual starter entries |
| `js/store.js` | Saving in the browser |
| `js/flashcards.js` | Flashcard mode |
| `js/transfer.js` | Export / import files |
| `js/install.js` | The Install button |
| `js/i18n.js` | All interface text in English and French |
| `js/dom.js` | Tiny helper to build page elements safely |
| `sw.js`, `manifest.json`, `icon.svg` | Offline support and home-screen install |
| `tests/entries.test.js` | Automatic checks |

Entries a student types are saved in the language they typed them in. Starter entries switch language with the toggle.
