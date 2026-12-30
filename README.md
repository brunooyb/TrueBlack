<p align="center"><strong>English</strong> | <a href="README.es.md">Español</a></p>

![Every site, true black: a white page turning black](docs/demo.webp)

<h1 align="center">TrueBlack</h1>

<p align="center"><strong>Real #000 dark mode for every website, with links in your color.</strong><br>
Made for OLED screens and late nights. 9 KB of code you can read in five minutes.</p>

<p align="center">
  <a href="https://github.com/brunooyb/TrueBlack/releases/latest"><img src="https://img.shields.io/github/v/release/brunooyb/TrueBlack?color=8a3fb0&label=release" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Chrome_%C2%B7_Edge-Manifest_V3-8a3fb0" alt="Chrome and Edge, Manifest V3">
  <img src="https://img.shields.io/badge/dependencies-0-8a3fb0" alt="No dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-8a3fb0" alt="MIT license"></a>
</p>

<h3 align="center"><a href="https://github.com/brunooyb/TrueBlack/releases/latest/download/TrueBlack.zip">⬇ Download for Chrome and Edge</a></h3>

## Why you'll like it

- 🖤 **Black, not gray.** White pages become pure #000, so OLED pixels switch off.
- 🎨 **Your accent color.** Links, selection and scrollbar in any color you pick.
- 🖼️ **Photos and videos stay natural.** Only the page changes.
- 🌗 **Leaves dark sites alone.** If a page is already dark, TrueBlack steps aside.
- 📌 **Remembers every site.** Switch it off, or just its colors, wherever you like.
- 🔒 **Private.** No tracking, no account, no requests. Your settings stay in your browser.

![Your color, your sites: the TrueBlack panel and the same page with four accents](docs/color.png)

## Install

It isn't in the Chrome Web Store yet, so it takes a minute:

1. **[Download TrueBlack.zip](https://github.com/brunooyb/TrueBlack/releases/latest/download/TrueBlack.zip)** and unzip it somewhere you'll keep it.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `TrueBlack` folder.
4. Reload the tabs you already had open.

If your nights got darker, a ⭐ helps other people find it.

## Questions

<details>
<summary><strong>Why does it ask to read all websites?</strong></summary>

It has to add its style to every page you visit. It looks at background colors to tell whether a page is already dark,
and sends nothing anywhere. It's all in [`dark.js`](extension/dark.js).
</details>

<details>
<summary><strong>How does it compare to Dark Reader?</strong></summary>

[Dark Reader](https://github.com/darkreader/darkreader) analyzes each page's colors and has far more options and fixes
for individual sites. TrueBlack inverts the page with a single filter and puts photos back: simpler, much smaller, and
always pure black. If a site looks wrong here, Dark Reader may handle it better.
</details>

<details>
<summary><strong>Something looks wrong on a site</strong></summary>

Images set as backgrounds in a site's stylesheet can come out inverted. Turn off **On this site** in the panel and
[open an issue](https://github.com/brunooyb/TrueBlack/issues) with the address. Browser pages such as settings and the
extension store can't be changed by any extension.
</details>

<details>
<summary><strong>Does it work in Firefox?</strong></summary>

It hasn't been tested there. Chrome and Edge are the ones it's made for.
</details>

## Contributing

There is no build step: edit the files in `extension` and reload it. Run `node test.js` before opening a pull request.

Also by me: **[Aux Universal](https://github.com/brunooyb/Aux-Universal)**, a music player for the Windows 11 taskbar.

[MIT license](LICENSE).
