const HUES = { violet: 265, pink: 330, red: 0, amber: 35, mint: 150, sky: 200 };

// The share of pure black (#000) pixels in a picture of the page, from 160 x 100 samples.
async function blackShare(url) {
  const img = await createImageBitmap(await (await fetch(url)).blob());
  const ctx = new OffscreenCanvas(160, 100).getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, 160, 100);
  const px = ctx.getImageData(0, 0, 160, 100).data;
  let black = 0;
  for (let i = 0; i < px.length; i += 4) if (!(px[i] | px[i + 1] | px[i + 2])) black++;
  return black / (px.length / 4);
}

(async () => {
  const msg = k => chrome.i18n.getMessage(k);
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = msg(el.dataset.i18n);
  const s = await chrome.storage.local.get(DEF);
  const $ = id => document.getElementById(id);
  const tint = () => {
    document.documentElement.style.setProperty('--accent', `hsl(${$('hue').value} 100% 76%)`);
    for (const b of $('swatches').children) b.setAttribute('aria-pressed', b.value === $('hue').value);
  };
  for (const [name, hue] of Object.entries(HUES)) {
    const b = Object.assign(document.createElement('button'), { value: hue, title: msg(name), ariaLabel: msg(name) });
    b.style.background = b.style.color = `hsl(${hue} 100% 76%)`;
    b.onclick = () => { $('hue').value = hue; $('hue').oninput(); };
    $('swatches').append(b);
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const host = await chrome.tabs.sendMessage(tab.id, 'host').catch(() => null);
  let timer;
  // Waits for the page to finish changing; Chrome allows two pictures a second.
  const measure = wait => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const share = host && await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' }).then(blackShare).catch(() => null);
      $('meter').hidden = share == null;
      if (share != null) $('pixels').textContent = Math.floor(share * 100) + '%';
    }, wait);
  };
  for (const k of ['on', 'brightness', 'contrast', 'hue']) {
    const el = $(k), prop = el.type === 'checkbox' ? 'checked' : 'value';
    el[prop] = s[k];
    el.oninput = () => {
      tint();
      chrome.storage.local.set({ [k]: prop === 'checked' ? el.checked : Number(el.value) });
      measure(900);
    };
  }
  tint();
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
      measure(900);
    };
  }
  measure(0);
  const { shortcut } = (await chrome.commands.getAll()).find(c => c.name === 'toggle-site');
  $('keys').textContent = shortcut;
  $('keys').hidden = !shortcut;
})();
