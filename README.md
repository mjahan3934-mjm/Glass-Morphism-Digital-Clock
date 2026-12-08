# Glass Morphism Digital Clock

A modern clock with a frosted-glass interface. It shows the current time as both a digital readout and an analog face with a smoothly sweeping second hand, and lets you switch between 12-hour and 24-hour formats.

## Features

- **Glass morphism card** built with `backdrop-filter: blur()`, a translucent background, a light border and an inner highlight
- **Live digital time** with the weekday and full date
- **Analog face** with hour, minute and second hands; the second hand rotates continuously using `requestAnimationFrame`
- **12h / 24h toggle** whose choice is saved in `localStorage`
- **Responsive layout**: stacked on phones, side by side on wide screens
- **Accessible**: keyboard-focusable toggle, `aria-pressed` states, and `prefers-reduced-motion` support
- **Fallback** background for browsers without `backdrop-filter`

## Project structure

```
glass-clock/
├── index.html   # Markup
├── style.css    # Glass effect, layout, responsive rules
├── script.js    # Time updates, hand rotation, 12h/24h toggle
└── README.md
```

## Run it

**Open `index.html` in any modern browser.**

## How it works

| Piece | Technique |
| --- | --- |
| Frosted glass | `backdrop-filter: blur(22px) saturate(160%)` on `.clock-card` over blurred colour orbs |
| Hand rotation | `transform: rotate(deg)` calculated from hours, minutes, seconds and milliseconds |
| Tick marks | 60 `div`s generated in JavaScript, each rotated by `i * 6deg` |
| 12h/24h | `h % 12 \|\| 12` for 12-hour mode; AM/PM label hidden in 24-hour mode |
| Responsive sizing | `clamp()`, `vmin` units and a media query at 900px |

## Customising

- **Colours**: edit the CSS variables in `:root` and the `body` gradient in `style.css`
- **Glass strength**: change the `blur()` value and `--glass-bg` opacity
- **Analog size**: adjust `--size`
- **Date format**: change the options passed to `toLocaleDateString` in `script.js`

## Browser support

Chrome, Edge, Safari and Firefox (103+) all support `backdrop-filter`.

## License

Free to use and modify.
