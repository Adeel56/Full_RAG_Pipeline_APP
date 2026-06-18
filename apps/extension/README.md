# omnisource browser extension

> Capture the page you're looking at — including auth-gated pages — into
> your local omnisource backend with one click.

## What's in this folder

```
extension/
├── manifest.json          Manifest V3 (Chrome + Firefox compatible)
├── popup.html             The toolbar popup UI
├── popup.js               Capture logic — Readability.js + POST /ingest
├── background.js          Keyboard-shortcut handler
├── readability.js         Mozilla Readability (placeholder — see below)
└── icons/                 16/48/128 px icons
```

## Before publishing — drop in Mozilla Readability

The shipped `readability.js` is a tiny placeholder. Replace it with the
real library before distributing the extension:

```bash
cd extension
npm install @mozilla/readability
cp node_modules/@mozilla/readability/Readability.js readability.js
```

Readability is MIT-licensed and ~50 KB. The placeholder makes the
extension load and roughly work, but main-content extraction will be
much worse than the real library.

## Load it locally (Chrome / Edge / Brave)

1. Visit `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked" and pick this `extension/` folder
4. The omnisource icon appears in your toolbar

## Load it locally (Firefox)

1. Visit `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on…"
3. Pick any file inside `extension/` (Firefox loads the whole folder)

## Using it

1. Make sure the omnisource backend is running:
   `omnisource serve` (default http://localhost:8000)
2. Browse to any page — public, paywalled, or behind login
3. Click the omnisource icon → "Save to omnisource"
4. (or use the keyboard shortcut: Ctrl/Cmd+Shift+S)

The popup shows the page URL, lets you point at a different backend, and
confirms how many chunks were saved.

## Why this is the right architecture for auth-gated content

The extension reads the page from **your own browser session**, so it
gets through:

- JavaScript-rendered content (the page is already rendered when we read it)
- Cloudflare and anti-bot walls (it's a real human browser)
- Login walls (it uses your existing session cookies)
- Paywalls and IP-restricted content (whatever you can see, we can save)

We never store credentials, never persist cookies, never call the site
ourselves. The page contents are streamed straight to your local backend.

## Customizing

- **Backend URL** is editable in the popup and persisted via
  `chrome.storage.local`. Default is `http://localhost:8000`.
- **Keyboard shortcut** is `Ctrl+Shift+S` (Cmd on macOS). Re-bind via
  `chrome://extensions/shortcuts`.
