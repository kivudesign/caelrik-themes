# Caelrik themes

Ready-made themes for [Caelrik UI](https://kivudesign.github.io/caelrik). Pick one, copy its CSS file into your project, and load it after `caelrik.css`.

**[See every theme live](https://kivudesign.github.io/caelrik-themes/)**: a gallery of all the themes in light and dark, and the demo screen with a theme picker, in any browser.

## Themes

### [Classic](themes/classic)

1990s desktop: grey bevelled windows, blue title bars, square corners. File: `caelrik-classic.css`

<img src="screenshots/classic-light.png" alt="Caelrik Classic in light mode" width="49%"> <img src="screenshots/classic-dark.png" alt="Caelrik Classic in dark mode" width="49%">

### [Glass](themes/glass)

Modern minimal SaaS with light glass panels and Caelrik's default blue. File: `caelrik-glass.css`

<img src="screenshots/glass-light.png" alt="Caelrik Glass in light mode" width="49%"> <img src="screenshots/glass-dark.png" alt="Caelrik Glass in dark mode" width="49%">

### [Retro](themes/retro)

Cream paper, ink outlines and hard offset shadows. File: `caelrik-retro.css`

<img src="screenshots/retro-light.png" alt="Caelrik Retro in light mode" width="49%"> <img src="screenshots/retro-dark.png" alt="Caelrik Retro in dark mode" width="49%">

### [Mono](themes/mono)

Black and white, set like a printed page. File: `caelrik-mono.css`

<img src="screenshots/mono-light.png" alt="Caelrik Mono in light mode" width="49%"> <img src="screenshots/mono-dark.png" alt="Caelrik Mono in dark mode" width="49%">

### [Forest](themes/forest)

Sage paper, a deep green accent and pill buttons. File: `caelrik-forest.css`

<img src="screenshots/forest-light.png" alt="Caelrik Forest in light mode" width="49%"> <img src="screenshots/forest-dark.png" alt="Caelrik Forest in dark mode" width="49%">

### [Ocean](themes/ocean)

Cool white panels, a teal accent and lifted cards. File: `caelrik-ocean.css`

<img src="screenshots/ocean-light.png" alt="Caelrik Ocean in light mode" width="49%"> <img src="screenshots/ocean-dark.png" alt="Caelrik Ocean in dark mode" width="49%">

### [Soft](themes/soft)

Lavender tints, pill shapes and borderless floating cards. File: `caelrik-soft.css`

<img src="screenshots/soft-light.png" alt="Caelrik Soft in light mode" width="49%"> <img src="screenshots/soft-dark.png" alt="Caelrik Soft in dark mode" width="49%">

### [Millennium](themes/millennium)

An early-2000s desktop: beige windows under glossy blue title bars, rounded gradient buttons, a blue task pane and segmented progress bars. File: `caelrik-millennium.css`

<img src="screenshots/millennium-light.png" alt="Caelrik Millennium in light mode" width="49%"> <img src="screenshots/millennium-dark.png" alt="Caelrik Millennium in dark mode" width="49%">

### [Plastic](themes/plastic)

Glossy gel pill buttons, sunken fields and rounded cards that catch the light. File: `caelrik-plastic.css`

<img src="screenshots/plastic-light.png" alt="Caelrik Plastic in light mode" width="49%"> <img src="screenshots/plastic-dark.png" alt="Caelrik Plastic in dark mode" width="49%">

### [Zinc](themes/zinc)

Neutral zinc greys, near-black buttons, thin borders and a soft focus ring, in the spirit of shadcn/ui. File: `caelrik-zinc.css`

<img src="screenshots/zinc-light.png" alt="Caelrik Zinc in light mode" width="49%"> <img src="screenshots/zinc-dark.png" alt="Caelrik Zinc in dark mode" width="49%">

### [Dash](themes/dash)

White cards on a zinc page, a blue accent and light status badges, inspired by ReUI. File: `caelrik-dash.css`

<img src="screenshots/dash-light.png" alt="Caelrik Dash in light mode" width="49%"> <img src="screenshots/dash-dark.png" alt="Caelrik Dash in dark mode" width="49%">

### [Signal](themes/signal)

High contrast: black on white or white on black with a yellow accent, 2px outlines, underlined links and a focus ring that shows on any background. Its text pairs reach 7:1 (WCAG AAA). File: `caelrik-signal.css`

<img src="screenshots/signal-light.png" alt="Caelrik Signal in light mode" width="49%"> <img src="screenshots/signal-dark.png" alt="Caelrik Signal in dark mode" width="49%">

### [Kiln](themes/kiln)

A terracotta accent on oat paper, Fraunces serif headings, pill buttons and warm shadows. File: `caelrik-kiln.css`

<img src="screenshots/kiln-light.png" alt="Caelrik Kiln in light mode" width="49%"> <img src="screenshots/kiln-dark.png" alt="Caelrik Kiln in dark mode" width="49%">

### [Ledger](themes/ledger)

Editorial: serif text on newsprint, a wine accent, hairline rules and small-caps headers. File: `caelrik-ledger.css`

<img src="screenshots/ledger-light.png" alt="Caelrik Ledger in light mode" width="49%"> <img src="screenshots/ledger-dark.png" alt="Caelrik Ledger in dark mode" width="49%">

### [Phosphor](themes/phosphor)

An amber terminal in a monospace font, designed dark mode first, with green-bar rows on paper in light mode. File: `caelrik-phosphor.css`

<img src="screenshots/phosphor-light.png" alt="Caelrik Phosphor in light mode" width="49%"> <img src="screenshots/phosphor-dark.png" alt="Caelrik Phosphor in dark mode" width="49%">

### [Tally](themes/tally)

Dense: small type, compact controls and grid rows, a narrower sidebar and an indigo accent. File: `caelrik-tally.css`

<img src="screenshots/tally-light.png" alt="Caelrik Tally in light mode" width="49%"> <img src="screenshots/tally-dark.png" alt="Caelrik Tally in dark mode" width="49%">

### [Paper cut](themes/papercut)

Layers of cut paper in sea colours: teal on sand or a deep sea, stacked cards, a scalloped app bar and paper waves. File: `caelrik-papercut.css`

<img src="screenshots/papercut-light.png" alt="Caelrik Paper cut in light mode" width="49%"> <img src="screenshots/papercut-dark.png" alt="Caelrik Paper cut in dark mode" width="49%">

Every theme has light and dark modes and passes all 20 of Caelrik's contrast checks in both.

## Use a theme

Copy the theme's CSS file into your public folder, then pass it as `customTheme`:

```php
use Caelrik\Ui\Assets;

echo Assets::tags('/vendor/caelrik', customTheme: '/css/caelrik-classic.css');
```

Laravel: `<x-caelrik-assets custom-theme="/css/caelrik-classic.css" />`
Twig: `{{ caelrik_assets(customTheme: '/css/caelrik-classic.css') }}`

The themes follow the admin layout's options added after Caelrik 0.9.0: `AdminLayout::breakpoint()`, `topNavigation()`, the badge colours of `Navigation::item()`, and the `--caelrik-sidebar-width` and `--caelrik-appbar-height` custom properties. Classic, Glass, Retro and Paper cut make the sidebar 15rem wide and Tally 13rem; set `--caelrik-sidebar-width` on `.caelrik-admin` to change it.

Some themes use a web font that the CSS file does not load. Each theme's README says which one to add to your page; without it the text falls back to a system font.

## Try them

The live site at https://kivudesign.github.io/caelrik-themes/ has a gallery of every theme and the demo screen, so anyone can try them without installing anything. Open a theme straight away with `?theme=` and `?mode=`, for example https://kivudesign.github.io/caelrik-themes/demo/index.html?theme=forest&mode=dark.

`demo/index.html` shows Caelrik's components in an admin screen, with a theme picker (previous, next and a list) and the app's own dark mode button. `index.html` at the top of the repository is the gallery. To run both on your own computer, serve the repository folder with any static server, for example `php -S localhost:8000`, then open http://localhost:8000/.

The site is published by the Pages workflow on every push to `main`, and again after the Screenshots workflow commits new pictures. It needs GitHub Pages turned on once, in the repository's Settings > Pages, with Source set to GitHub Actions.

## Screenshots

`screenshots/` holds a light and a dark picture of the demo page for each theme. A GitHub Actions workflow retakes them whenever a theme or the demo page changes. To take them yourself, run `npm install --no-save playwright`, `npx playwright install chromium` and `node scripts/screenshots.mjs`.

## What is in a theme folder

- `theme.json`: the colour, radius, font and shadow tokens, in Caelrik's theme format. Open it in the ThemeBuilder to tweak it.
- `layer.css`: the look on top of the tokens, written only as CSS custom properties and light overrides of Bootstrap 5.3 and `caelrik.css`.
- `caelrik-<name>.css`: the file you ship. It is the stylesheet built from `theme.json` followed by `layer.css`.
- `README.md`: what the theme looks like and what it needs.

## Change or add a theme

1. Run `composer install` once.
2. Edit `theme.json` or `layer.css`, or add a new folder under `themes/` with both files. For a new theme, also add it to the list in `demo/themes.js`, with its Google Fonts and a one-line description for the gallery, and add `demo/themes/<name>.css` for anything only the demo page needs.
3. Run `composer build`. It checks the contrast of every theme and rebuilds each `caelrik-<name>.css`. A theme that fails a contrast check is not written.

## License

MIT, the same as Caelrik UI.
