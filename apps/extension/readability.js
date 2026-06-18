// Mozilla Readability.js
//
// This file must be replaced with the full library before publishing the
// extension. We ship a placeholder so the extension layout is complete.
//
// Install from: https://github.com/mozilla/readability
//   npm install @mozilla/readability
//   cp node_modules/@mozilla/readability/Readability.js extension/readability.js
//
// MIT licensed. ~50 KB minified.
//
// Placeholder fallback: a class that returns the document as-is so the
// extension still works (less cleanly) before the real library is dropped in.
class Readability {
  constructor(doc) { this._doc = doc; }
  parse() {
    const title = (this._doc.querySelector("title") || {}).textContent || "";
    const body = this._doc.body ? this._doc.body.innerHTML : "";
    return { title, content: body, textContent: this._doc.body ? this._doc.body.innerText : "" };
  }
}
self.Readability = Readability;
