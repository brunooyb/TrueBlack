// Alt+Shift+D: turns the site in front on or off, as the panel's switch does.
chrome.commands.onCommand.addListener(async () => {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  const host = tab && await chrome.tabs.sendMessage(tab.id, 'host').catch(() => null);
  if (!host) return;
  const { off } = await chrome.storage.local.get({ off: [] });
  chrome.storage.local.set({ off: off.includes(host) ? off.filter(h => h !== host) : [...off, host] });
});
