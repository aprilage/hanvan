# hanvan

Han's personal hobby site — the games he's designing and a story he's writing,
a "send a message" contact section, and a code-gated photo gallery.
Static HTML/CSS/JS, hosted on GitHub Pages (hanvanderslice.com).

## Structure
- `index.html` — home (hero, games, story, contact)
- `photos.html` — friends-and-family photo gallery (light access-code gate)
- `css/main.css` — all styles + design tokens (accent color is `--accent`)
- `js/main.js` — parallax background, contact form. Config at the top (`CONFIG`).
- `js/photos.js` — photo gate + gallery. Config at the top (`PHOTOS_CONFIG`).

## Configuring
- **Accent color**: `--accent` in `css/main.css`.
- **Background grid on/off**: `CONFIG.showGrid` in `js/main.js`.
- **Contact form**: set `CONFIG.formEndpoint` in `js/main.js` to a form-forwarding
  service URL (Formspree / Basin / Web3Forms). Empty = demo mode (no send).
- **Photos access code / images**: `PHOTOS_CONFIG` in `js/photos.js`.

## Note on the photo gate
The access-code check is client-side only — a light gate, not real security.
Fine for friends-and-family photos; don't put anything sensitive behind it.
