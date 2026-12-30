# Midnight Express

A ten-chapter 2D psychological horror mystery for the browser. Version 26.0.0.

## Play

- **Windows:** install Node.js 18 or newer, then double-click `START WINDOWS.bat`.
- **macOS / Linux:** run `node server.mjs`, then open http://localhost:4173.
- **Online:** it is a static site. Upload the folder to any static host and open `index.html`. No server code is needed.

Opening `index.html` straight from the disk will not work, because browsers block game modules on `file://` pages.

## Controls

A/D or arrows to move, Shift to run, C to crouch, E to interact, F light, I suitcase, J journal, H hold breath, Esc pause. Touch controls appear on phones; hold the phone sideways. Gamepads work too.

## Saves

Progress is stored in the browser, per address. To move a journey to another address or device, use Saves > Export JSON, then import it there.

## Development

There is no build step. Edit the files in `src/` and refresh the browser. `npm test` runs the tests and `npm run check` checks syntax.

Characters, entities and props are drawn live by `src/figure-v26.mjs`, `src/foes-v26.mjs` and `src/props-v26.mjs`. This repository holds the playable game only. The original artwork masters, the retired artwork and the tests that check it are kept in the full project, and the scripts in `tools/` need that full project to run. Older development reports are in `docs/`.
