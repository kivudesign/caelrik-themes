# Caelrik themes

Ready-made themes for [Caelrik UI](https://kivudesign.github.io/caelrik). Pick one, copy its CSS file into your project, and load it after `caelrik.css`.

| Theme | Look | File |
| --- | --- | --- |
| [Classic](themes/classic) | 1990s desktop: grey bevelled windows, blue title bars, square corners | `caelrik-classic.css` |
| [Glass](themes/glass) | Modern minimal SaaS with light glass panels and Caelrik's default blue | `caelrik-glass.css` |
| [Retro](themes/retro) | Cream paper, ink outlines and hard offset shadows | `caelrik-retro.css` |

Every theme has light and dark modes and passes all 20 of Caelrik's contrast checks in both.

## Use a theme

Copy the theme's CSS file into your public folder, then pass it as `customTheme`:

```php
use Caelrik\Ui\Assets;

echo Assets::tags('/vendor/caelrik', customTheme: '/css/caelrik-classic.css');
```

Laravel: `<x-caelrik-assets custom-theme="/css/caelrik-classic.css" />`
Twig: `{{ caelrik_assets(customTheme: '/css/caelrik-classic.css') }}`

Some themes use a web font that the CSS file does not load. Each theme's README says which one to add to your page; without it the text falls back to a system font.

## What is in a theme folder

- `theme.json`: the colour, radius, font and shadow tokens, in Caelrik's theme format. Open it in the ThemeBuilder to tweak it.
- `layer.css`: the look on top of the tokens, written only as CSS custom properties and light overrides of Bootstrap 5.3 and `caelrik.css`.
- `caelrik-<name>.css`: the file you ship. It is the stylesheet built from `theme.json` followed by `layer.css`.
- `README.md`: what the theme looks like and what it needs.

## Change or add a theme

1. Run `composer install` once.
2. Edit `theme.json` or `layer.css`, or add a new folder under `themes/` with both files.
3. Run `composer build`. It checks the contrast of every theme and rebuilds each `caelrik-<name>.css`. A theme that fails a contrast check is not written.

## License

MIT, the same as Caelrik UI.
