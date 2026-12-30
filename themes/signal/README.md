# Caelrik Signal

High contrast for readers who need it: black on white with a black accent, or white on black with a yellow accent. Borders and outlines are 2px, links are always underlined, the current page is inverted and focus shows as three rings that stand out on any background.

![Caelrik Signal in light mode](../../screenshots/signal-light.png)

- **Accent:** black `#000000` in light mode, yellow `#ffd400` in dark mode.
- **Contrast:** besides Caelrik's 20 checks at 4.5:1, every text pair in both modes reaches 7:1 (WCAG AAA), and the status colours do too on the page.
- **Font:** [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible), made for low-vision readers, which you add to your page. Text is set at 1rem.
- **Corners:** 0.25rem.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap">
```
