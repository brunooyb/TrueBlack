const DEF = { on: true, brightness: 100, contrast: 110, hue: 265, off: [], noAccents: [] };

const hsl = (h, l) => [0, 8, 4].map(n => l - Math.min(l, 1 - l) * Math.max(-1, Math.min((n + h / 30) % 12 - 3, 9 - (n + h / 30) % 12, 1)));
const rgb = c => `rgb(${c.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255)).join(' ')})`;
// The color to write so that, once through the filter, it looks like `c`.
const beforeFilter = c => [[-.574, 1.43, .144], [.426, .43, .144], [.426, 1.43, -.856]].map(m => 1 - (m[0] * c[0] + m[1] * c[1] + m[2] * c[2]));

// Pure black background (inverted white); color goes only into the accents.
// The window's scrollbar is outside the filter, so it gets its final color.
function css(s, accents = true) {
  const media = 'img:not([src$=".svg" i]), video, canvas, iframe, embed, object, [style*="url("], [data-tb-photo]';
  const inv = 'invert(1) hue-rotate(180deg)';
  const accent = hsl(s.hue, .76), a = rgb(beforeFilter(accent));
  const link = 'a:any-link:not([role="button"], [class*="btn" i], [class*="button" i])';
  const notInverted = ':is([data-tb-dark], dialog:modal, :popover-open)';
  const natural = ':is([data-tb-dark], [data-tb-photo], [style*="url("], dialog:modal, :popover-open)';
  return `html { filter: ${inv} brightness(${s.brightness}%) contrast(${s.contrast}%) !important; }
:where(html) { background: #fff; }
:is(${media}) { filter: ${inv} !important; }
${notInverted} { filter: ${inv} !important; }
[data-tb-dark] :is(img, video, canvas, iframe) { filter: none !important; }
:is([style*="url("], [data-tb-photo]) :is(img, video, canvas) { filter: none !important; }
:fullscreen, :fullscreen * { filter: none !important; }` + (accents ? `
html { scrollbar-color: ${rgb(hsl(s.hue, .4))} #000; }
body { scrollbar-color: auto; }
${link}, ${link} * { color: ${a} !important; }
:root { accent-color: ${a}; caret-color: ${a}; }
::selection { background: ${a} !important; color: #fff !important; }
:focus-visible { outline-color: ${a} !important; }
${natural} ${link}, ${natural} ${link} * { color: ${rgb(accent)} !important; }` : `
html { scrollbar-color: #444 #000; }
body { scrollbar-color: auto; }`);
}

function isDark([r, g, b, a]) {
  return a > 127 && 0.2126 * r + 0.7152 * g + 0.0722 * b < 90;
}

function run() {
  const style = document.createElement('style');
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  let s = DEF, alreadyDark = false, pending = false;

  // The canvas understands any color format (rgb, oklch, color()...).
  const rgba = color => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    return ctx.getImageData(0, 0, 1, 1).data;
  };
  const BANDS = 'header, footer, nav, aside, pre';
  // Bands don't count when deciding whether the whole page is dark.
  const background = el => {
    const band = el && el.closest(BANDS);
    if (band) el = band.parentElement;
    for (; el; el = el.parentElement) {
      const c = rgba(getComputedStyle(el).backgroundColor);
      if (c[3] > 127) return c;
    }
    return [255, 255, 255, 255];
  };
  // Photos set as backgrounds in the page's stylesheets keep their colors too.
  // shortcut: the first 3000 elements, at load; watch for added ones if pages that load as you scroll need it.
  const markPhotos = () => {
    for (const e of [...document.body.querySelectorAll('div, section, a, li, span, figure, article')].slice(0, 3000)) {
      const c = getComputedStyle(e);
      if (c.backgroundImage.includes('url(') && !c.backgroundImage.includes('svg') && /cover|contain/.test(c.backgroundSize)
        && !e.matches('[style*="url("]') && !e.parentElement.closest('[data-tb-photo], [data-tb-dark], [style*="url("]')) e.setAttribute('data-tb-photo', '');
    }
  };
  // Black spreads in a circle from the toolbar's corner, only when it is switched on or off.
  const reveal = change => {
    if (window !== top || document.hidden || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
    const motion = document.createElement('style');
    motion.textContent = `::view-transition-old(root) { animation: none; }
::view-transition-new(root) { animation: tb-reveal .7s ease-in-out; mix-blend-mode: normal; }
@keyframes tb-reveal { from { clip-path: circle(0 at 100% 0); } to { clip-path: circle(150% at 100% 0); } }`;
    document.documentElement.append(motion);
    document.startViewTransition(change).finished.finally(() => motion.remove());
  };
  const apply = () => {
    style.textContent = s.on && !alreadyDark && !s.off.includes(location.hostname) ? css(s, !s.noAccents.includes(location.hostname)) : '';
    if (!style.isConnected) document.documentElement.append(style);
  };
  // The page is already dark if most of 5 points on the screen are.
  const detect = () => {
    pending = false;
    if (!document.body) return;
    // Bands that were already dark on a light page (headers, footers, code) stay as they were.
    for (const e of document.querySelectorAll(BANDS)) {
      e.toggleAttribute('data-tb-dark', !e.parentElement.closest('[data-tb-dark]') && isDark(rgba(getComputedStyle(e).backgroundColor)));
    }
    const points = [[.5, .15], [.05, .5], [.5, .5], [.95, .5], [.5, .85]];
    alreadyDark = points.filter(([x, y]) => isDark(background(document.elementFromPoint(x * innerWidth, y * innerHeight)))).length >= 3;
    apply();
  };
  const later = () => { if (!pending) { pending = true; setTimeout(detect, 300); } };
  // Looks again when the page changes theme.
  const watch = () => {
    detect();
    const obs = new MutationObserver(later);
    for (const e of [document.documentElement, document.body]) obs.observe(e, { attributes: true });
  };

  chrome.storage.local.get(DEF).then(v => {
    s = v;
    apply();
    if (document.readyState === 'loading') addEventListener('DOMContentLoaded', watch);
    else watch();
    const loaded = () => { markPhotos(); detect(); setTimeout(detect, 1500); };
    // The settings can arrive after a quick page has already loaded.
    if (document.readyState === 'complete') loaded();
    else addEventListener('load', loaded);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', later);
  });
  chrome.storage.onChanged.addListener(c => {
    const lit = () => s.on && !s.off.includes(location.hostname), before = lit();
    for (const k in c) s = { ...s, [k]: c[k].newValue ?? DEF[k] };
    if (lit() !== before && !alreadyDark) reveal(apply);
    else apply();
  });
  if (window === top) chrome.runtime.onMessage.addListener((m, _, reply) => reply(location.hostname));
}

if (typeof module !== 'undefined') module.exports = { DEF, css, isDark };
else if (location.protocol !== 'chrome-extension:') run();
