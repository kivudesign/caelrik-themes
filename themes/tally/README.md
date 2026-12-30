# Caelrik Tally

Dense, for screens full of data: 13px text, buttons and fields about 30px tall, short navigation rows, compact grid rows with upper-case headers, tabular figures, a 13rem sidebar and an indigo accent.

![Caelrik Tally in light mode](../../screenshots/tally-light.png)

- **Accent:** indigo `#4338ca` in light mode, periwinkle `#a5b4fc` in dark mode.
- **Font:** [Public Sans](https://fonts.google.com/specimen/Public+Sans), which you add to your page.
- **Corners:** 0.25rem.
- **Density:** Caelrik has no density setting, so the theme tightens Bootstrap's buttons, fields, cards and badges, Caelrik's grid and its navigation. Other components, such as the scheduler, the board and the editors, keep Caelrik's own spacing.
- **Sidebar:** 13rem wide; set `--caelrik-sidebar-width` on `.caelrik-admin` to change it.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600&display=swap">
```
