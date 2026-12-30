# UI Diagramas

A personal tool for making drawings that explain how something works, for social networks and for work.

## When you are asked for a drawing

1. Read `guide/README.md`. For system design, also the section with that name.
2. Pick the closest example in `examples/` and copy it: `npm run new -- topic/name --from examples/topic/base.html`.
3. Change the pieces with the HTML in `pieces/`. Do not invent a piece if there is one that works.
4. Place the pieces first and the arrows last. All coordinates are absolute.
5. Export it with `npm run png -- path.html` and look at the PNG before you hand it over.

## What to check in the PNG

- No text touches the edge of its piece or sits under an arrow.
- Arrows leave a gap of about 12px on both sides.
- There are one or two `is-main` nodes.
- The title fits on one line and says what the drawing shows.
- It can be read 360px wide, except in the system design format.

## Rules

- Values (colors, sizes, type) come from `tokens.json`. If you change something there or in `css/pieces.css`, run `npm run css`.
- `css/ui-diagramas.css` is a build file. Do not edit it.
- The values of grids and curves are computed with code.
- No hyphens, dashes, emoji or exclamation marks in the text of the drawing.
- Pieces are flat. No outlines, no shadows and no gradients.
- Titles are plain: "How a queue works", "What each agent does". No slogans, no wordplay and no two halves with a comma ("Answer now, work later").
- The color comes with the piece: use `is-active` and the CSS picks it. `is-main` is blue, for the main character. `is-off` is turned off.
- Pick a color by hand (`is-violet`, `is-sky`, `is-green`, `is-yellow`, `is-coral`, `is-pink`) only to tell apart several pieces of the same kind.
- The canvas takes the color of its topic: `on-violet` for agents, `on-green` for servers, `on-sky` for system design, `on-pink` for shaders, `on-yellow` for images.
- With more than one agent, give each one a body (`is-round`, `is-cookie`, `is-flower`, `is-clover`) and a color. Turn the eyes to what it is working on (`looks-up`, `looks-down`, `looks-left`, `looks-right`).
- Everything in this repository is written in English.
