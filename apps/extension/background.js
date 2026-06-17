// Keyboard shortcut handler.
chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "save-page") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  // Open the popup; users can also bind directly without UI but the popup is
  // friendlier (lets them edit backend URL, see status).
  await chrome.action.openPopup().catch(() => {});
});
