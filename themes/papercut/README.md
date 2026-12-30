# Caelrik Paper cut

Layers of cut paper in sea colours: teal paper on a sand page, or a deep sea at night. Cards sit on two more sheets that peek out below them, the app bar has a scalloped cut edge, the sidebar floats as one more sheet, buttons press down when clicked and three paper waves run along the bottom of the page.

![Caelrik Paper cut in light mode](../../screenshots/papercut-light.png)

- **Accent:** teal `#0e6f8a` in light mode, the same as Ocean's, and sea blue `#5fd4ec` in dark mode.
- **Fonts:** [Figtree](https://fonts.google.com/specimen/Figtree) for text and [Baloo 2](https://fonts.google.com/specimen/Baloo+2) for headings and figures, which you add to your page.
- **Corners:** 0.75rem, with 1rem on cards.
- **Waves:** the page keeps `--caelrik-wave-height` (7rem) free below its content, so the waves never sit behind text. Set it on `:root` to change their height.
- **Sidebar:** 15rem wide; set `--caelrik-sidebar-width` on `.caelrik-admin` to change it.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Baloo+2:wght@500;600&display=swap">
```
