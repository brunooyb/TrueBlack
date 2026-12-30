<p align="center"><strong>English</strong> | <a href="README.es.md">Español</a></p>

![Every site, true black: black spreads over a white page while the panel's meter goes from 0% to 59%](docs/demo.webp)

<h1 align="center">TrueBlack</h1>

<p align="center"><strong>Real #000 dark mode for every website, with links in your color.</strong><br>
A 10 KB download, made for OLED screens and late nights.</p>

<p align="center">
  <a href="https://github.com/brunooyb/TrueBlack/releases/latest"><img src="https://img.shields.io/github/v/release/brunooyb/TrueBlack?color=8a3fb0&label=release" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Chrome_%C2%B7_Edge-Manifest_V3-8a3fb0" alt="Chrome and Edge, Manifest V3">
  <img src="https://img.shields.io/badge/size-10_KB-8a3fb0" alt="10 KB">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-8a3fb0" alt="MIT license"></a>
</p>

<h3 align="center"><a href="https://github.com/brunooyb/TrueBlack/releases/latest/download/TrueBlack.zip">⬇ Download for Chrome and Edge</a></h3>

## Why you'll like it

- 🖤 **Black, not gray.** White pages become pure #000, so OLED pixels switch off.
- 📊 **A live black meter.** See how much of the page is pure black, measured from the real picture on your screen.
- 🪶 **10 KB, all of it.** Over 80× lighter than Dark Reader.
- ✨ **Black that spreads.** Turning it on or off sweeps across the page in a circle.
- 🎨 **Your accent color.** Links, selection and scrollbar in one of six colors, or any other.
- 🖼️ **Photos and videos stay natural.** Only the page changes.
- 🌗 **Leaves dark sites alone.** If a page is already dark, TrueBlack steps aside.
- 📌 **Remembers every site.** Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> to switch one on or off.
- 🔒 **Private.** No tracking, no account, no requests. Your settings stay in your browser.

![See how much of your screen is off: the panel with its meter, six accents and a switch for every site](docs/panel.png)

![10 KB, that's it: TrueBlack next to Dark Reader's 860 KB, areas to scale](docs/size.png)

## Install

![How to install TrueBlack: download and unzip, turn on Developer mode, load the folder](docs/install.webp)

It isn't in the Chrome Web Store yet, so it takes a minute:

1. **[Download TrueBlack.zip](https://github.com/brunooyb/TrueBlack/releases/latest/download/TrueBlack.zip)** and unzip it somewhere you'll keep it.
2. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`, `opera://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `TrueBlack` folder.
4. Reload the tabs you already had open.

If your nights got darker, a ⭐ helps other people find it.

## Questions

<details>
<summary><strong>Why does it ask to read all websites?</strong></summary>

It has to add its style to every page you visit. It looks at background colors to tell whether a page is already dark,
and sends nothing anywhere. When you open the panel, it also takes a picture of the tab to count its black pixels; the
picture never leaves the panel and isn't saved. It's all in the [`extension`](extension) folder, not minified.
</details>

<details>
<summary><strong>How does it compare to Dark Reader?</strong></summary>

[Dark Reader](https://github.com/darkreader/darkreader) analyzes each page's colors and has far more options and fixes
for individual sites. TrueBlack inverts the page with a single filter and puts photos back: simpler, much smaller (10 KB
against 860 KB for Dark Reader 4.9.138's Chrome file), and always pure black. If a site looks wrong here, Dark Reader may handle it better.
</details>

<details>
<summary><strong>Something looks wrong on a site</strong></summary>

Small or repeating background images, and photos added as you scroll, can come out inverted. Turn off **On this site** in the panel and
[open an issue](https://github.com/brunooyb/TrueBlack/issues) with the address. Browser pages such as settings and the
extension store can't be changed by any extension.
</details>

<details>
<summary><strong>Which browsers does it work in?</strong></summary>

It's made for Chrome and Edge. Brave and Opera take the same extensions and install the same way, but it hasn't been
tested there yet. It isn't available for Firefox or Safari.
</details>

## Contributing

There is no build step: edit the files in `extension` and reload it. Run `node test.js` before opening a pull request.

Also by me: **[Aux Universal](https://github.com/brunooyb/Aux-Universal)**, a music player for the Windows 11 taskbar.

[MIT license](LICENSE).
