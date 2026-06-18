// omnisource browser extension — popup logic.
// Reads the current tab, extracts main content via Readability (injected from
// readability.js), POSTs to the local backend at /ingest.

const $ = (id) => document.getElementById(id);

const DEFAULT_BACKEND = "http://localhost:8000";

async function loadSettings() {
  return new Promise((resolve) => {
    chrome.storage.local.get(["backend"], (v) => {
      resolve({ backend: v.backend || DEFAULT_BACKEND });
    });
  });
}

async function saveBackend(url) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ backend: url }, resolve);
  });
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function extractMainContent(tabId) {
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId },
    files: ["readability.js"],
  });
  // After injecting the Readability library, run our extraction snippet:
  const [{ result: extracted }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: () => {
      try {
        const doc = document.cloneNode(true);
        const reader = new Readability(doc);
        const article = reader.parse();
        const html =
          (article && article.content) ||
          document.documentElement.outerHTML ||
          "";
        const title =
          (article && article.title) ||
          document.title ||
          "";
        return { html, title };
      } catch (e) {
        return { html: document.documentElement.outerHTML, title: document.title };
      }
    },
  });
  return extracted;
}

async function setStatus(msg, kind) {
  const el = $("status");
  el.textContent = msg;
  el.className = `status ${kind}`;
}

async function checkBackend(backend) {
  try {
    const r = await fetch(`${backend}/graphql?query={hello}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    $("version").textContent = `Connected`;
    return true;
  } catch (e) {
    $("version").textContent = "backend down";
    return false;
  }
}

async function ingest({ backend, url, html, title }) {
  const mutation = `mutation UploadDocument($title: String!, $content: String!, $workspaceId: Int!) { uploadDocument(title: $title, content: $content, workspaceId: $workspaceId) }`;
  const r = await fetch(`${backend}/graphql`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: mutation, variables: { title: title || url, content: html, workspaceId: 1 } }),
  });
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`HTTP ${r.status}: ${t.slice(0, 200)}`);
  }
  return r.json();
}

async function main() {
  const { backend } = await loadSettings();
  $("backend").value = backend;
  $("backend").addEventListener("change", (e) => saveBackend(e.target.value));

  const tab = await getActiveTab();
  $("page-url").textContent = tab.url || "";
  $("page-title").textContent = tab.title || "";

  $("open-app").href = `${backend.replace(/\/$/, "")}/`.replace(":8000", ":8501");

  await checkBackend(backend);

  $("save").addEventListener("click", async () => {
    const btn = $("save");
    btn.disabled = true;
    btn.textContent = "Capturing…";
    try {
      const { html, title } = await extractMainContent(tab.id);
      btn.textContent = "Uploading…";
      const result = await ingest({
        backend: $("backend").value,
        url: tab.url,
        html,
        title: title || tab.title,
      });
      await setStatus(
        `✓ Saved (${result.chunks_created} chunks)`,
        "ok",
      );
    } catch (e) {
      await setStatus(`✗ ${e.message}`, "err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Save to omnisource";
    }
  });
}

main();
