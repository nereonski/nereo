# Nereo — portfolio

A static personal site. Technology, AI, and operating-system testing.
Built with semantic HTML, CSS, and vanilla JavaScript. No dependencies, external
fonts, framework, installation, or build step.

## Preview

Open `index.html` directly, or serve this directory with:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8765.

## Files

- `index.html`: statement, focus, work, and contact.
- `style.css`: shared type, color, layout, and both themes.
- `script.js`: theme persistence and Frankfurt time.
- `space-game.html`, `game.css`, `game.js`: standalone Canvas game.
- `impressum.html`: legal content with the shared site layout.
- `assets/images/Skulli.png`: favicon.

Homepage content and navigation work without JavaScript. The theme switch,
clock, and game require JavaScript. The theme and personal best score are
stored locally when browser storage is available.

The default theme is dark. Edit the custom properties in `:root` and
`[data-theme=light]` to change the palette. Type is Courier New.
