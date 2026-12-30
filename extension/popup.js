(async () => {
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = chrome.i18n.getMessage(el.dataset.i18n);
  const s = await chrome.storage.local.get(DEF);
  const $ = id => document.getElementById(id);
  const tint = () => document.documentElement.style.setProperty('--accent', `hsl(${$('hue').value} 100% 76%)`);
  for (const k of ['on', 'brightness', 'contrast', 'hue']) {
    const el = $(k), prop = el.type === 'checkbox' ? 'checked' : 'value';
    el[prop] = s[k];
    el.oninput = () => {
      tint();
      chrome.storage.local.set({ [k]: prop === 'checked' ? el.checked : Number(el.value) });
    };
  }
  tint();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const host = await chrome.tabs.sendMessage(tab.id, 'host').catch(() => null);
  $('unavailable').hidden = !!host;
  // Each switch keeps the list of sites where it was turned off.
  for (const [id, key] of [['site', 'off'], ['accents', 'noAccents']]) {
    const el = $(id);
    el.disabled = !host;
    el.checked = !!host && !s[key].includes(host);
    el.onchange = () => {
      s[key] = s[key].filter(h => h !== host);
      if (!el.checked) s[key].push(host);
      chrome.storage.local.set({ [key]: s[key] });
    };
  }
})();
